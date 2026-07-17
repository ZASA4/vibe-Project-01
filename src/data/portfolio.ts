import type { LucideIcon } from 'lucide-react'
import {
  Bot,
  BrainCircuit,
  Briefcase,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileText,
  Headset,
  LayoutGrid,
  Sparkles,
} from 'lucide-react'

export interface Profile {
  name: string
  title: string
  bio: string
  location: string
  email: string
  links: { label: string; href: string }[]
}

export interface Skill {
  name: string
  icon: LucideIcon
  description: string
}

export interface Certificate {
  id: string
  title: string
  issuer: string
  date: string
  description: string
  imageUrl?: string
  credentialUrl?: string
}

export type ProjectStatus = 'live' | 'coming-soon'

export interface Project {
  id: string
  name: string
  description: string
  status: ProjectStatus
  icon: LucideIcon
}

export const profile: Profile = {
  name: 'Zaid Salah Abdulwahhab Alhashimi',
  title: 'AI Automation Engineer & Full-Stack Developer',
  bio: 'Passionate about building intelligent automation solutions and AI-powered applications. Leveraging advanced software engineering principles and cutting-edge tech stacks to bridge the gap between complex problems and efficient digital realities.',
  location: 'Samara/Erbil, Iraq',
  email: 'drzaidsaaa971@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/ZASA4' },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/zaid-salah-abdulwahhab-alhashimi-2675a73a4',
    },
  ],
}

export const skills: Skill[] = [
  {
    name: 'Python',
    icon: Code2,
    description: 'General-purpose scripting, automation, and backend development.',
  },
  {
    name: 'C++',
    icon: Cpu,
    description: 'Performance-critical and systems-level programming.',
  },
  {
    name: 'SQL',
    icon: Database,
    description: 'Relational database design and querying.',
  },
  {
    name: 'Cloud Computing',
    icon: Cloud,
    description: 'Cloud infrastructure, deployment, and IT services management.',
  },
  {
    name: 'IT Support',
    icon: Headset,
    description: 'Technical troubleshooting, networking, and system administration.',
  },
  {
    name: 'Machine Learning',
    icon: BrainCircuit,
    description: 'Neural networks and model training with PyTorch, Keras, and TensorFlow.',
  },
  {
    name: 'Generative AI',
    icon: Sparkles,
    description: 'Building and integrating applications powered by generative AI models.',
  },
]

export const certificates: Certificate[] = [
  {
    id: 'google-it-support',
    title: 'Google IT Support Professional Certificate',
    issuer: 'Google',
    date: 'June 2026',
    description:
      'Comprehensive IT support, networking, and system administration.',
    imageUrl:
      'https://coursera-certificate-images.s3.amazonaws.com/E248YB7JC528',
  },
  {
    id: 'dl-pytorch-ibm',
    title: 'Deep Learning with PyTorch',
    issuer: 'IBM',
    date: 'June 2026',
    description: 'Neural networks and deep learning models using PyTorch.',
    imageUrl:
      'https://coursera-certificate-images.s3.amazonaws.com/CKYET7XPEOT7',
  },
  {
    id: 'intro-neural-pytorch',
    title: 'Introduction to Neural Networks and PyTorch',
    issuer: 'IBM',
    date: 'June 2026',
    description: 'Fundamentals of neural network architectures.',
    imageUrl:
      'https://coursera-certificate-images.s3.amazonaws.com/Q3UGLJMGFN87',
  },
  {
    id: 'ai-job-search',
    title: 'Accelerate Your Job Search with AI',
    issuer: 'Google',
    date: 'June 2026',
    description: 'Optimizing professional career paths using AI tools.',
    imageUrl:
      'https://coursera-certificate-images.s3.amazonaws.com/WTV7BU61N51D',
  },
  {
    id: 'it-security',
    title: 'IT Security: Defense against the digital dark arts',
    issuer: 'Google',
    date: 'June 2026',
    description: 'Securing infrastructure and defending against threats.',
    imageUrl:
      'https://coursera-certificate-images.s3.amazonaws.com/MCMV4PADDDOP',
  },
  {
    id: 'sys-admin',
    title: 'System Administration and IT Infrastructure Services',
    issuer: 'Google',
    date: 'June 2026',
    description: 'Managing IT infrastructure and cloud services.',
    imageUrl:
      'https://coursera-certificate-images.s3.amazonaws.com/DAYU1QX9JLXD',
  },
  {
    id: 'os-power-user',
    title: 'Operating Systems and You: Becoming a Power User',
    issuer: 'Google',
    date: 'June 2026',
    description: 'Advanced OS mastery and performance optimization.',
    imageUrl:
      'https://coursera-certificate-images.s3.amazonaws.com/JXOEEA1RW0YZ',
  },
  {
    id: 'networking',
    title: 'The Bits and Bytes of Computer Networking',
    issuer: 'Google',
    date: 'June 2026',
    description: 'Core networking protocols and architecture.',
    imageUrl:
      'https://coursera-certificate-images.s3.amazonaws.com/DGTW2RH7CKGS',
  },
  {
    id: 'tech-support',
    title: 'Technical Support Fundamentals',
    issuer: 'Google',
    date: 'June 2026',
    description: 'Core concepts in technical troubleshooting.',
    imageUrl:
      'https://coursera-certificate-images.s3.amazonaws.com/SA8I6P3JT0SP',
  },
  {
    id: 'foundations-ai',
    title: 'Foundations of AI and Machine Learning',
    issuer: 'Microsoft',
    date: 'April 2026',
    description: 'Core principles of modern AI and ML systems.',
    imageUrl:
      'https://coursera-certificate-images.s3.amazonaws.com/VN9PBR2CB8NO',
  },
  {
    id: 'gen-ai-apps',
    title: 'Develop Generative AI Applications: Get Started',
    issuer: 'IBM',
    date: 'April 2026',
    description: 'Building applications with Generative AI models.',
    imageUrl:
      'https://coursera-certificate-images.s3.amazonaws.com/I4VEIVLDG49G',
  },
  {
    id: 'python-os',
    title: 'Using Python to Interact with the Operating System',
    issuer: 'Google',
    date: 'April 2026',
    description: 'Automating OS tasks with Python scripts.',
    imageUrl:
      'https://coursera-certificate-images.s3.amazonaws.com/O4O9IPU7UK45',
  },
  {
    id: 'cpp-oop',
    title: 'Introduction to Object-Oriented Programming in C++',
    issuer: 'University of London',
    date: 'April 2026',
    description: 'Advanced software design using C++.',
    imageUrl:
      'https://coursera-certificate-images.s3.amazonaws.com/LMV29SH78IN1',
  },
  {
    id: 'python-crash',
    title: 'Crash Course on Python',
    issuer: 'Google',
    date: 'April 2026',
    description: 'Fundamental Python programming for automation.',
    imageUrl:
      'https://coursera-certificate-images.s3.amazonaws.com/PNESNF03G7FY',
  },
  {
    id: 'keras-tensorflow',
    title: 'Deep Learning with Keras and Tensorflow',
    issuer: 'IBM',
    date: 'April 2026',
    description:
      'Deploying neural networks with industry-standard frameworks.',
    imageUrl:
      'https://coursera-certificate-images.s3.amazonaws.com/1BDQLQ9KDGKK',
  },
  {
    id: 'intro-keras',
    title: 'Introduction to Deep Learning & Neural Networks with Keras',
    issuer: 'IBM',
    date: 'April 2026',
    description: 'Building and training models in Keras.',
    imageUrl:
      'https://coursera-certificate-images.s3.amazonaws.com/3JXIBDQNKDYE',
  },
  {
    id: 'ml-python',
    title: 'Machine Learning with Python',
    issuer: 'IBM',
    date: 'April 2026',
    description: 'Supervised and unsupervised learning techniques.',
    imageUrl:
      'https://coursera-certificate-images.s3.amazonaws.com/BFPZBWL9I4CQ',
  },
  {
    id: 'stats-data',
    title: 'Statistics for Data Science Essentials',
    issuer: 'University of Pennsylvania',
    date: 'April 2026',
    description: 'Mathematical foundations for data-driven decisions.',
    imageUrl:
      'https://coursera-certificate-images.s3.amazonaws.com/1SK9U9HO69ZJ',
  },
  {
    id: 'ai-essentials',
    title: 'Artificial Intelligence Essentials',
    issuer: 'University of Pennsylvania',
    date: 'April 2026',
    description: 'Strategic overview of AI technologies.',
    imageUrl:
      'https://coursera-certificate-images.s3.amazonaws.com/3ATUMQBWCY5E',
  },
]

export const projects: Project[] = [
  {
    id: 'portfolio-ui',
    name: 'AI-Powered Career Automation Suite',
    description: 'This site — the professional profile and showcase for the suite, deployed and live.',
    status: 'live',
    icon: LayoutGrid,
  },
  {
    id: 'cv-optimizer',
    name: 'CV Optimizer',
    description: 'Analyzes and rewrites resumes to match target roles.',
    status: 'coming-soon',
    icon: FileText,
  },
  {
    id: 'job-scraper',
    name: 'Job Scraper',
    description: 'Aggregates and filters relevant job postings automatically.',
    status: 'coming-soon',
    icon: Briefcase,
  },
  {
    id: 'cover-letter-gen',
    name: 'Cover Letter Gen',
    description: 'Generates tailored cover letters for each application.',
    status: 'coming-soon',
    icon: FileText,
  },
  {
    id: 'ai-agent',
    name: 'AI Agent',
    description: 'The orchestrator that ties every tool in the suite together.',
    status: 'coming-soon',
    icon: Bot,
  },
]
