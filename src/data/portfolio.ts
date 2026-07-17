import type { LucideIcon } from 'lucide-react'
import {
  Bot,
  Briefcase,
  Code2,
  Cpu,
  Database,
  FileText,
  LayoutGrid,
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

export type ProjectStatus = 'in-progress' | 'planned'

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

// Placeholder — Python, C++, SQL as specified.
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
]

export const certificates: Certificate[] = [
  {
    id: 'google-it-support',
    title: 'Google IT Support Professional Certificate',
    issuer: 'Google',
    date: 'June 2026',
    description:
      'Comprehensive IT support, networking, and system administration.',
  },
  {
    id: 'dl-pytorch-ibm',
    title: 'Deep Learning with PyTorch',
    issuer: 'IBM',
    date: 'June 2026',
    description: 'Neural networks and deep learning models using PyTorch.',
  },
  {
    id: 'intro-neural-pytorch',
    title: 'Introduction to Neural Networks and PyTorch',
    issuer: 'IBM',
    date: 'June 2026',
    description: 'Fundamentals of neural network architectures.',
  },
  {
    id: 'ai-job-search',
    title: 'Accelerate Your Job Search with AI',
    issuer: 'Google',
    date: 'June 2026',
    description: 'Optimizing professional career paths using AI tools.',
  },
  {
    id: 'it-security',
    title: 'IT Security: Defense against the digital dark arts',
    issuer: 'Google',
    date: 'June 2026',
    description: 'Securing infrastructure and defending against threats.',
  },
  {
    id: 'sys-admin',
    title: 'System Administration and IT Infrastructure Services',
    issuer: 'Google',
    date: 'June 2026',
    description: 'Managing IT infrastructure and cloud services.',
  },
  {
    id: 'os-power-user',
    title: 'Operating Systems and You: Becoming a Power User',
    issuer: 'Google',
    date: 'June 2026',
    description: 'Advanced OS mastery and performance optimization.',
  },
  {
    id: 'networking',
    title: 'The Bits and Bytes of Computer Networking',
    issuer: 'Google',
    date: 'June 2026',
    description: 'Core networking protocols and architecture.',
  },
  {
    id: 'tech-support',
    title: 'Technical Support Fundamentals',
    issuer: 'Google',
    date: 'June 2026',
    description: 'Core concepts in technical troubleshooting.',
  },
  {
    id: 'foundations-ai',
    title: 'Foundations of AI and Machine Learning',
    issuer: 'Microsoft',
    date: 'April 2026',
    description: 'Core principles of modern AI and ML systems.',
  },
  {
    id: 'gen-ai-apps',
    title: 'Develop Generative AI Applications: Get Started',
    issuer: 'IBM',
    date: 'April 2026',
    description: 'Building applications with Generative AI models.',
  },
  {
    id: 'python-os',
    title: 'Using Python to Interact with the Operating System',
    issuer: 'Google',
    date: 'April 2026',
    description: 'Automating OS tasks with Python scripts.',
  },
  {
    id: 'cpp-oop',
    title: 'Introduction to Object-Oriented Programming in C++',
    issuer: 'University of London',
    date: 'April 2026',
    description: 'Advanced software design using C++.',
  },
  {
    id: 'python-crash',
    title: 'Crash Course on Python',
    issuer: 'Google',
    date: 'April 2026',
    description: 'Fundamental Python programming for automation.',
  },
  {
    id: 'keras-tensorflow',
    title: 'Deep Learning with Keras and Tensorflow',
    issuer: 'IBM',
    date: 'April 2026',
    description:
      'Deploying neural networks with industry-standard frameworks.',
  },
  {
    id: 'intro-keras',
    title: 'Introduction to Deep Learning & Neural Networks with Keras',
    issuer: 'IBM',
    date: 'April 2026',
    description: 'Building and training models in Keras.',
  },
  {
    id: 'ml-python',
    title: 'Machine Learning with Python',
    issuer: 'IBM',
    date: 'April 2026',
    description: 'Supervised and unsupervised learning techniques.',
  },
  {
    id: 'stats-data',
    title: 'Statistics for Data Science Essentials',
    issuer: 'University of Pennsylvania',
    date: 'April 2026',
    description: 'Mathematical foundations for data-driven decisions.',
  },
  {
    id: 'ai-essentials',
    title: 'Artificial Intelligence Essentials',
    issuer: 'University of Pennsylvania',
    date: 'April 2026',
    description: 'Strategic overview of AI technologies.',
  },
]

// The 5 modular tools in the AI-Powered Career Automation Suite.
export const projects: Project[] = [
  {
    id: 'portfolio-ui',
    name: 'Portfolio UI',
    description: 'This site — the professional profile and showcase you are looking at now.',
    status: 'in-progress',
    icon: LayoutGrid,
  },
  {
    id: 'cv-optimizer',
    name: 'CV Optimizer',
    description: 'Analyzes and rewrites resumes to match target roles.',
    status: 'planned',
    icon: FileText,
  },
  {
    id: 'job-scraper',
    name: 'Job Scraper',
    description: 'Aggregates and filters relevant job postings automatically.',
    status: 'planned',
    icon: Briefcase,
  },
  {
    id: 'cover-letter-gen',
    name: 'Cover Letter Gen',
    description: 'Generates tailored cover letters for each application.',
    status: 'planned',
    icon: FileText,
  },
  {
    id: 'ai-agent',
    name: 'AI Agent',
    description: 'The orchestrator that ties every tool in the suite together.',
    status: 'planned',
    icon: Bot,
  },
]
