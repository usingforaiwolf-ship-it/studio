
'use client';

import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '@/lib/firebase';
import { DashboardLayout } from '@/components/dashboard-layout';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Files, Upload, Loader2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

// For now, admin is hardcoded. In a real app, this would be a custom claim in Firebase.
const ADMIN_EMAIL = 'admin@example.com';

export default function DashboardPage() {
  const [user, loading] = useAuthState(auth);

  if (loading) {
    return (
        <DashboardLayout>
            <div className="flex flex-col gap-8">
                <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <Skeleton className="h-9 w-64 mb-2" />
                        <Skeleton className="h-5 w-80" />
                    </div>
                </header>
            </div>
        </DashboardLayout>
    );
  }

  const isAdmin = user?.email === ADMIN_EMAIL;
  const firstName = user?.displayName?.split(' ')[0] || user?.email?.split('@')[0] || 'User';

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Welcome back, {firstName}!
            </h1>
            <p className="text-muted-foreground">
              What would you like to do today?
            </p>
          </div>
        </header>

        <main>
          <Card>
            <CardHeader>
              <CardTitle>Get Started</CardTitle>
              <CardDescription>
                Choose an action to begin.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col sm:flex-row gap-4">
              <Button asChild>
                <Link href="/courses/btech-cse">
                  <Files className="mr-2 h-4 w-4" />
                  Access Notes
                </Link>
              </Button>
              {isAdmin && (
                <Button asChild variant="outline">
                  <Link href="/upload">
                    <Upload className="mr-2 h-4 w-4" />
                    Access Note
                  </Link>
                </Button>
              )}
            </CardContent>
          </Card>
        </main>
      </div>
    </DashboardLayout>
  );
}
