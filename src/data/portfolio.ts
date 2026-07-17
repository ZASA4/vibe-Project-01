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
  /** 2-3 specific technical skills gained, shown in the expanded detail view. */
  competencies: string[]
  /** How this certification's knowledge applies to building production AI systems. */
  application: string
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
  details: string[]
}

export const profile: Profile = {
  name: 'Zaid Salah Abdulwahhab Alhashimi',
  title: 'AI Automation Engineer & Full-Stack Developer',
  bio: 'Passionate about building intelligent automation solutions and AI-powered applications. Leveraging advanced software engineering principles and cutting-edge tech stacks to bridge the gap between complex problems and efficient digital realities.',
  location: 'Samarra/Erbil, Iraq',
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
    competencies: [
      'Structured troubleshooting methodology',
      'Networking fundamentals (TCP/IP, DNS)',
      'Linux and Windows system administration',
    ],
    application:
      'Provides the operational foundation for diagnosing the infrastructure AI systems actually run on — container networking, server misconfiguration, service failures — before they surface as production incidents.',
    imageUrl:
      'https://coursera-certificate-images.s3.amazonaws.com/E248YB7JC528',
  },
  {
    id: 'dl-pytorch-ibm',
    title: 'Deep Learning with PyTorch',
    issuer: 'IBM',
    date: 'June 2026',
    description: 'Neural networks and deep learning models using PyTorch.',
    competencies: [
      'Building CNN and feedforward architectures in PyTorch',
      'Autograd-based backpropagation',
      'GPU-accelerated tensor operations',
    ],
    application:
      'Feeds directly into the model-training layer of any future AI Agent module — constructing and debugging custom PyTorch models rather than depending solely on pre-built APIs.',
    imageUrl:
      'https://coursera-certificate-images.s3.amazonaws.com/CKYET7XPEOT7',
  },
  {
    id: 'intro-neural-pytorch',
    title: 'Introduction to Neural Networks and PyTorch',
    issuer: 'IBM',
    date: 'June 2026',
    description: 'Fundamentals of neural network architectures.',
    competencies: [
      'Perceptron and multilayer network design',
      'Activation functions and loss landscapes',
      'PyTorch tensor and autograd fundamentals',
    ],
    application:
      'The conceptual base underneath every later deep-learning certification — necessary for reasoning about why an architecture works, not just how to call it.',
    imageUrl:
      'https://coursera-certificate-images.s3.amazonaws.com/Q3UGLJMGFN87',
  },
  {
    id: 'ai-job-search',
    title: 'Accelerate Your Job Search with AI',
    issuer: 'Google',
    date: 'June 2026',
    description: 'Optimizing professional career paths using AI tools.',
    competencies: [
      'Prompt engineering for document generation',
      'Applying LLMs to structured personal-data tasks',
      'AI-assisted research workflows',
    ],
    application:
      'The direct conceptual seed for this suite’s CV Optimizer and Cover Letter Gen modules — applying LLM prompting patterns to a real use case before generalizing them into a product.',
    imageUrl:
      'https://coursera-certificate-images.s3.amazonaws.com/WTV7BU61N51D',
  },
  {
    id: 'it-security',
    title: 'IT Security: Defense against the digital dark arts',
    issuer: 'Google',
    date: 'June 2026',
    description: 'Securing infrastructure and defending against threats.',
    competencies: [
      'Threat modeling and common attack vectors',
      'Encryption and PKI fundamentals',
      'Network defense: firewalls, VPNs, hardening',
    ],
    application:
      'Underpins secure handling of user data and API credentials across the suite — particularly relevant to the AI Agent module, which will hold third-party API keys and orchestrate automated actions.',
    imageUrl:
      'https://coursera-certificate-images.s3.amazonaws.com/MCMV4PADDDOP',
  },
  {
    id: 'sys-admin',
    title: 'System Administration and IT Infrastructure Services',
    issuer: 'Google',
    date: 'June 2026',
    description: 'Managing IT infrastructure and cloud services.',
    competencies: [
      'Infrastructure provisioning and configuration management',
      'Cloud and on-prem service administration',
      'Systems monitoring and backup strategy',
    ],
    application:
      'Maps directly to deploying and operating the suite’s services — provisioning the environment each module runs in, not just writing the code that runs inside it.',
    imageUrl:
      'https://coursera-certificate-images.s3.amazonaws.com/DAYU1QX9JLXD',
  },
  {
    id: 'os-power-user',
    title: 'Operating Systems and You: Becoming a Power User',
    issuer: 'Google',
    date: 'June 2026',
    description: 'Advanced OS mastery and performance optimization.',
    competencies: [
      'Shell scripting and command-line automation',
      'Filesystem and process management',
      'OS-level performance tuning',
    ],
    application:
      'Enables faster local development and debugging cycles — scripting repetitive build and deploy tasks instead of performing them manually.',
    imageUrl:
      'https://coursera-certificate-images.s3.amazonaws.com/JXOEEA1RW0YZ',
  },
  {
    id: 'networking',
    title: 'The Bits and Bytes of Computer Networking',
    issuer: 'Google',
    date: 'June 2026',
    description: 'Core networking protocols and architecture.',
    competencies: [
      'TCP/IP stack and the OSI model',
      'DNS, DHCP, and HTTP protocol behavior',
      'Subnetting and network troubleshooting',
    ],
    application:
      'Necessary for reasoning about how a deployed frontend and its third-party integrations actually communicate over the network, rather than treating it as a black box.',
    imageUrl:
      'https://coursera-certificate-images.s3.amazonaws.com/DGTW2RH7CKGS',
  },
  {
    id: 'tech-support',
    title: 'Technical Support Fundamentals',
    issuer: 'Google',
    date: 'June 2026',
    description: 'Core concepts in technical troubleshooting.',
    competencies: [
      'Structured troubleshooting methodology',
      'Technical communication under pressure',
      'Ticketing and escalation workflows',
    ],
    application:
      'Translates into disciplined debugging practice — isolating variables and reproducing issues systematically, the same method used to trace a stale-cache or asset-mapping bug in production.',
    imageUrl:
      'https://coursera-certificate-images.s3.amazonaws.com/SA8I6P3JT0SP',
  },
  {
    id: 'foundations-ai',
    title: 'Foundations of AI and Machine Learning',
    issuer: 'Microsoft',
    date: 'April 2026',
    description: 'Core principles of modern AI and ML systems.',
    competencies: [
      'ML problem framing: classification, regression, clustering',
      'Core algorithm families and their tradeoffs',
      'Responsible-AI considerations',
    ],
    application:
      'Provides the decision framework for choosing the right approach — knowing when a rules-based system beats a model, instead of defaulting to AI for its own sake.',
    imageUrl:
      'https://coursera-certificate-images.s3.amazonaws.com/VN9PBR2CB8NO',
  },
  {
    id: 'gen-ai-apps',
    title: 'Develop Generative AI Applications: Get Started',
    issuer: 'IBM',
    date: 'April 2026',
    description: 'Building applications with Generative AI models.',
    competencies: [
      'LLM application architecture: prompting and context management',
      'Integrating generative models into application logic',
      'Evaluating generative output quality',
    ],
    application:
      'The most directly applicable certification to this suite’s own AI Agent module — the pattern for wrapping an LLM in application logic rather than exposing it as a standalone chat interface.',
    imageUrl:
      'https://coursera-certificate-images.s3.amazonaws.com/I4VEIVLDG49G',
  },
  {
    id: 'python-os',
    title: 'Using Python to Interact with the Operating System',
    issuer: 'Google',
    date: 'April 2026',
    description: 'Automating OS tasks with Python scripts.',
    competencies: [
      'File I/O and filesystem automation',
      'Process management and subprocess control',
      'Error handling for system-level scripts',
    ],
    application:
      'Backs the automation layer this suite depends on — the Job Scraper’s scheduled runs and any future file-based data pipeline.',
    imageUrl:
      'https://coursera-certificate-images.s3.amazonaws.com/O4O9IPU7UK45',
  },
  {
    id: 'cpp-oop',
    title: 'Introduction to Object-Oriented Programming in C++',
    issuer: 'University of London',
    date: 'April 2026',
    description: 'Advanced software design using C++.',
    competencies: [
      'Class and object design, encapsulation',
      'Inheritance and polymorphism',
      'Memory management fundamentals',
    ],
    application:
      'Reinforces the same component-boundary thinking applied to this suite’s TypeScript/React architecture — well-encapsulated units with clear interfaces, independent of language.',
    imageUrl:
      'https://coursera-certificate-images.s3.amazonaws.com/LMV29SH78IN1',
  },
  {
    id: 'python-crash',
    title: 'Crash Course on Python',
    issuer: 'Google',
    date: 'April 2026',
    description: 'Fundamental Python programming for automation.',
    competencies: [
      'Core Python syntax and data structures',
      'Functions and control flow',
      'Basic scripting patterns',
    ],
    application:
      'The baseline fluency every other Python-based certification and module in this suite builds on.',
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
    competencies: [
      'Sequential and functional API model building in Keras',
      'TensorFlow training loops and callbacks',
      'Model evaluation and hyperparameter tuning',
    ],
    application:
      'Gives a second production-grade deep-learning framework alongside PyTorch — relevant when a target deployment environment favors the TensorFlow ecosystem (e.g. TensorFlow Serving).',
    imageUrl:
      'https://coursera-certificate-images.s3.amazonaws.com/1BDQLQ9KDGKK',
  },
  {
    id: 'intro-keras',
    title: 'Introduction to Deep Learning & Neural Networks with Keras',
    issuer: 'IBM',
    date: 'April 2026',
    description: 'Building and training models in Keras.',
    competencies: [
      'Keras model-building fundamentals',
      'Activation, loss, and optimizer selection',
      'Basic regularization: dropout, early stopping',
    ],
    application:
      'A companion foundation to the PyTorch track — enough fluency in both major frameworks to choose based on the problem, not just familiarity.',
    imageUrl:
      'https://coursera-certificate-images.s3.amazonaws.com/3JXIBDQNKDYE',
  },
  {
    id: 'ml-python',
    title: 'Machine Learning with Python',
    issuer: 'IBM',
    date: 'April 2026',
    description: 'Supervised and unsupervised learning techniques.',
    competencies: [
      'Classical ML algorithms via scikit-learn',
      'Model evaluation metrics and cross-validation',
      'Feature engineering',
    ],
    application:
      'Classical ML is frequently the correct, cheaper answer before reaching for deep learning — this is the toolkit for cases like the CV Optimizer’s resume-scoring logic, where a feature-based model may outperform a heavier one.',
    imageUrl:
      'https://coursera-certificate-images.s3.amazonaws.com/BFPZBWL9I4CQ',
  },
  {
    id: 'stats-data',
    title: 'Statistics for Data Science Essentials',
    issuer: 'University of Pennsylvania',
    date: 'April 2026',
    description: 'Mathematical foundations for data-driven decisions.',
    competencies: [
      'Probability distributions and hypothesis testing',
      'Descriptive and inferential statistics',
      'Statistical reasoning for model evaluation',
    ],
    application:
      'The mathematical grounding for interpreting model output correctly — knowing whether a performance difference is statistically meaningful or noise.',
    imageUrl:
      'https://coursera-certificate-images.s3.amazonaws.com/1SK9U9HO69ZJ',
  },
  {
    id: 'ai-essentials',
    title: 'Artificial Intelligence Essentials',
    issuer: 'University of Pennsylvania',
    date: 'April 2026',
    description: 'Strategic overview of AI technologies.',
    competencies: [
      'AI capability and limitation assessment',
      'Strategic AI-adoption frameworks',
      'Ethical and business-impact considerations',
    ],
    application:
      'Provides the strategic layer above the technical one — evaluating where AI should be applied in this suite, and where it shouldn’t, rather than defaulting to it everywhere.',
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
    details: [
      'Delivered end-to-end — architecture, component system, animation layer, and a third-party form integration — in a compressed, roughly three-week development cycle, run in parallel alongside other active engineering workstreams. Every structural decision, from component boundaries to the shape of the data model, was made to keep velocity high without borrowing against long-term maintainability.',
      'Backed by a foundation in AI engineering and reinforced by professional certifications spanning IT infrastructure (Google IT Support) and applied deep learning (IBM, PyTorch/Keras/TensorFlow), the build required resolving real integration challenges: reconciling a UI library’s newer composition API with its own styling conventions, and auditing a full data-to-asset mapping against source-of-truth verification rather than assumption.',
      'The core engineering challenge wasn’t writing the UI — it was holding production-grade stability steady while iterating quickly: catching a stale build-cache issue, a deprecated compiler flag, and a mismatched certificate-image mapping before they reached the live site, not after. Verify, don’t assume — that standard is applied across every module in this suite.',
      'What’s live today is a deliberately scoped MVP: one focused slice — the portfolio and profile layer — of a five-module suite. The architecture behind it (typed data models, componentized sections, a documented environment-variable contract for third-party services) is built to absorb 10x the surface area — four more modules and an orchestrating AI agent — without a rewrite.',
    ],
  },
  {
    id: 'cv-optimizer',
    name: 'CV Optimizer',
    description: 'Analyzes and rewrites resumes to match target roles.',
    status: 'coming-soon',
    icon: FileText,
    details: [
      'Planned module. Ingests a resume and a target job description, applies structured NLP techniques to identify skill-gap and keyword-alignment opportunities, and produces a rewritten draft that preserves the candidate’s voice while optimizing for applicant-tracking-system parsing.',
    ],
  },
  {
    id: 'job-scraper',
    name: 'Job Scraper',
    description: 'Aggregates and filters relevant job postings automatically.',
    status: 'coming-soon',
    icon: Briefcase,
    details: [
      'Planned module. A scheduled aggregation pipeline that pulls postings from multiple job boards, normalizes them into a single schema, and applies configurable filters — role, seniority, location, stack — so only relevant matches surface.',
    ],
  },
  {
    id: 'cover-letter-gen',
    name: 'Cover Letter Gen',
    description: 'Generates tailored cover letters for each application.',
    status: 'coming-soon',
    icon: FileText,
    details: [
      'Planned module. Generates a first-draft cover letter tailored to a specific posting and the CV Optimizer’s output, using a consistent tone template that keeps every letter on-brand and fast to personalize.',
    ],
  },
  {
    id: 'ai-agent',
    name: 'AI Agent',
    description: 'The orchestrator that ties every tool in the suite together.',
    status: 'coming-soon',
    icon: Bot,
    details: [
      'Planned module. The orchestration layer that chains CV Optimizer, Job Scraper, and Cover Letter Gen into a single automated workflow, with a conversational interface for reviewing and approving each step before it runs.',
    ],
  },
]
