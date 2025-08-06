export type Note = {
  id: string;
  title: string;
  description: string;
  subject: string;
  tags: string[];
  uploader: {
    name: string;
    avatarUrl: string;
  };
  uploadDate: string;
  file: {
    name: string;
    url: string;
    type: 'PDF' | 'DOCX' | 'TXT' | 'PNG';
  };
  version: number;
  course: string;
  specialization?: string;
  year: number;
};
