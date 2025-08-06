
export type Course = {
    name: string;
    description: string;
    slug: string;
    years: number;
};

export const courses: Course[] = [
  {
    name: 'B.Tech',
    description: 'Bachelor of Technology',
    slug: 'btech',
    years: 4,
  },
  {
    name: 'BCA',
    description: 'Bachelor of Computer Applications',
    slug: 'bca',
    years: 3,
  },
  {
    name: 'MCA',
    description: 'Master of Computer Applications',
    slug: 'mca',
    years: 2,
  },
  {
    name: 'B.Des',
    description: 'Bachelor of Design',
    slug: 'bdes',
    years: 4,
  },
  {
    name: 'B.Com',
    description: 'Bachelor of Commerce',
    slug: 'bcom',
    years: 3,
  },
  {
    name: 'BBA',
    description: 'Bachelor of Business Administration',
    slug: 'bba',
    years: 3,
  },
  {
    name: 'MBA',
    description: 'Master of Business Administration',
    slug: 'mba',
    years: 2,
  },
  {
    name: 'Diploma',
    description: 'Diploma Program',
    slug: 'diploma',
    years: 3,
  },
];
