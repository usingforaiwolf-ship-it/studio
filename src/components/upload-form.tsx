'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { getTagSuggestions, uploadNote, type SuggestionState } from '@/app/actions';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useEffect, useRef, useState } from 'react';
import { Sparkles, Loader2, Upload, FileUp } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

function SuggestionButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" variant="outline" size="sm" disabled={pending}>
      {pending ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <Sparkles className="mr-2 h-4 w-4" />
      )}
      Suggest Tags
    </Button>
  );
}

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending}>
            {pending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
                <Upload className="mr-2 h-4 w-4" />
            )}
            Upload Note
        </Button>
    )
}

export function UploadForm() {
  const [tags, setTags] = useState<string[]>([]);
  const [currentTag, setCurrentTag] = useState('');
  const tagsInputRef = useRef<HTMLInputElement>(null);

  const [suggestionState, suggestAction] = useFormState<SuggestionState, FormData>(getTagSuggestions, {});
  const [uploadState, uploadAction] = useFormState(uploadNote, {});
  
  const { toast } = useToast();

  useEffect(() => {
    if (suggestionState.tags) {
        setTags(prev => [...new Set([...prev, ...suggestionState.tags!])]);
    }
    if (suggestionState.message) {
        toast({ title: 'AI Suggestions', description: suggestionState.message });
    }
    if (suggestionState.error) {
        toast({ variant: 'destructive', title: 'Error', description: suggestionState.error });
    }
  }, [suggestionState, toast]);

  useEffect(() => {
    if (uploadState?.message) {
        toast({ title: 'Success', description: uploadState.message });
    }
    if (uploadState?.errors) {
        Object.values(uploadState.errors).forEach((error) => {
            if (Array.isArray(error)) {
                toast({ variant: 'destructive', title: 'Error', description: error.join(', ') });
            }
        });
    }
  }, [uploadState, toast]);

  const handleAddTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && currentTag.trim()) {
      e.preventDefault();
      if (!tags.includes(currentTag.trim())) {
        setTags([...tags, currentTag.trim()]);
      }
      setCurrentTag('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  return (
    <div className="grid gap-8 md:grid-cols-3">
        <form action={uploadAction} className="md:col-span-2 grid gap-6">
            <input type="hidden" name="tags" value={tags.join(',')} />
            <Card>
                <CardHeader>
                <CardTitle>Note Details</CardTitle>
                <CardDescription>Provide details about the note you are uploading.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4">
                <div className="grid gap-2">
                    <Label htmlFor="title">Title</Label>
                    <Input id="title" name="title" placeholder="e.g. Introduction to Algorithms" required/>
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input id="subject" name="subject" placeholder="e.g. Computer Science" required/>
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea id="description" name="description" placeholder="A brief description of the note's content." />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="tags">Tags</Label>
                    <div className="flex flex-wrap gap-2">
                        {tags.map((tag) => (
                        <Badge key={tag} variant="secondary">
                            {tag}
                            <button onClick={() => handleRemoveTag(tag)} className="ml-2 rounded-full hover:bg-destructive/20 p-0.5">
                            &#x2715;
                            </button>
                        </Badge>
                        ))}
                    </div>
                    <Input
                        id="tags"
                        ref={tagsInputRef}
                        placeholder="Type a tag and press Enter"
                        value={currentTag}
                        onChange={(e) => setCurrentTag(e.target.value)}
                        onKeyDown={handleAddTag}
                    />
                </div>
                </CardContent>
                <CardFooter className="justify-end gap-2">
                    <Button variant="ghost">Cancel</Button>
                    <SubmitButton />
                </CardFooter>
            </Card>
        </form>

        <div className="space-y-6">
            <Card>
                <CardHeader>
                <CardTitle>AI Tag Suggestions</CardTitle>
                <CardDescription>Use AI to automatically suggest tags based on your note's description.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form action={suggestAction} className="grid gap-4">
                        <Label htmlFor="description-for-ai">Note Description for AI</Label>
                        <Textarea id="description-for-ai" name="description" placeholder="Copy your description here or write a new one for tag suggestions." />
                        <SuggestionButton />
                    </form>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Upload File</CardTitle>
                    <CardDescription>Select the note file you want to upload.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center justify-center w-full">
                        <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer bg-card hover:bg-accent/50">
                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                <FileUp className="w-10 h-10 mb-3 text-muted-foreground" />
                                <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                                <p className="text-xs text-muted-foreground">PDF, DOCX, PNG, or TXT</p>
                            </div>
                            <input id="dropzone-file" type="file" className="hidden" />
                        </label>
                    </div> 
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
