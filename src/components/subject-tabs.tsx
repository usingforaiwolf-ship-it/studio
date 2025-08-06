
'use client';

import { useState } from 'react';
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { NoteCard } from '@/components/note-card';
import { Card, CardContent } from '@/components/ui/card';
import { Note } from '@/lib/definitions';

interface SubjectTabsProps {
  subjects: string[];
  allNotes: Note[];
  course: string;
  specialization?: string;
  year: number;
}

export function SubjectTabs({ subjects, allNotes, course, specialization, year }: SubjectTabsProps) {
  const [selectedSubject, setSelectedSubject] = useState(subjects[0]);

  const filteredNotes = allNotes.filter(note => 
    note.course === course &&
    (specialization ? note.specialization === specialization : true) &&
    note.year === year &&
    note.subject.toLowerCase() === selectedSubject.toLowerCase()
  );

  return (
    <Tabs value={selectedSubject} onValueChange={setSelectedSubject} className="w-full">
      <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 h-auto flex-wrap">
        {subjects.map((subject) => (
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
                <p>Check back later for new notes!</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </Tabs>
  );
}
