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
import { Files, Upload } from 'lucide-react';

export default function DashboardPage() {
  // In a real app, you'd get this from your auth provider
  const user = {
    name: 'Demo User',
    isAdmin: true,
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Welcome back, {user.name}!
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
                <Link href="/courses/btech">
                  <Files className="mr-2 h-4 w-4" />
                  Access Notes
                </Link>
              </Button>
              {user.isAdmin && (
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
