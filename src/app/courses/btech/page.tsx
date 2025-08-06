
import { courses } from '@/lib/courses';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { ArrowRight, Notebook } from 'lucide-react';
import { Button } from '@/components/ui/button';

function getBTechCourse() {
  return courses.find((course) => course.slug === 'btech');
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
            Select your specialization.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {course.specializations.map((spec) => (
              <Link href={`/courses/btech/${spec.slug}`} key={spec.slug}>
                <Card className="text-left h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-2 cursor-pointer">
                  <CardHeader>
                    <CardTitle className="text-xl">{spec.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4 text-sm">
                      {spec.description}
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
      </main>
    </div>
  );
}
