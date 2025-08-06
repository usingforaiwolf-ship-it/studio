
import { courses } from '@/lib/courses';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { Notebook, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

function getBTechCourse() {
  return courses.find((course) => course.slug === 'btech');
}

function getOrdinal(n: number) {
    const s = ["th", "st", "nd", "rd"];
    const v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

export default function SpecializationSelectionPage() {
  const course = getBTechCourse();

  if (!course || !course.specializations) {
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
      <main className="flex flex-col items-center justify-center p-4 text-center">
        <div className="container mx-auto">
          <h1 className="text-4xl font-bold tracking-tight mb-2">
            {course.name}
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground mb-12">
            Select your specialization and year.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {course.specializations.map((spec) => (
              <Card key={spec.slug} className="text-left h-full flex flex-col">
                <CardHeader>
                  <CardTitle className="text-xl">{spec.name}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col">
                  <p className="text-muted-foreground mb-4 text-sm flex-grow">
                    {spec.description}
                  </p>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button className="w-full mt-auto">
                        Select Year
                        <ChevronDown className="ml-2 h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56">
                      {spec.years.map((year) => (
                        <DropdownMenuItem key={year.year} asChild>
                          <Link href={`/courses/btech/${spec.slug}/${year.year}`}>
                            {getOrdinal(year.year)} Year
                          </Link>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
