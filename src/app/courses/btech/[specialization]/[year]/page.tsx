
import { courses } from '@/lib/courses';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Notebook } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { notes as allNotes } from '@/lib/data';
import { SubjectTabs } from '@/components/subject-tabs';

function getBTechSpecialization(slug: string) {
  const btech = courses.find((course) => course.slug === 'btech');
  return btech?.specializations?.find(spec => spec.slug === slug);
}


function getOrdinal(n: number) {
    const s = ["th", "st", "nd", "rd"];
    const v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

export default function SubjectNotesPage({ params }: { params: { specialization: string, year: string } }) {
  const specialization = getBTechSpecialization(params.specialization);
  const year = parseInt(params.year, 10);
  
  if (!specialization || isNaN(year)) {
    notFound();
  }

  const yearData = specialization.years.find(y => y.year === year);

  if (!yearData) {
      notFound();
  }

  return (
    <div className="bg-background min-h-screen">
       <header className="flex items-center justify-between p-4">
        <Link href="/" className="flex items-center gap-2 text-primary">
            <Notebook className="w-8 h-8" />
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
                  B.Tech {specialization.name} - {getOrdinal(year)} Year
              </h1>
              <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
                  Select a subject to find notes.
              </p>
            </div>
            
            <SubjectTabs 
                subjects={yearData.subjects} 
                allNotes={allNotes} 
                course='btech'
                specialization={params.specialization}
                year={year} 
            />
        </div>
      </main>
    </div>
  );
}
