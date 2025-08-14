'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import { getTables, setTables as setGlobalTables, getFloors, addFloor, updateFloor, deleteFloor as deleteGlobalFloor } from '@/lib/tables';
import type { Table as TableType, Floor } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Input } from '@/components/ui/input';

import { cn } from '@/lib/utils';
import { PlusCircle, MoreHorizontal, Armchair, Edit, Trash2 } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import TableForm from '@/components/TableForm';
import { useToast } from '@/hooks/use-toast';


export default function FloorPlanPage() {
  const [allTables, setAllTables] = useState<TableType[]>([]);
  const [floors, setFloors] = useState<Floor[]>([]);
  const [activeFloorId, setActiveFloorId] = useState<string | null>(null);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTable, setEditingTable] = useState<TableType | null>(null);
  
  const [draggingTable, setDraggingTable] = useState<{ id: string; offsetX: number; offsetY: number } | null>(null);
  const layoutRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    const allFloors = getFloors();
    setFloors(allFloors);
    if (allFloors.length > 0) {
      setActiveFloorId(allFloors[0].id);
      setAllTables(getTables());
    }
  }, []);

  const tablesOnActiveFloor = useMemo(() => {
    return allTables.filter(table => table.floorId === activeFloorId);
  }, [allTables, activeFloorId]);

  const handleFloorChange = (floorId: string) => {
    setActiveFloorId(floorId);
  };
  
  const handleAddNewFloor = (name: string) => {
    if (!name.trim()) return;
    addFloor(name);
    const newFloors = getFloors();
    setFloors(newFloors);
    setActiveFloorId(newFloors[newFloors.length-1].id);
    toast({ title: 'Floor Added', description: `New floor "${name}" has been created.` });
  };
  
  const handleRenameFloor = (name: string) => {
    if (!name.trim() || !activeFloorId) return;
    updateFloor(activeFloorId, name);
    setFloors(getFloors());
    toast({ title: 'Floor Renamed', description: `Floor has been renamed to "${name}".` });
  };
  
  const handleDeleteFloor = () => {
    if (!activeFloorId || floors.length <= 1) {
        toast({ variant: 'destructive', title: 'Action Not Allowed', description: 'You cannot delete the last remaining floor.' });
        return;
    };
    deleteGlobalFloor(activeFloorId);
    const newFloors = getFloors();
    setFloors(newFloors);
    setActiveFloorId(newFloors[0].id);
    setAllTables(getTables());
    toast({ title: 'Floor Deleted', description: 'The floor and all its tables have been removed.' });
  }

  const handleAddNewTable = () => {
    if (!activeFloorId) return;
    setEditingTable(null);
    setIsFormOpen(true);
  };

  const handleEdit = (table: TableType) => {
    setEditingTable(table);
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
    const updatedTables = allTables.filter((table) => table.id !== id);
    setAllTables(updatedTables);
    if (activeFloorId) {
        setGlobalTables(updatedTables.filter(t => t.floorId === activeFloorId), activeFloorId);
    }
    toast({ title: 'Table Deleted', description: 'The table has been removed from the floor plan.' });
  };
  
  const handleSave = (tableData: Omit<TableType, 'id' | 'x' | 'y' | 'floorId'> & { id?: string }) => {
    if (!activeFloorId) return;
    let updatedTables;
    if (editingTable && tableData.id) {
      updatedTables = allTables.map(t => t.id === tableData.id ? { ...t, ...tableData } : t);
    } else {
      const newTable = { ...tableData, id: `tbl-${Date.now()}`, x: 10, y: 10, width: 96, height: 64, floorId: activeFloorId } as TableType
      updatedTables = [...allTables, newTable];
    }
    setAllTables(updatedTables);
    setGlobalTables(updatedTables.filter(t => t.floorId === activeFloorId), activeFloorId);
    setIsFormOpen(false);
    setEditingTable(null);
    toast({ title: 'Table Saved', description: 'The table details have been updated.' });
  };
  
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>, table: TableType) => {
    if (!layoutRef.current) return;
    const layoutRect = layoutRef.current.getBoundingClientRect();
    const targetRect = e.currentTarget.getBoundingClientRect();
    setDraggingTable({
      id: table.id,
      offsetX: e.clientX - targetRect.left,
      offsetY: e.clientY - targetRect.top,
    });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!draggingTable || !layoutRef.current || !activeFloorId) return;

    const layoutRect = layoutRef.current.getBoundingClientRect();
    const newX = e.clientX - layoutRect.left - draggingTable.offsetX;
    const newY = e.clientY - layoutRect.top - draggingTable.offsetY;

    setAllTables(prevTables =>
      prevTables.map(t =>
        t.id === draggingTable.id ? { ...t, x: Math.max(0, newX), y: Math.max(0, newY) } : t
      )
    );
  };

  const handleMouseUp = () => {
    if (draggingTable && activeFloorId) {
        setGlobalTables(allTables.filter(t => t.floorId === activeFloorId), activeFloorId);
        setDraggingTable(null);
        toast({ title: 'Layout Updated', description: 'Table position has been saved.'});
    }
  };
  
  const getSeatPositions = (table: TableType) => {
    const seats = [];
    const { capacity, shape, width, height } = table;
    const seatWidth = 16; // Approx width of Armchair icon
    const seatGap = 18; // Gap from table
    
    if (shape === 'rectangle') {
      const isHorizontal = width >= height;
      const longSide = isHorizontal ? width : height;
      const shortSide = isHorizontal ? height : width;

      const seatsOnLongSide = Math.ceil(capacity / 2);
      const seatsOnShortSide = Math.floor((capacity - (seatsOnLongSide * 2)) / 2);

      // Place on long sides
      for (let i = 0; i < seatsOnLongSide; i++) {
        const pos = (longSide / (seatsOnLongSide)) * (i + 0.5) - (seatWidth / 2);
        if (isHorizontal) {
            seats.push({ top: -seatGap, left: pos }); // Top
            seats.push({ bottom: -seatGap, left: pos }); // Bottom
        } else {
            seats.push({ left: -seatGap, top: pos }); // Left
            seats.push({ right: -seatGap, top: pos }); // Right
        }
      }
      // Place on short sides
      for (let i = 0; i < seatsOnShortSide; i++) {
        const pos = (shortSide / (seatsOnShortSide)) * (i + 0.5) - (seatWidth / 2);
        if (isHorizontal) {
            seats.push({ left: -seatGap, top: pos }); // Left
            seats.push({ right: -seatGap, top: pos }); // Right
        } else {
            seats.push({ top: -seatGap, left: pos }); // Top
            seats.push({ bottom: -seatGap, left: pos }); // Bottom
        }
      }

    } else { // Circle
      for (let i = 0; i < capacity; i++) {
        const angle = (i / capacity) * 2 * Math.PI;
        const radius = Math.max(width, height) / 2 + (seatGap - 10);
        seats.push({
          top: radius * Math.sin(angle) + height / 2 - seatWidth / 2,
          left: radius * Math.cos(angle) + width / 2 - seatWidth / 2,
        });
      }
    }
    return seats.slice(0, capacity);
  }

  return (
    <div>
      <div className="flex justify-between items-start mb-6 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Floor Plan Editor</h1>
          <p className="text-muted-foreground">
            Arrange your restaurant's layout. Drag and drop tables to move them.
          </p>
        </div>
        <div className="flex gap-2">
            <Button onClick={handleAddNewTable} disabled={!activeFloorId}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Table
            </Button>
        </div>
      </div>
      <Card>
        <CardHeader>
           <div className="flex justify-between items-center">
                <div className="flex-1">
                    <CardTitle>Restaurant Layout</CardTitle>
                    <CardDescription>Select a floor to view and edit its layout.</CardDescription>
                </div>
                 {activeFloorId && (
                     <div className="flex items-center gap-2">
                        <Select onValueChange={handleFloorChange} value={activeFloorId}>
                            <SelectTrigger className="w-[220px]">
                                <SelectValue placeholder="Select a floor" />
                            </SelectTrigger>
                            <SelectContent>
                                {floors.map(floor => (
                                    <SelectItem key={floor.id} value={floor.id}>{floor.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <FloorActions 
                            floorName={floors.find(f => f.id === activeFloorId)?.name || ''}
                            onAddFloor={handleAddNewFloor} 
                            onRenameFloor={handleRenameFloor}
                            onDeleteFloor={handleDeleteFloor}
                        />
                     </div>
                 )}
           </div>
        </CardHeader>
        <CardContent>
          <div
            ref={layoutRef}
            className="relative w-full h-[600px] bg-muted/30 rounded-lg border-2 border-dashed overflow-hidden"
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            {tablesOnActiveFloor.map((table) => (
              <div key={table.id} style={{ left: `${table.x}px`, top: `${table.y}px` }} className="absolute">
                 {getSeatPositions(table).map((pos, index) => (
                    <Armchair key={index} className="h-5 w-5 absolute text-muted-foreground" style={{ ...pos }}/>
                ))}
                <div
                  onMouseDown={(e) => handleMouseDown(e, table)}
                  className={cn(
                    'relative group flex flex-col items-center justify-center bg-card border shadow-md transition-shadow cursor-grab',
                    'hover:shadow-xl hover:border-primary',
                    table.shape === 'rectangle' ? 'rounded-lg' : 'rounded-full',
                    draggingTable?.id === table.id && 'shadow-2xl scale-105 cursor-grabbing z-10'
                  )}
                  style={{
                    width: `${table.width}px`,
                    height: `${table.height}px`,
                  }}
                >
                  <div className="font-bold text-lg">{table.number}</div>
                  <div className="text-xs text-muted-foreground">
                    {table.name || `Cap: ${table.capacity}`}
                  </div>
                  <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-6 w-6 p-0">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleEdit(table)}>
                              Edit Details
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="text-destructive"
                              onClick={() => handleDelete(table.id)}
                            >
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                  </div>
                </div>
              </div>
            ))}
             {!activeFloorId && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <p className="text-lg font-semibold text-muted-foreground">No floors found.</p>
                    <FloorActions onAddFloor={handleAddNewFloor} floorName="" onRenameFloor={() => {}} onDeleteFloor={() => {}} isInitial />
                </div>
            )}
          </div>
        </CardContent>
      </Card>
        {isFormOpen && (
        <TableForm
            table={editingTable}
            onSave={handleSave}
            onOpenChange={setIsFormOpen}
        />
      )}
    </div>
  );
}

function FloorActions({ 
    onAddFloor, 
    onRenameFloor, 
    onDeleteFloor,
    floorName,
    isInitial = false
}: { 
    onAddFloor: (name: string) => void, 
    onRenameFloor: (name: string) => void,
    onDeleteFloor: () => void,
    floorName: string,
    isInitial?: boolean 
}) {
    const [name, setName] = useState('');

    useEffect(() => {
        if (!isInitial) {
            setName(floorName);
        }
    }, [floorName, isInitial]);

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreHorizontal className="h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                            <PlusCircle className="mr-2 h-4 w-4" /> Add New Floor
                        </DropdownMenuItem>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Add New Floor</AlertDialogTitle>
                            <AlertDialogDescription>
                                Enter a name for the new floor plan area.
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., Rooftop Bar" />
                        <AlertDialogFooter>
                            <AlertDialogCancel onClick={() => setName('')}>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => { onAddFloor(name); setName(''); }}>Add Floor</AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>

                {!isInitial && (
                    <>
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                                    <Edit className="mr-2 h-4 w-4" /> Rename Floor
                                </DropdownMenuItem>
                            </AlertDialogTrigger>
                             <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>Rename Floor</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        Enter a new name for this floor.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <Input value={name} onChange={(e) => setName(e.target.value)} />
                                <AlertDialogFooter>
                                    <AlertDialogCancel onClick={() => setName(floorName)}>Cancel</AlertDialogCancel>
                                    <AlertDialogAction onClick={() => onRenameFloor(name)}>Save</AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-destructive">
                                    <Trash2 className="mr-2 h-4 w-4" /> Delete Floor
                                </DropdownMenuItem>
                            </AlertDialogTrigger>
                             <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        This action cannot be undone. This will permanently delete the floor and all tables on it.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction className="bg-destructive hover:bg-destructive/90" onClick={onDeleteFloor}>Delete</AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </>
                )}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
