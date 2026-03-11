export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  requiredSkills: string[];
  type: 'Full-time' | 'Part-time' | 'Internship' | 'Contract';
  postedDate: string;
  applyUrl: string;
}

export const MOCK_JOBS: Job[] = [
  {
    id: '1',
    title: 'Senior Software Engineer',
    company: 'Zomato',
    location: 'Gurgaon, India',
    description: 'Join our core engineering team to build high-performance systems that power food delivery for millions of users across India.',
    requiredSkills: ['Node.js', 'Go', 'Microservices', 'Redis', 'PostgreSQL', 'Kubernetes'],
    type: 'Full-time',
    postedDate: '2024-03-10',
    applyUrl: 'https://example.com/apply/1'
  },
  {
    id: '2',
    title: 'Frontend Developer (React)',
    company: 'Razorpay',
    location: 'Bangalore, India',
    description: 'We are looking for a skilled Frontend Developer to join our payments team. You will be responsible for building highly secure and accessible payment interfaces.',
    requiredSkills: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js', 'Testing Library'],
    type: 'Full-time',
    postedDate: '2024-03-09',
    applyUrl: 'https://example.com/apply/2'
  },
  {
    id: '3',
    title: 'Full Stack Developer',
    company: 'Swiggy',
    location: 'Hyderabad, India',
    description: 'Help us build the future of hyperlocal delivery. You will work across the stack to deliver features that impact millions of daily transactions.',
    requiredSkills: ['Java', 'Spring Boot', 'React', 'MySQL', 'AWS', 'Kafka'],
    type: 'Full-time',
    postedDate: '2024-03-08',
    applyUrl: 'https://example.com/apply/3'
  },
  {
    id: '4',
    title: 'Backend Engineer',
    company: 'Flipkart',
    location: 'Bangalore, India',
    description: 'Work on large-scale distributed systems that handle massive traffic during peak shopping seasons. Experience with high-throughput systems is a plus.',
    requiredSkills: ['Java', 'Python', 'Distributed Systems', 'NoSQL', 'Hadoop'],
    type: 'Full-time',
    postedDate: '2024-03-07',
    applyUrl: 'https://example.com/apply/4'
  },
  {
    id: '5',
    title: 'UX/UI Designer',
    company: 'Ola Cabs',
    location: 'Bangalore, India',
    description: 'Design intuitive and delightful experiences for our ride-sharing and electric vehicle platforms. Focus on user-centric design principles.',
    requiredSkills: ['Figma', 'Prototyping', 'User Research', 'Design Systems', 'Interaction Design'],
    type: 'Full-time',
    postedDate: '2024-03-06',
    applyUrl: 'https://example.com/apply/5'
  },
  {
    id: '6',
    title: 'Data Analyst',
    company: 'Reliance Jio',
    location: 'Mumbai, India',
    description: 'Analyze vast amounts of telecom data to identify trends and provide actionable insights for business growth and network optimization.',
    requiredSkills: ['SQL', 'Python', 'Tableau', 'Excel', 'Statistics', 'Power BI'],
    type: 'Full-time',
    postedDate: '2024-03-05',
    applyUrl: 'https://example.com/apply/6'
  },
  {
    id: '7',
    title: 'DevOps Engineer',
    company: 'Freshworks',
    location: 'Chennai, India',
    description: 'Manage and scale our global SaaS infrastructure. Focus on automation, reliability, and security across multiple cloud providers.',
    requiredSkills: ['AWS', 'Terraform', 'Jenkins', 'Docker', 'Python', 'Monitoring'],
    type: 'Full-time',
    postedDate: '2024-03-04',
    applyUrl: 'https://example.com/apply/7'
  },
  {
    id: '8',
    title: 'Mobile App Developer (Flutter)',
    company: 'Dream11',
    location: 'Mumbai, India',
    description: 'Build high-performance fantasy sports applications using Flutter. Experience with real-time data updates and animations is preferred.',
    requiredSkills: ['Flutter', 'Dart', 'State Management', 'Firebase', 'REST APIs'],
    type: 'Full-time',
    postedDate: '2024-03-03',
    applyUrl: 'https://example.com/apply/8'
  },
  {
    id: '9',
    title: 'Software Engineer Intern',
    company: 'Google',
    location: 'Bangalore, India',
    description: 'Join Google for a summer internship and work on real-world projects that impact billions of users worldwide.',
    requiredSkills: ['C++', 'Java', 'Python', 'Data Structures', 'Algorithms'],
    type: 'Internship',
    postedDate: '2024-03-02',
    applyUrl: 'https://example.com/apply/9'
  },
  {
    id: '10',
    title: 'Remote Full Stack Developer',
    company: 'GlobalTech India',
    location: 'Remote, India',
    description: 'Work from anywhere in India for a global tech firm. We value autonomy, clean code, and strong communication skills.',
    requiredSkills: ['React', 'Node.js', 'PostgreSQL', 'GraphQL', 'TypeScript'],
    type: 'Full-time',
    postedDate: '2024-03-01',
    applyUrl: 'https://example.com/apply/10'
  }
];
