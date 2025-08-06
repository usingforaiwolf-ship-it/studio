
export type Course = {
    name: string;
    description: string;
    slug: string;
    years: {
        year: number;
        subjects: string[];
    }[];
};

export const courses: Course[] = [
  {
    name: 'B.Tech',
    description: 'Bachelor of Technology',
    slug: 'btech',
    years: [
        { year: 1, subjects: ['Physics', 'Chemistry', 'Maths-I', 'Programming in C'] },
        { year: 2, subjects: ['Data Structures', 'Algorithms', 'Maths-II', 'Digital Electronics'] },
        { year: 3, subjects: ['Operating Systems', 'DBMS', 'Computer Networks', 'Compiler Design'] },
        { year: 4, subjects: ['AI', 'Machine Learning', 'Cyber Security', 'Project Work'] },
    ]
  },
  {
    name: 'BCA',
    description: 'Bachelor of Computer Applications',
    slug: 'bca',
    years: [
        { year: 1, subjects: ['Digital Logic', 'Programming in C', 'Maths', 'Communication Skills'] },
        { year: 2, subjects: ['Data Structures', 'Web Technologies', 'Java', 'DBMS'] },
        { year: 3, subjects: ['Computer Networks', 'AI', 'Android Development', 'Project'] },
    ]
  },
  {
    name: 'MCA',
    description: 'Master of Computer Applications',
    slug: 'mca',
    years: [
        { year: 1, subjects: ['Advanced Data Structures', 'Advanced DBMS', 'Machine Learning', 'Cloud Computing'] },
        { year: 2, subjects: ['Big Data Analytics', 'AI & Deep Learning', 'Blockchain', 'Major Project'] },
    ]
  },
  {
    name: 'B.Des',
    description: 'Bachelor of Design',
    slug: 'bdes',
    years: [
        { year: 1, subjects: ['Design Fundamentals', 'History of Art', 'Sketching', 'Material Exploration'] },
        { year: 2, subjects: ['Typography', 'User Interface Design', 'Photography', 'Ergonomics'] },
        { year: 3, subjects: ['Interaction Design', 'Product Design', 'Animation', 'Design Research'] },
        { year: 4, subjects: ['Portfolio Development', 'Design Management', 'Internship', 'Final Project'] },
    ]
  },
  {
    name: 'B.Com',
    description: 'Bachelor of Commerce',
    slug: 'bcom',
    years: [
        { year: 1, subjects: ['Financial Accounting', 'Business Law', 'Economics', 'Marketing'] },
        { year: 2, subjects: ['Corporate Accounting', 'Income Tax', 'Cost Accounting', 'Management'] },
        { year: 3, subjects: ['Auditing', 'Financial Management', 'GST', 'E-Commerce'] },
    ]
  },
  {
    name: 'BBA',
    description: 'Bachelor of Business Administration',
    slug: 'bba',
    years: [
        { year: 1, subjects: ['Principles of Management', 'Business Economics', 'Financial Accounting', 'Business Communication'] },
        { year: 2, subjects: ['Marketing Management', 'Human Resource Management', 'Financial Management', 'Operations Research'] },
        { year: 3, subjects: ['Business Law', 'Entrepreneurship', 'International Business', 'Project Management'] },
    ]
  },
  {
    name: 'MBA',
    description: 'Master of Business Administration',
    slug: 'mba',
    years: [
        { year: 1, subjects: ['Marketing', 'Finance', 'HR', 'Operations'] },
        { year: 2, subjects: ['Strategic Management', 'Business Analytics', 'Elective-I', 'Elective-II'] },
    ]
  },
  {
    name: 'Diploma',
    description: 'Diploma Program',
    slug: 'diploma',
    years: [
        { year: 1, subjects: ['Applied Mathematics', 'Basic Electronics', 'Workshop Practice', 'Engineering Drawing'] },
        { year: 2, subjects: ['Digital Electronics', 'C Programming', 'Network Theory', 'Microprocessors'] },
        { year: 3, subjects: ['Industrial Training', 'Project Work', 'Advanced Microprocessors', 'Data Communication'] },
    ]
  },
];
