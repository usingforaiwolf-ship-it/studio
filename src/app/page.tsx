
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Notebook, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useRef } from 'react';
import { ThemeToggle } from '@/components/theme-toggle';
import { courses } from '@/lib/courses';
import { UserNav } from '@/components/user-nav';

export default function LandingPage() {
  const selectionRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    selectionRef.current?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  return (
    <div className="bg-background">
      <header className="flex items-center justify-between p-4">
        <Link href="/" className="flex items-center gap-2 text-primary">
            <Notebook className="w-8 h-8" />
            <span className="text-2xl font-bold text-foreground">NoteShare</span>
        </Link>
        <div className="flex items-center gap-4">
            <UserNav />
            <ThemeToggle />
        </div>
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
