
'use client';

import { courses } from '@/lib/courses';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { NoteCard } from '@/components/note-card';
import { notes as allNotes } from '@/lib/data';
import { useState } from 'react';

function getCourseBySlug(slug: string) {
  return courses.find((course) => course.slug === slug);
}

function getOrdinal(n: number) {
    const s = ["th", "st", "nd", "rd"];
    const v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

export default function SubjectNotesPage({ params }: { params: { course: string, year: string } }) {
  const course = getCourseBySlug(params.course);
  const year = parseInt(params.year, 10);
  
  if (!course || isNaN(year)) {
    notFound();
  }

  const yearData = course.years.find(y => y.year === year);

  if (!yearData) {
      notFound();
  }

  const [selectedSubject, setSelectedSubject] = useState(yearData.subjects[0]);

  const filteredNotes = allNotes.filter(note => note.subject.toLowerCase() === selectedSubject.toLowerCase());

  return (
    <div className="bg-background min-h-screen">
       <header className="flex items-center justify-between p-4">
        <Link href="/" className="flex items-center gap-2 text-primary">
            <Share2 className="w-8 h-8" />
            <span className="text-2xl font-bold text-foreground">NoteShare</span>
        </Link>
        <Button asChild variant="outline">
            <Link href="/login">Login</Link>
        </Button>
      </header>
      <main className="p-4">
        <div className="container mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold tracking-tight mb-2">
                  {course.name} - {getOrdinal(year)} Year
              </h1>
              <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
                  Select a subject to find notes.
              </p>
            </div>
            
            <Tabs value={selectedSubject} onValueChange={setSelectedSubject} className="w-full">
              <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 h-auto flex-wrap">
                {yearData.subjects.map((subject) => (
                  <TabsTrigger key={subject} value={subject} className="w-full data-[state=active]:shadow-lg">
                    {subject}
                  </TabsTrigger>
                ))}
              </TabsList>
              
              <div className="mt-8">
                {filteredNotes.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredNotes.map((note) => (
                      <NoteCard key={note.id} note={note} />
                    ))}
                  </div>
                ) : (
                  <Card className="mt-8">
                    <CardContent className="pt-6">
                      <div className="text-center text-muted-foreground">
                        <h3 className="text-xl font-semibold mb-2">No notes found for {selectedSubject}.</h3>
                        <p>Be the first one to upload a note for this subject!</p>
                        <Button asChild className="mt-4">
                            <Link href="/upload">Upload Note</Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </Tabs>
        </div>
      </main>
    </div>
  );
}
