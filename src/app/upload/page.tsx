import { DashboardLayout } from '@/components/dashboard-layout';
import { UploadForm } from '@/components/upload-form';

export default function UploadPage() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8">
        <header>
          <h1 className="text-3xl font-bold tracking-tight">Upload New Note</h1>
          <p className="text-muted-foreground">Share your knowledge with your peers.</p>
        </header>
        <UploadForm />
      </div>
    </DashboardLayout>
  );
}
