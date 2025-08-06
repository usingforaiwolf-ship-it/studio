
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Notebook, ArrowRight, User, LogOut } from 'lucide-react';
import Link from 'next/link';
import { useRef } from 'react';
import { ThemeToggle } from '@/components/theme-toggle';
import { courses } from '@/lib/courses';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '@/lib/firebase';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { signOut } from 'firebase/auth';
import { Skeleton } from '@/components/ui/skeleton';

function UserNav() {
  const [user, loading] = useAuthState(auth);

  if (loading) {
    return <Skeleton className="h-10 w-10 rounded-full" />;
  }

  if (!user) {
    return (
      <Button asChild variant="outline">
        <Link href="/login">Login</Link>
      </Button>
    );
  }

  const firstName = user.displayName?.split(' ')[0] || user.email?.split('@')[0] || 'User';
  const fallback = firstName.charAt(0).toUpperCase();

  const handleLogout = async () => {
    await signOut(auth);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-10 w-10 rounded-full">
          <Avatar className="h-10 w-10">
            <AvatarImage src={user.photoURL || `https://placehold.co/100x100.png`} alt={firstName} />
            <AvatarFallback>{fallback}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{user.displayName}</p>
            <p className="text-xs leading-none text-muted-foreground">
              {user.email}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <User className="mr-2 h-4 w-4" />
          <span>Profile</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout}>
          <LogOut className="mr-2 h-4 w-4" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default function LandingPage() {
  const selectionRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    selectionRef.current?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  return (
    <div className="bg-background">
      <header className="absolute top-0 right-0 p-4 flex items-center gap-4">
        <UserNav />
        <ThemeToggle />
      </header>
      <main className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
        <div className="flex flex-col items-center justify-center gap-6">
          <div className="flex items-center gap-4 text-primary">
            <Notebook className="w-16 h-16" />
          </div>
          <h1 className="text-5xl font-bold tracking-tight text-foreground">
            Welcome to NoteShare
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            A collaborative note-sharing platform for university students to easily access, categorize, and download academic notes.
          </p>
          <Button size="lg" onClick={handleScroll}>
            Get Started
          </Button>
        </div>
      </main>

      <section ref={selectionRef} className="py-20 px-4 bg-card">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold tracking-tight mb-4">
            Select Your Course
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground mb-12">
            Choose your academic program to find relevant notes.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {courses.map((course) => (
              <Link href={`/courses/${course.slug}`} key={course.name}>
                <Card className="text-left h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-2 cursor-pointer bg-secondary/50">
                  <CardHeader>
                    <CardTitle className="text-xl">{course.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4 text-sm">
                      {course.description}
                    </p>
                    <div className="flex justify-end mt-auto">
                      <ArrowRight className="text-primary" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
