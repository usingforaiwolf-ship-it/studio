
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
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, Files, BookUser, User, LogOut, Notebook, PanelLeft, Upload, Loader2 } from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '@/lib/firebase';
import { signOut } from 'firebase/auth';

// For now, admin is hardcoded. In a real app, this would be a custom claim in Firebase.
const ADMIN_EMAIL = 'admin@example.com';

const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, adminOnly: false },
  { href: '/courses/btech', label: 'Access Notes', icon: Files, adminOnly: false },
  { href: '/upload', label: 'Upload Note', icon: Upload, adminOnly: true },
  { href: '#', label: 'My Notes', icon: BookUser, adminOnly: false },
  { href: '#', label: 'Profile', icon: User, adminOnly: false },
];

export function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { toggleSidebar } = useSidebar();
  const [user, loading] = useAuthState(auth);

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/login');
  };

  const isAdmin = user?.email === ADMIN_EMAIL;
  const availableMenuItems = menuItems.filter(item => !item.adminOnly || (item.adminOnly && isAdmin));
  const displayName = user?.displayName || user?.email?.split('@')[0] || 'User';
  const fallback = displayName.charAt(0).toUpperCase();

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
                isActive={pathname.startsWith(item.href) && (item.href !== '/dashboard' || pathname === '/dashboard')}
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
        {loading ? (
            <div className="flex items-center gap-3">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        ) : user ? (
            <div className="flex items-center gap-3">
                <Avatar>
                    <AvatarImage src={user.photoURL || `https://placehold.co/100x100.png`} alt={displayName} />
                    <AvatarFallback>{fallback}</AvatarFallback>
                </Avatar>
                <div className="flex-1 overflow-hidden">
                    <p className="font-semibold truncate">{displayName}</p>
                    <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                </div>
                <Button variant="outline" size="icon" aria-label="Log out" onClick={handleLogout}>
                    <LogOut />
                </Button>
            </div>
        ) : (
            <Button asChild>
                <Link href="/login">Login</Link>
            </Button>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
