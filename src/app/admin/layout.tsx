'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BarChart,
  ClipboardList,
  LayoutDashboard,
  Settings,
  Home,
  HardDrive,
  Sparkles,
  Shapes,
  Users,
  Table,
  ShieldCheck,
  Map,
} from 'lucide-react';

import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarHeader,
} from '@/components/ui/sidebar';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const menuItems = [
    { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/menu', label: 'Menu Items', icon: ClipboardList },
    { href: '/admin/modifiers', label: 'Modifiers', icon: Sparkles },
    { href: '/admin/categories', label: 'Categories', icon: Shapes },
    { href: '/admin/table-management', label: 'Table Management', icon: Table },
    { href: '/admin/floor-plan', label: 'Floor Plan', icon: Map },
    { href: '/admin/loyalty', label: 'Loyalty', icon: Users },
    { href: '/admin/reports', label: 'Reports', icon: BarChart },
    { href: '/admin/settings', label: 'Settings', icon: Settings },
    { href: '/admin/users', label: 'Users', icon: Users },
    { href: '/admin/roles', label: 'Roles', icon: ShieldCheck },
    { href: '/admin/hardware', label: 'Hardware', icon: HardDrive },
  ];

  return (
    <SidebarProvider>
      <div className="flex h-screen bg-background">
        <Sidebar>
          <SidebarHeader className="h-16 flex items-center justify-center">
            {/* Header content can go here if needed */}
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                    tooltip={item.label}
                  >
                    <Link href={item.href}>
                      <item.icon />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Back to POS">
                  <Link href="/">
                    <Home />
                    <span>Back to Point of Sale</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
        <main className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-6">{children}</div>
        </main>
      </div>
    </SidebarProvider>
  );
}
