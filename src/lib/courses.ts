
export type Course = {
    name: string;
    description: string;
    slug: string;
    years?: {
        year: number;
        subjects: string[];
    }[];
    specializations?: Specialization[];
};

export type Specialization = {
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
    specializations: [
        { 
            name: 'CSE', 
            slug: 'cse',
            description: 'Computer Science and Engineering',
            years: [
                { year: 1, subjects: ['Physics', 'Chemistry', 'Maths-I', 'Programming in C'] },
                { year: 2, subjects: ['Data Structures', 'Algorithms', 'Operating Systems', 'DBMS'] },
                { year: 3, subjects: ['Computer Networks', 'Software Engineering', 'Compiler Design', 'Web Technologies'] },
                { year: 4, subjects: ['AI', 'Machine Learning', 'Cyber Security', 'Project'] },
            ]
        },
        { 
            name: 'AI', 
            slug: 'ai',
            description: 'Artificial Intelligence and Machine Learning',
            years: [
                { year: 1, subjects: ['Introduction to AI', 'Linear Algebra', 'Python Programming', 'Digital Logic'] },
                { year: 2, subjects: ['Machine Learning', 'Natural Language Processing', 'Data Structures', 'Probability'] },
                { year: 3, subjects: ['Deep Learning', 'Computer Vision', 'Reinforcement Learning', 'Big Data'] },
                { year: 4, subjects: ['AI Ethics', 'Robotics', 'Expert Systems', 'Final Project'] },
            ]
        },
        { 
            name: 'Data Science', 
            slug: 'ds',
            description: 'Data Science and Analytics',
            years: [
                { year: 1, subjects: ['Intro to Data Science', 'Statistics', 'Python for DS', 'Database Management'] },
                { year: 2, subjects: ['Data Warehousing', 'Data Mining', 'Machine Learning', 'Data Visualization'] },
                { year: 3, subjects: ['Big Data Technologies', 'Time Series Analysis', 'Cloud Computing', 'Deep Learning'] },
                { year: 4, subjects: ['Natural Language Processing', 'Data Ethics', 'Domain Specialization', 'Capstone Project'] },
            ]
        },
        { 
            name: 'IT', 
            slug: 'it',
            description: 'Information Technology',
            years: [
                { year: 1, subjects: ['Fundamentals of IT', 'Web Development', 'C++ Programming', 'Database Systems'] },
                { year: 2, subjects: ['Object Oriented Programming', 'Data Structures', 'Computer Networks', 'Software Engineering'] },
                { year: 3, subjects: ['Information Security', 'Cloud Computing', 'Mobile Applications', 'Data Warehousing'] },
                { year: 4, subjects: ['IoT', 'Project Management', 'E-commerce', 'Final Project'] },
            ]
        },
        { 
            name: 'Mechanical', 
            slug: 'mech',
            description: 'Mechanical Engineering',
            years: [
                { year: 1, subjects: ['Engineering Mechanics', 'Thermodynamics', 'Material Science', 'Workshop Technology'] },
                { year: 2, subjects: ['Fluid Mechanics', 'Theory of Machines', 'Manufacturing Processes', 'Strength of Materials'] },
                { year: 3, subjects: ['Heat Transfer', 'Machine Design', 'Control Systems', 'Automobile Engineering'] },
                { year: 4, subjects: ['Robotics', 'CAD/CAM', 'Finite Element Analysis', 'Major Project'] },
            ]
        },
        { 
            name: 'Civil', 
            slug: 'civil',
            description: 'Civil Engineering',
            years: [
                { year: 1, subjects: ['Surveying', 'Building Materials', 'Engineering Mechanics', 'Basic Civil Engineering'] },
                { year: 2, subjects: ['Structural Analysis', 'Geotechnical Engineering', 'Fluid Mechanics', 'Transportation Engineering'] },
                { year: 3, subjects: ['Concrete Technology', 'Steel Structures', 'Environmental Engineering', 'Water Resources'] },
                { year: 4, subjects: ['Construction Management', 'Earthquake Engineering', 'Advanced Surveying', 'Final Project'] },
            ]
        },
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
