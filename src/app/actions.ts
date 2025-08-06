
'use server';

import { suggestTags, type SuggestTagsInput } from '@/ai/flows/suggest-tags';
import { z } from 'zod';

const suggestTagsSchema = z.object({
  description: z.string().min(10, { message: 'Description must be at least 10 characters long.' }),
});

export type SuggestionState = {
  tags?: string[];
  error?: string | null;
  message?: string | null;
};

export async function getTagSuggestions(
  prevState: SuggestionState,
  formData: FormData
): Promise<SuggestionState> {
  const validatedFields = suggestTagsSchema.safeParse({
    description: formData.get('description'),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.description?.[0],
    };
  }

  try {
    const { tags } = await suggestTags({ noteText: validatedFields.data.description });
    if (!tags || tags.length === 0) {
      return { message: 'No suggestions found for this description.' };
    }
    return { tags, message: 'Suggestions loaded!' };
  } catch (e) {
    console.error(e);
    return { error: 'An error occurred while fetching suggestions.' };
  }
}

const uploadNoteSchema = z.object({
    title: z.string().min(1, "Title is required"),
    subject: z.string().min(1, "Subject is required"),
    description: z.string().optional(),
    tags: z.string().optional(),
});

export async function uploadNote(prevState: any, formData: FormData) {
    const validatedFields = uploadNoteSchema.safeParse({
        title: formData.get('title'),
        subject: formData.get('subject'),
        description: formData.get('description'),
        tags: formData.get('tags'),
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
        };
    }
    
    // Mock upload logic
    console.log("Uploading note:", validatedFields.data);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return { message: "Note uploaded successfully!" };
}
