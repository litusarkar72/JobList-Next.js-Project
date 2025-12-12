import { NextResponse } from 'next/server';

const jobs = [
  {
    id: 1,
    title: 'Senior Frontend Developer',
    company: 'TechCorp Inc.',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$120,000 - $150,000',
    description: 'We are looking for a Senior Frontend Developer to join our dynamic team. You will be responsible for developing user-facing web applications using modern JavaScript frameworks.',
    requirements: [
      '5+ years of experience with React/Vue/Angular',
      'Strong knowledge of JavaScript, HTML, CSS',
      'Experience with state management libraries',
      'Familiarity with testing frameworks'
    ],
    benefits: [
      'Health insurance',
      'Flexible working hours',
      'Remote work options',
      'Professional development budget'
    ],
    postedDate: '2024-01-15',
    applicationDeadline: '2024-02-15'
  },
  {
    id: 2,
    title: 'Backend Engineer',
    company: 'DataFlow Solutions',
    location: 'New York, NY',
    type: 'Full-time',
    salary: '$110,000 - $140,000',
    description: 'Join our backend team to build scalable and robust server-side applications. You will work with microservices architecture and cloud technologies.',
    requirements: [
      '4+ years of experience with Node.js or Python',
      'Experience with databases (SQL/NoSQL)',
      'Knowledge of cloud platforms (AWS/GCP/Azure)',
      'Understanding of microservices architecture'
    ],
    benefits: [
      'Comprehensive health coverage',
      'Stock options',
      '401(k) matching',
      'Unlimited PTO'
    ],
    postedDate: '2024-01-12',
    applicationDeadline: '2024-02-12'
  },
  {
    id: 3,
    title: 'UX/UI Designer',
    company: 'Creative Studios',
    location: 'Los Angeles, CA',
    type: 'Contract',
    salary: '$80,000 - $100,000',
    description: 'We are seeking a talented UX/UI Designer to create intuitive and engaging user experiences for our digital products.',
    requirements: [
      '3+ years of UX/UI design experience',
      'Proficiency in Figma, Sketch, or Adobe XD',
      'Strong portfolio showcasing design process',
      'Understanding of user-centered design principles'
    ],
    benefits: [
      'Flexible schedule',
      'Creative freedom',
      'Latest design tools',
      'Collaborative environment'
    ],
    postedDate: '2024-01-10',
    applicationDeadline: '2024-02-10'
  },
  {
    id: 4,
    title: 'DevOps Engineer',
    company: 'CloudTech Systems',
    location: 'Austin, TX',
    type: 'Full-time',
    salary: '$130,000 - $160,000',
    description: 'Looking for a DevOps Engineer to streamline our development and deployment processes. You will work with CI/CD pipelines and infrastructure automation.',
    requirements: [
      '4+ years of DevOps experience',
      'Experience with Docker and Kubernetes',
      'Knowledge of CI/CD tools (Jenkins, GitLab CI)',
      'Scripting skills (Bash, Python)'
    ],
    benefits: [
      'Top-tier health benefits',
      'Learning and development budget',
      'Remote-first culture',
      'Equity participation'
    ],
    postedDate: '2024-01-08',
    applicationDeadline: '2024-02-08'
  },
  {
    id: 5,
    title: 'Product Manager',
    company: 'InnovateLab',
    location: 'Seattle, WA',
    type: 'Full-time',
    salary: '$140,000 - $170,000',
    description: 'We are looking for a Product Manager to drive product strategy and execution. You will work closely with engineering, design, and business teams.',
    requirements: [
      '5+ years of product management experience',
      'Strong analytical and problem-solving skills',
      'Experience with agile methodologies',
      'Excellent communication skills'
    ],
    benefits: [
      'Competitive salary and bonus',
      'Comprehensive benefits package',
      'Professional growth opportunities',
      'Flexible work arrangements'
    ],
    postedDate: '2024-01-05',
    applicationDeadline: '2024-02-05'
  },
  {
    id: 6,
    title: 'Data Scientist',
    company: 'AI Innovations',
    location: 'Boston, MA',
    type: 'Full-time',
    salary: '$125,000 - $155,000',
    description: 'Join our data science team to build machine learning models and extract insights from large datasets.',
    requirements: [
      'PhD or Masters in Data Science, Statistics, or related field',
      'Experience with Python, R, and SQL',
      'Knowledge of machine learning algorithms',
      'Experience with big data technologies'
    ],
    benefits: [
      'Research and development time',
      'Conference attendance budget',
      'Health and wellness programs',
      'Collaborative research environment'
    ],
    postedDate: '2024-01-03',
    applicationDeadline: '2024-02-03'
  }
];

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const location = searchParams.get('location');
  const jobTitle = searchParams.get('jobTitle');
  const page = parseInt(searchParams.get('page')) || 1;
  const limit = parseInt(searchParams.get('limit')) || 10;

  let filteredJobs = jobs;

  if (location && location !== 'all') {
    filteredJobs = filteredJobs.filter(job => 
      job.location.toLowerCase().includes(location.toLowerCase())
    );
  }

  if (jobTitle && jobTitle !== 'all') {
    filteredJobs = filteredJobs.filter(job => 
      job.title.toLowerCase().includes(jobTitle.toLowerCase())
    );
  }

  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedJobs = filteredJobs.slice(startIndex, endIndex);

  return NextResponse.json({
    jobs: paginatedJobs,
    total: filteredJobs.length,
    page,
    totalPages: Math.ceil(filteredJobs.length / limit),
    hasMore: endIndex < filteredJobs.length
  });
}

export async function POST(request) {
  const { action } = await request.json();
  
  if (action === 'getFilterOptions') {
    const locations = [...new Set(jobs.map(job => job.location))];
    const jobTitles = [...new Set(jobs.map(job => job.title))];
    
    return NextResponse.json({
      locations,
      jobTitles
    });
  }
  
  return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
}