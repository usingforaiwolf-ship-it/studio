
'use client';

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  useSidebar,
} from '@/components/ui/sidebar';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Files, BookUser, User, LogOut, Notebook, PanelLeft, Upload } from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

// In a real app, you'd get this from your auth provider
const user = {
    name: 'Demo User',
    email: 'demo.user@university.edu',
    isAdmin: true, 
};

const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, adminOnly: false },
  { href: '/courses/btech', label: 'Access Notes', icon: Files, adminOnly: false },
  { href: '/upload', label: 'Upload Note', icon: Upload, adminOnly: true },
  { href: '#', label: 'My Notes', icon: BookUser, adminOnly: false },
  { href: '#', label: 'Profile', icon: User, adminOnly: false },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { toggleSidebar } = useSidebar();

  const availableMenuItems = menuItems.filter(item => !item.adminOnly || (item.adminOnly && user.isAdmin));

  return (
    <Sidebar>
      <SidebarHeader className="border-b">
        <div className="flex items-center justify-between w-full">
            <Link href="/" className="flex items-center gap-2 text-foreground">
                <Notebook className="w-8 h-8 text-primary" />
                <h1 className="text-xl font-bold">NoteShare</h1>
            </Link>
            <Button variant="ghost" size="icon" className="md:hidden" onClick={toggleSidebar}>
              <PanelLeft />
            </Button>
        </div>
      </SidebarHeader>
      <SidebarContent className="flex-1 p-4">
        <SidebarMenu>
          {availableMenuItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton
                as="a"
                href={item.href}
                isActive={pathname.startsWith(item.href) && (item.href !== '/' || pathname === '/')}
                tooltip={{
                  children: item.label,
                  side: 'right',
                }}
              >
                <item.icon />
                <span>{item.label}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4 border-t">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage src="https://placehold.co/100x100.png" alt="User" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
          <div className="flex-1 overflow-hidden">
            <p className="font-semibold truncate">{user.name}</p>
            <p className="text-xs text-muted-foreground truncate">{user.email}</p>
          </div>
          <Link href="/login">
            <Button variant="outline" size="icon" aria-label="Log out">
              <LogOut />
            </Button>
          </Link>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
