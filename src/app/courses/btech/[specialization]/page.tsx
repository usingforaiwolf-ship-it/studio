
import { courses } from '@/lib/courses';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { ArrowRight, Notebook } from 'lucide-react';
import { Button } from '@/components/ui/button';

function getBTechSpecialization(slug: string) {
  const btech = courses.find((course) => course.slug === 'btech');
  return btech?.specializations?.find(spec => spec.slug === slug);
}

function getOrdinal(n: number) {
    const s = ["th", "st", "nd", "rd"];
    const v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

export default function BTechYearSelectionPage({ params }: { params: { specialization: string } }) {
  const specialization = getBTechSpecialization(params.specialization);

  if (!specialization) {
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
                B.Tech in {specialization.description}
            </h1>
            <p className="max-w-2xl mx-auto text-lg text-muted-foreground mb-12">
                Select your year of study.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
                {specialization.years.map(({ year }) => (
                    <Link href={`/courses/btech/${specialization.slug}/${year}`} key={year}>
                        <Card className="text-left h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-2 cursor-pointer">
                        <CardHeader>
                            <CardTitle className="text-xl">{getOrdinal(year)} Year</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex justify-end mt-auto">
                            <ArrowRight className="text-primary" />
                            </div>
                        </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
      </main>
    </div>
  );
}
