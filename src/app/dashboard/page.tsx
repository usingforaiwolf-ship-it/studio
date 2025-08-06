import { DashboardLayout } from '@/components/dashboard-layout';
import { NoteCard } from '@/components/note-card';
import { notes } from '@/lib/data';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Files } from 'lucide-react';


export default function DashboardPage() {
  const subjects = [...new Set(notes.map((note) => note.subject))];

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Shared Notes
            </h1>
            <p className="text-muted-foreground">Find and download notes from your peers.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search notes..." className="pl-10 bg-card" />
            </div>
            <Select>
              <SelectTrigger className="w-full sm:w-[180px] bg-card">
                <SelectValue placeholder="All Subjects" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Subjects</SelectItem>
                {subjects.map((subject) => (
                  <SelectItem key={subject} value={subject.toLowerCase()}>
                    {subject}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button asChild className="hidden md:flex">
              <Link href="/courses/btech">
                <Files className="mr-2 h-4 w-4" />
                Access Notes
              </Link>
            </Button>
          </div>
        </header>

        <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {notes.map((note) => (
            <NoteCard key={note.id} note={note} />
          ))}
        </main>
      </div>
    </DashboardLayout>
  );
}
