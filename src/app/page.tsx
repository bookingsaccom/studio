'use client';

import React, { useState, useReducer, useEffect, useMemo } from 'react';
import type { OrderItem, MenuItem, Modification, Order } from '@/lib/types';
import { getMenuItems } from '@/lib/data';
import { getUpsellSuggestions } from '@/app/actions';
import { useToast } from "@/hooks/use-toast"
import { addParkedSale, getParkedSales, removeParkedSale } from '@/lib/parked-sales';

import Header from '@/components/Header';
import MenuGrid from '@/components/MenuGrid';
import OrderSidebar from '@/components/OrderSidebar';
import OrderStatus from '@/components/OrderStatus';
import CustomizationDialog from '@/components/CustomizationDialog';
import PaymentDialog from '@/components/PaymentDialog';
import ParkSaleDialog from '@/components/ParkSaleDialog';
import ParkedSalesDialog from '@/components/ParkedSalesDialog';
import SendToKitchenDialog from '@/components/SendToKitchenDialog';


type OrderState = {
  items: OrderItem[];
};

type OrderAction =
  | { type: 'ADD_ITEM'; payload: MenuItem }
  | { type: 'REMOVE_ITEM'; payload: { uniqueId: string } }
  | { type: 'UPDATE_QUANTITY'; payload: { uniqueId: string; quantity: number } }
  | { type: 'UPDATE_MODS'; payload: { uniqueId: string; mods: Modification[] } }
  | { type: 'CLEAR_ORDER' }
  | { type: 'LOAD_ORDER'; payload: OrderItem[] };


const initialOrderState: OrderState = {
  items: [],
};

function orderReducer(state: OrderState, action: OrderAction): OrderState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const newItem: OrderItem = {
        ...action.payload,
        quantity: 1,
        selectedMods: [],
        uniqueId: `${action.payload.id}-${Date.now()}`,
      };
      return { ...state, items: [...state.items, newItem] };
    }
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter((item) => item.uniqueId !== action.payload.uniqueId),
      };
    case 'UPDATE_QUANTITY': {
      if (action.payload.quantity < 1) {
        return {
          ...state,
          items: state.items.filter((item) => item.uniqueId !== action.payload.uniqueId),
        };
      }
      return {
        ...state,
        items: state.items.map((item) =>
          item.uniqueId === action.payload.uniqueId
            ? { ...item, quantity: action.payload.quantity }
            : item
        ),
      };
    }
    case 'UPDATE_MODS': {
      return {
        ...state,
        items: state.items.map((item) =>
          item.uniqueId === action.payload.uniqueId
            ? { ...item, selectedMods: action.payload.mods }
            : item
        ),
      };
    }
    case 'CLEAR_ORDER':
        return { ...state, items: [] };
    case 'LOAD_ORDER':
        return { ...state, items: action.payload };
    default:
      return state;
  }
}

export default function Home() {
  const [orderState, dispatch] = useReducer(orderReducer, initialOrderState);
  const [appStatus, setAppStatus] = useState<'ordering' | 'order_placed'>('ordering');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isSuggestionsLoading, setIsSuggestionsLoading] = useState(false);
  const [customizingItem, setCustomizingItem] = useState<OrderItem | null>(null);
  const [allMenuItems, setAllMenuItems] = useState<MenuItem[]>([]);
  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false);
  const [isParkSaleDialogOpen, setIsParkSaleDialogOpen] = useState(false);
  const [isKitchenDialogOpen, setIsKitchenDialogOpen] = useState(false);
  const [isParkedSalesDialogOpen, setIsParkedSalesDialogOpen] = useState(false);
  const [parkedSales, setParkedSales] = useState<Order[]>([]);

  useEffect(() => {
    setAllMenuItems(getMenuItems());
    setParkedSales(getParkedSales());
  }, []);


  const { toast } = useToast();

  const orderTotal = useMemo(() => {
    return orderState.items.reduce((total, item) => {
      const modsPrice = item.selectedMods.reduce((modsTotal, mod) => modsTotal + mod.price, 0);
      return total + item.quantity * (item.price + modsPrice);
    }, 0);
  }, [orderState.items]);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (orderState.items.length > 0) {
        setIsSuggestionsLoading(true);
        const itemNames = orderState.items.map(item => item.name);
        const upsells = await getUpsellSuggestions(itemNames);
        setSuggestions(upsells);
        setIsSuggestionsLoading(false);
      } else {
        setSuggestions([]);
      }
    };

    const debounce = setTimeout(fetchSuggestions, 500);
    return () => clearTimeout(debounce);
  }, [orderState.items]);

  const handleAddItem = (item: MenuItem) => {
    if (item.availableMods.length > 0) {
      const newItem: OrderItem = {
        ...item,
        quantity: 1,
        selectedMods: [],
        uniqueId: `${item.id}-${Date.now()}`,
      };
      setCustomizingItem(newItem);
    } else {
      dispatch({ type: 'ADD_ITEM', payload: item });
    }
  };
  
  const handleUpdateQuantity = (uniqueId: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { uniqueId, quantity } });
  };
  
  const handleRemoveItem = (uniqueId: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: { uniqueId } });
  };

  const handleClearOrder = () => {
    dispatch({ type: 'CLEAR_ORDER' });
  }
  
  const handlePlaceOrder = () => {
    if (orderState.items.length === 0) {
      toast({
        variant: "destructive",
        title: "Empty Order",
        description: "Please add items to your order before placing it.",
      })
      return;
    }
    setAppStatus('order_placed');
    toast({
      title: "Order Placed!",
      description: "Your order has been sent to the kitchen.",
    })
  };

  const handlePayNow = () => {
     if (orderState.items.length === 0) {
      toast({ variant: "destructive", title: "Cannot process payment for an empty order."});
      return;
    }
    setIsPaymentDialogOpen(true);
  }

  const handleParkSale = () => {
    if (orderState.items.length === 0) {
      toast({ variant: "destructive", title: "Cannot park an empty order."});
      return;
    }
    setIsParkSaleDialogOpen(true);
  }

  const handleConfirmParkSale = (name: string) => {
    const newParkedSale: Order = {
        id: `parked-${Date.now()}`,
        name,
        createdAt: Date.now(),
        items: orderState.items,
        total: orderTotal,
    };
    addParkedSale(newParkedSale);
    setParkedSales(getParkedSales());
    handleClearOrder();
    setIsParkSaleDialogOpen(false);
    toast({ title: "Sale Parked", description: `The sale "${name}" has been saved.` });
  }

  const handleSendToKitchen = () => {
    if (orderState.items.length === 0) {
      toast({ variant: "destructive", title: "Cannot send an empty order to the kitchen."});
      return;
    }
    setIsKitchenDialogOpen(true);
  }

  const handleConfirmSendToKitchen = (name: string) => {
    const newParkedSale: Order = {
        id: `parked-${Date.now()}`,
        name,
        createdAt: Date.now(),
        items: orderState.items,
        total: orderTotal,
    };
    addParkedSale(newParkedSale);
    setParkedSales(getParkedSales());
    handleClearOrder();
    setIsKitchenDialogOpen(false);
    toast({ title: "Sent to Kitchen", description: `Order for "${name}" has been sent.` });
  }
  
  const handleStartNewOrder = () => {
    handleClearOrder();
    setAppStatus('ordering');
  };
  
  const handleCustomize = (item: OrderItem) => {
    setCustomizingItem(item);
  };

  const handleCustomizationSave = (item: OrderItem, mods: Modification[]) => {
    const existingItem = orderState.items.find(i => i.uniqueId === item.uniqueId);
    if(existingItem) {
      dispatch({ type: 'UPDATE_MODS', payload: { uniqueId: item.uniqueId, mods } });
    } else {
      const newItemWithMods: OrderItem = { ...item, selectedMods: mods, quantity: 1, uniqueId: item.uniqueId || `${item.id}-${Date.now()}` };
      dispatch({ type: 'ADD_ITEM', payload: newItemWithMods });
    }
    setCustomizingItem(null);
  };
  
  const handleSuggestionAdd = (suggestionName: string) => {
    const itemToAdd = allMenuItems.find(item => item.name === suggestionName);
    if (itemToAdd) {
      handleAddItem(itemToAdd);
    }
  };

  const handleRestoreParkedSale = (sale: Order) => {
    dispatch({ type: 'LOAD_ORDER', payload: sale.items });
    removeParkedSale(sale.id);
    setParkedSales(getParkedSales());
    setIsParkedSalesDialogOpen(false);
    toast({ title: 'Sale Restored', description: `Sale "${sale.name}" has been loaded.`})
  }
  
  const handleDeleteParkedSale = (saleId: string) => {
    removeParkedSale(saleId);
    setParkedSales(getParkedSales());
    toast({ title: 'Sale Deleted', description: 'The parked sale has been deleted.'})
  }

  return (
    <div className="flex flex-col h-screen bg-background font-body text-foreground">
      <Header onShowParkedSales={() => setIsParkedSalesDialogOpen(true)} parkedSalesCount={parkedSales.length} />
      <main className="flex flex-1 flex-col md:flex-row overflow-hidden">
        {appStatus === 'ordering' ? (
          <>
            <div className="flex-1 overflow-y-auto p-4 md:p-6">
              <MenuGrid menuItems={allMenuItems} onAddItem={handleAddItem} />
            </div>
            <aside className="w-full md:w-[380px] lg:w-[420px] bg-card border-l border-border flex flex-col">
              <OrderSidebar
                items={orderState.items}
                total={orderTotal}
                suggestions={suggestions}
                isSuggestionsLoading={isSuggestionsLoading}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
                onPayNow={handlePayNow}
                onParkSale={handleParkSale}
                onSendToKitchen={handleSendToKitchen}
                onCustomize={handleCustomize}
                onAddSuggestion={handleSuggestionAdd}
              />
            </aside>
          </>
        ) : (
          <div className="flex-1 overflow-y-auto">
            <OrderStatus onNewOrder={handleStartNewOrder} />
          </div>
        )}
      </main>
      {customizingItem && (
        <CustomizationDialog
          item={customizingItem}
          onSave={handleCustomizationSave}
          onOpenChange={(isOpen) => !isOpen && setCustomizingItem(null)}
        />
      )}
      {isPaymentDialogOpen && (
        <PaymentDialog 
            total={orderTotal}
            onOpenChange={setIsPaymentDialogOpen}
            onPaymentSuccess={() => {
                setIsPaymentDialogOpen(false);
                setAppStatus('order_placed');
            }}
        />
      )}
       {isParkSaleDialogOpen && (
        <ParkSaleDialog
            onOpenChange={setIsParkSaleDialogOpen}
            onConfirm={handleConfirmParkSale}
        />
      )}
      {isKitchenDialogOpen && (
        <SendToKitchenDialog
            onOpenChange={setIsKitchenDialogOpen}
            onConfirm={handleConfirmSendToKitchen}
        />
      )}
      {isParkedSalesDialogOpen && (
        <ParkedSalesDialog
            parkedSales={parkedSales}
            onOpenChange={setIsParkedSalesDialogOpen}
            onRestore={handleRestoreParkedSale}
            onDelete={handleDeleteParkedSale}
        />
      )}
    </div>
  );
}
