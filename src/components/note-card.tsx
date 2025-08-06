import type { Note } from '@/lib/definitions';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Download, FileText, FileType, Image as ImageIcon } from 'lucide-react';
import { format, parseISO } from 'date-fns';

function FileIcon({ type }: { type: Note['file']['type'] }) {
  switch (type) {
    case 'PDF':
      return <FileText className="h-4 w-4 text-red-500" />;
    case 'DOCX':
      return <FileType className="h-4 w-4 text-blue-500" />;
    case 'PNG':
      return <ImageIcon className="h-4 w-4 text-green-500" />;
    default:
      return <FileText className="h-4 w-4 text-gray-500" />;
  }
}

export function NoteCard({ note }: { note: Note }) {
  const date = parseISO(note.uploadDate);

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <CardHeader>
        <div className="flex items-start justify-between">
            <div>
                <CardTitle className="text-lg mb-1">{note.title}</CardTitle>
                <CardDescription>{note.subject}</CardDescription>
            </div>
            <Badge variant="secondary">v{note.version}</Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{note.description}</p>
        <div className="flex flex-wrap gap-2">
          {note.tags.map((tag) => (
            <Badge key={tag} variant="outline" className="font-normal">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex-col items-start gap-4 pt-4 border-t bg-secondary/50">
        <div className="flex items-center w-full justify-between">
            <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                <AvatarImage src={note.uploader.avatarUrl} alt={note.uploader.name} />
                <AvatarFallback>{note.uploader.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                <p className="text-sm font-medium">{note.uploader.name}</p>
                <p className="text-xs text-muted-foreground">{format(date, 'MMM d, yyyy')}</p>
                </div>
            </div>
            <Button variant="ghost" size="icon" asChild>
              <a href={note.file.url} download={note.file.name}>
                <Download className="h-5 w-5" />
              </a>
            </Button>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <FileIcon type={note.file.type} />
            <span>{note.file.name}</span>
        </div>
      </CardFooter>
    </Card>
  );
}
