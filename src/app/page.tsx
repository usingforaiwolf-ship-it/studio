import { Button } from '@/components/ui/button';
import { Share2 } from 'lucide-react';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-background p-4 text-center">
      <div className="flex flex-col items-center justify-center gap-6">
        <div className="flex items-center gap-4 text-primary">
          <Share2 className="w-16 h-16" />
        </div>
        <h1 className="text-5xl font-bold tracking-tight text-foreground">
          Welcome to NoteShare
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          A collaborative note-sharing platform for university students to easily upload, categorize, and download academic notes.
        </p>
        <Button asChild size="lg">
          <Link href="/login">Get Started</Link>
        </Button>
      </div>
    </main>
  );
}
