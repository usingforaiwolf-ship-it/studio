
'use server';

import { suggestTags, type SuggestTagsInput } from '@/ai/flows/suggest-tags';
import { z } from 'zod';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { FirebaseError } from 'firebase/app';

const ADMIN_EMAIL = 'admin@example.com';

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

export async function authenticate(
  prevState: { error: string | undefined } | undefined,
  formData: FormData,
) {
  try {
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const userCredential = await signInWithEmailAndPassword(auth, email, password);

    // This is a client-side action, we can't reliably check claims here without a token.
    // The redirect logic should handle this, but we'll keep the email check for the initial redirect.
    if (userCredential.user.email === ADMIN_EMAIL) {
      return { success: true, redirectTo: '/dashboard' };
    }

    return { success: true, redirectTo: '/' };
  } catch (error) {
    if (error instanceof FirebaseError) {
      switch (error.code) {
        case 'auth/invalid-credential':
          return { error: 'Invalid credentials. Please check your email and password.' };
        case 'auth/user-not-found':
          return { error: 'No user found with this email.' };
        case 'auth/wrong-password':
          return { error: 'Incorrect password. Please try again.' };
        default:
          return { error: 'An unknown authentication error occurred.' };
      }
    }
    return { error: 'An unexpected error occurred. Please try again.' };
  }
}

const signUpSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters long"),
});

export async function signUp(
  prevState: { error: string | undefined } | undefined,
  formData: FormData,
) {
  const validatedFields = signUpSchema.safeParse(Object.fromEntries(formData));

  if (!validatedFields.success) {
    return { error: Object.values(validatedFields.error.flatten().fieldErrors).flat().join(', ') };
  }

  const { firstName, lastName, email, password } = validatedFields.data;

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(userCredential.user, { displayName: `${firstName} ${lastName}` });
    
    if (email === ADMIN_EMAIL) {
        return { success: true, redirectTo: '/dashboard' };
    }

    return { success: true, redirectTo: '/' };
  } catch (error) {
    if (error instanceof FirebaseError) {
      switch (error.code) {
        case 'auth/email-already-in-use':
          return { error: 'This email is already registered.' };
        case 'auth/invalid-email':
          return { error: 'Please enter a valid email address.' };
        case 'auth/weak-password':
          return { error: 'The password is too weak. Please use at least 6 characters.' };
        default:
          return { error: 'An unknown error occurred during sign-up.' };
      }
    }
    return { error: 'An unexpected error occurred. Please try again.' };
  }
}
