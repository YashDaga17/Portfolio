// Portfolio Data - Comprehensive and Professional
export interface PersonalInfo {
  name: string
  title: string
  subtitle: string
  description: string
  location: string
  email: string
  phone: string
  avatar: string
  resume: string
  social: {
    github: string
    linkedin: string
    twitter: string
    instagram?: string
    youtube?: string
    medium?: string
  }
  stats: {
    experience: string
    projects: string
    technologies: string
    contributions: string
  }
}

export interface Certificate {
  id: string
  name: string
  issuer: string
  date: string
  credentialId?: string
  url?: string
  skills: string[]
}

export interface Skill {
  name: string
  category: 'Frontend' | 'Backend' | 'Database' | 'DevOps' | 'Mobile' | 'Design' | 'Version Control & Testing' | 'AI & Data'
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert'
  icon?: string
  color?: string
}

export interface Experience {
  id: string
  company: string
  position: string
  duration: string
  startDate: string
  endDate?: string
  location: string
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Internship' | 'Freelance'
  description: string
  achievements: string[]
  technologies: string[]
  companyLogo?: string
  companyUrl?: string
}

export interface Project {
  id: string
  title: string
  description: string
  longDescription: string
  image: string
  images: string[]
  technologies: string[]
  features: string[]
  challenges?: string
  solution?: string
  impact?: string
  github?: string
  live?: string
  demo?: string
  status: 'Completed' | 'In Progress' | 'Planned'
  category: 'Web App' | 'AI Platform' | 'Client Build' | 'Developer Tool' | 'Mobile App' | 'Other'
  highlighted: boolean
}

export interface Education {
  id: string
  institution: string
  degree: string
  field: string
  duration: string
  startDate: string
  endDate?: string
  location: string
  gpa?: string
  honors?: string[]
  coursework: string[]
  activities?: string[]
  logo?: string
}

export interface Hackathon {
  id: string
  name: string
  organizer: string
  date: string
  duration: string
  location: string
  type: 'Online' | 'In-person' | 'Hybrid'
  position: string
  award?: string
  project: {
    title: string
    description: string
    technologies: string[]
    github?: string
    demo?: string
    devpost?: string
  }
  teamSize: number
  highlights: string[]
}

export interface Testimonial {
  id: string
  name: string
  position: string
  company: string
  content: string
  avatar: string
  rating: number
  date: string
  relationship: 'Colleague' | 'Client' | 'Manager' | 'Mentor' | 'Student' | 'Other'
}

export interface Service {
  id: string
  title: string
  description: string
  icon: string
  features: string[]
  technologies: string[]
  priceRange?: string
}

export interface Volunteering {
  id: string
  organization: string
  role: string
  duration: string
  startDate: string
  endDate?: string
  location: string
  description: string
  achievements: string[]
  skills: string[]
  type: 'Community Service' | 'Technical' | 'Educational' | 'Environmental' | 'Other'
}

export interface Publication {
  id: string
  title: string
  type: 'Journal Paper' | 'Conference Paper' | 'Workshop Paper' | 'Technical Report' | 'Blog Post'
  authors: string[]
  venue: string
  date: string
  abstract: string
  keywords: string[]
  url?: string
  doi?: string
  citations?: number
}

export interface Achievement {
  id: string
  title: string
  category: 'Academic' | 'Professional' | 'Technical' | 'Competition' | 'Recognition'
  date: string
  organization: string
  description: string
  significance: string
}

// Personal Information
export const personalInfo: PersonalInfo = {
  name: "Yash Daga",
  title: "Software Engineer",
  subtitle: "TypeScript, Python & AI/LLM Integration",
  description: "Software Engineer with expertise in TypeScript, Python, and integrating LLMs into robust full-stack platforms. Google Hackathon winner with a strong background in building cost-optimized AI pipelines, autonomous agents, and scalable front-end solutions.",
  location: "Bengaluru, Karnataka, India",
  email: "dagayash7@gmail.com",
  phone: "9535417493",
  avatar: "/professional_avtar.png",
  resume: "https://drive.google.com/file/d/1Ir_bODg0SSnRjrYHycel30ml9s5YWVI0/view?usp=drive_link",
  social: {
    github: "https://github.com/YashDaga17",
    linkedin: "https://linkedin.com/in/yashdaga17",
    twitter: "https://twitter.com/yashdaga17",
    instagram: "https://www.instagram.com/_pixs__",
  },
  stats: {
    experience: "3+",
    projects: "10+",
    technologies: "20+",
    contributions: "5+",
  }
}

// Skills & Technologies - Comprehensive and Updated
export const skills: Skill[] = [
  // Frontend Development
  { name: "React.js", category: "Frontend", level: "Expert", icon: "⚛️", color: "#61DAFB" },
  { name: "Next.js", category: "Frontend", level: "Expert", icon: "▲", color: "#000000" },
  { name: "TypeScript", category: "Frontend", level: "Expert", icon: "🔷", color: "#3178C6" },
  { name: "JavaScript", category: "Frontend", level: "Expert", icon: "🟨", color: "#F7DF1E" },
  { name: "Tailwind CSS", category: "Frontend", level: "Expert", icon: "🎨", color: "#06B6D4" },
  { name: "HTML5", category: "Frontend", level: "Expert", icon: "🟠", color: "#E34F26" },
  { name: "CSS3", category: "Frontend", level: "Expert", icon: "🔵", color: "#1572B6" },

  // Backend Development
  { name: "Node.js", category: "Backend", level: "Expert", icon: "🟢", color: "#339933" },
  { name: "Express.js", category: "Backend", level: "Expert", icon: "🚂", color: "#000000" },

  // Database & Storage
  { name: "MongoDB", category: "Database", level: "Expert", icon: "🍃", color: "#47A248" },
  { name: "PostgreSQL", category: "Database", level: "Advanced", icon: "🐘", color: "#336791" },
  { name: "MySQL", category: "Database", level: "Advanced", icon: "🗄️", color: "#4479A1" },
  { name: "Firebase", category: "Database", level: "Advanced", icon: "🔥", color: "#FFCA28" },
  // Cloud & DevOps
  { name: "Microsoft Azure", category: "DevOps", level: "Advanced", icon: "☁️", color: "#0078D4" },
  { name: "Google Cloud", category: "DevOps", level: "Intermediate", icon: "🌩️", color: "#4285F4" },
  { name: "GitHub Actions", category: "DevOps", level: "Advanced", icon: "⚙️", color: "#2088FF" },
  { name: "Vercel", category: "DevOps", level: "Expert", icon: "▲", color: "#000000" },

  // Design & Tools
  { name: "Figma", category: "Design", level: "Expert", icon: "🎨", color: "#F24E1E" },

  // Version Control & Testing
  { name: "Git", category: "Version Control & Testing", level: "Expert", icon: "🌿", color: "#F05032" },
  { name: "GitHub", category: "Version Control & Testing", level: "Expert", icon: "🐱", color: "#181717" },
  { name: "Playwright", category: "Version Control & Testing", level: "Advanced", icon: "🎭", color: "#2EAD33" },
  { name: "Jest", category: "Version Control & Testing", level: "Advanced", icon: "🧪", color: "#C21325" },
  
  // Development Tools & CMS
  { name: "Jira", category: "DevOps", level: "Advanced", icon: "📋", color: "#0052CC" },
  { name: "Kontent.ai", category: "DevOps", level: "Advanced", icon: "📝", color: "#00C4CC" },
  { name: "Postman", category: "DevOps", level: "Advanced", icon: "📮", color: "#FF6C37" },

  // AI & Data Ecosystem
  { name: "LangChain", category: "AI & Data", level: "Advanced", icon: "🔗", color: "#1C3C3C" },
  { name: "Langfuse", category: "AI & Data", level: "Advanced", icon: "📊", color: "#4F46E5" },
  { name: "Google Gemini", category: "AI & Data", level: "Advanced", icon: "✨", color: "#4285F4" },
  { name: "Mistral OCR", category: "AI & Data", level: "Intermediate", icon: "👁️", color: "#FF7000" },
  { name: "Tavily", category: "AI & Data", level: "Intermediate", icon: "🔍", color: "#6366F1" },
  { name: "Claude", category: "AI & Data", level: "Advanced", icon: "🤖", color: "#D4A574" },

  // Additional Languages & Backend
  { name: "Python", category: "Backend", level: "Advanced", icon: "🐍", color: "#3776AB" },
  { name: "FastAPI", category: "Backend", level: "Advanced", icon: "⚡", color: "#009688" },
  { name: "Supabase", category: "Backend", level: "Advanced", icon: "⚡", color: "#3ECF8E" },
  { name: "C", category: "Backend", level: "Intermediate", icon: "©️", color: "#A8B9CC" },
  { name: "SQL", category: "Database", level: "Advanced", icon: "🗃️", color: "#336791" },
  { name: "Bootstrap", category: "Frontend", level: "Advanced", icon: "🅱️", color: "#7952B3" },
]

// Professional Experience
export const experience: Experience[] = [
  {
    id: "exp0a",
    company: "Sutra AI",
    position: "AI Engineer",
    duration: "Feb 2026 - Present",
    startDate: "2026-02",
    location: "Bengaluru, Karnataka",
    type: "Full-time",
    description: "Building and optimizing AI pipelines with Python, Gemini, Langfuse, and LangChain. Focused on reducing latency and improving accuracy of LLM-powered verification systems.",
    achievements: [
      "Integrated pre-validation filters into the Python and Docker pipeline, achieving a reduction in latency while processing AI requests, leading to faster response times",
      "Accelerated processing speed by implementing document batching and relevance routing, ensuring the Gemini model only analyzed targeted context for verification checks"
    ],
    technologies: ["Python", "Gemini", "Langfuse", "LangChain", "Docker"],
    companyUrl: "https://sutra.ai"
  },
  {
    id: "exp0b",
    company: "Vaia x Hack2Skill Residency Program",
    position: "AI Resident",
    duration: "Nov 2025 - Jan 2026",
    startDate: "2025-11",
    endDate: "2026-01",
    location: "Bengaluru, Karnataka",
    type: "Contract",
    description: "Automated financial analysis by building an AI platform that aggregates multi-source market data and generates investment-grade reports using Gemini, Mistral OCR, and Tavily.",
    achievements: [
      "Automated slow, manual financial analysis by building an AI platform that aggregates multi-source market data and generates investment-grade reports",
      "Pioneered a Next.js application with FastAPI backend and Supabase database, incorporating Gemini and Mistral OCR for data tracking that improved data accuracy"
    ],
    technologies: ["Python", "Next.js", "Tailwind CSS", "Supabase", "Gemini", "Mistral OCR", "Tavily", "FastAPI"],
    companyUrl: "https://hack2skill.com"
  },
  {
    id: "exp1",
    company: "Elanco",
    position: "Software Engineer",
    duration: "Sep 2024 - Sep 2025",
    startDate: "2024-09",
    endDate: "2025-09",
    location: "Bengaluru, Karnataka",
    type: "Full-time",
    description: "Developed TypeScript and Next.js applications with Azure, Tailwind CSS, Kontent.ai, implementing performance optimizations, and building scalable frontend components with comprehensive test coverage.",
    achievements: [
      "Developed SKU TypeScript Frontend components by integrating Pear Commerce and Bazaarvoice reviews API, enabling listing reviews on Elanco products",
      "Refactored an internal Lister service in Next.js into modular components (API, models, clients, server) with comprehensive Jest test coverage, reducing technical debt and improving maintainability",
      "Optimized user experience by implementing pagination for Resource Card Listers, improving page load speed and enabling scalable navigation of large datasets",
      "Streamlined debugging and maintenance by introducing Azure AppInsights logging and automating CMS content type deployments via CLI"
    ],
    technologies: ["TypeScript", "Next.js", "Tailwind CSS", "Kontent.ai", "Playwright", "Jest", "Azure"],
    companyUrl: "https://elanco.com"
  },
  {
    id: "exp2",
    company: "Timechain Labs",
    position: "Software Intern",
    duration: "Jul 2023 - Nov 2023",
    startDate: "2023-07",
    endDate: "2023-11",
    location: "Hyderabad, Telangana",
    type: "Internship",
    description: "Designed website interfaces in Figma and executed responsive React components, translating visual designs into functional code while contributing to blockchain protocol research and project development.",
    achievements: [
      "Designed website interfaces in Figma and executed responsive React components, translating visual designs into functional code",
      "Contributed to blockchain protocol research and project development",
      "Crafted custom React scripts to consolidate HTML/CSS associated with website design"
    ],
    technologies: ["React", "Figma"],
    companyUrl: "https://timechainlabs.io"
  },
  {
    id: "exp3",
    company: "EJY Health",
    position: "Research Intern",
    duration: "Nov 2022 - Jul 2023",
    startDate: "2022-11",
    endDate: "2023-07",
    location: "Remote",
    type: "Internship",
    description: "Co-authored white paper on blockchain-based anonymous chat solutions and formed medium-fidelity prototype in Figma, demonstrating end-to-end research and design capabilities for innovative healthcare applications.",
    achievements: [
      "Co-authored white paper on blockchain-based anonymous chat solutions",
      "Formed medium-fidelity prototype in Figma demonstrating end-to-end research and design capabilities",
      "Showcased seamless integration points and essential functionalities for innovative healthcare applications"
    ],
    technologies: ["Blockchain", "Web3", "Figma"],
    companyUrl: "https://credential.certifyme.online/verify/89a8074c3004"
  },
  {
    id: "exp4",
    company: "ApplibCommunity by Harmony OS",
    position: "App Development Intern",
    duration: "Sep 2021 - Jun 2022",
    startDate: "2021-09",
    endDate: "2022-06",
    location: "Bengaluru, Karnataka (Remote)",
    type: "Internship",
    description: "Built custom Typeface Library with optimized font rendering and deployed smartwatch interface with real-time weather data integration using OpenWeatherAPI.",
    achievements: [
      "Built custom Typeface Library with optimized font rendering, reducing app load time and improving text readability scores",
      "Deployed smartwatch interface with real-time weather data integration using OpenWeatherAPI"
    ],
    technologies: ["JavaScript", "Java", "Android Studio", "DevEcoStudio"],
    companyUrl: "https://github.com/applibgroup"
  }
]

// Featured Projects - Real Projects
export const projects: Project[] = [
  {
    id: "proj1",
    title: "NewsApp",
    description: "Delivered real-time news application integrating NewsAPI to fetch and display categorized news (Tech, Sports, Business) with infinite scrolling and responsive UI.",
    longDescription: "NewsApp is a comprehensive news platform that provides real-time news updates across various categories. Built with React and Bootstrap, it integrates with NewsAPI to fetch the latest articles and implements infinite scrolling for smooth user experience.",
    image: "/projects/newsapp.jpg",
    images: ["/projects/newsapp.jpg"],
    technologies: ["JavaScript", "React", "Bootstrap", "NewsAPI"],
    features: [
      "Real-time news fetching from NewsAPI",
      "Categorized news sections (Tech, Sports, Business)", 
      "Infinite scrolling implementation",
      "Responsive design with Bootstrap",
      "News article search functionality",
      "Mobile-optimized interface"
    ],
    challenges: "Implementing efficient API calls and infinite scrolling without performance issues.",
    solution: "Used React hooks and optimized API calls with proper error handling and loading states.",
    impact: "Comprehensive news platform with smooth user experience",
    github: "https://github.com/YashDaga17/newsapp",
    live: "https://yashdaga17.github.io/newsapp/",
    status: "Completed",
    category: "Web App",
    highlighted: true
  },
  {
    id: "proj2",
    title: "Text-Util-React",
    description: "Text utility web application using React. Provides various utilities for modifying, analyzing, and formatting text data with ease.",
    longDescription: "Text-Util is a simple yet powerful web application built with React that offers comprehensive text manipulation tools. It includes features for text transformation, analysis, and formatting to help users work with text data efficiently.",
    image: "/projects/textutil.jpg", 
    images: ["/projects/textutil.jpg"],
    technologies: ["JavaScript", "React", "Bootstrap"],
    features: [
      "Text case conversion (uppercase, lowercase, title case)",
      "Text analysis (word count, character count)",
      "Text formatting and cleanup tools",
      "Copy to clipboard functionality",
      "Real-time text preview",
      "Responsive Bootstrap design"
    ],
    challenges: "Creating efficient text manipulation algorithms and maintaining real-time updates.",
    solution: "Implemented React state management for real-time updates and optimized text processing functions.",
    impact: "Useful text utility tool for content creators and developers",
    github: "https://github.com/YashDaga17/text-util-react",
    live: "https://yashdaga17.github.io/Text-Util-React/",
    status: "Completed", 
    category: "Developer Tool",
    highlighted: true
  },
  {
    id: "proj3",
    title: "CareerBoost",
    description: "Next-generation AI career platform leveraging Next.js and Google Gemini API, delivering automated resume analysis, ATS optimization scoring, and personalized interview coaching.",
    longDescription: "CareerBoost is a comprehensive AI-powered career advancement platform built with Next.js and Google Gemini API. It provides students and professionals with automated resume analysis, ATS optimization scoring, and personalized interview coaching to enhance their career prospects.",
    image: "/projects/careerboost.jpg",
    images: ["/projects/careerboost.jpg"],
    technologies: ["TypeScript", "Next.js", "Shadcn", "Gemini API", "Adsense", "Vercel"],
    features: [
      "Automated resume analysis using Google Gemini API",
      "ATS optimization scoring and recommendations",
      "Personalized interview coaching and preparation",
      "Real-time feedback on resume improvements",
      "Career advancement tracking and insights",
      "Modern UI with Shadcn components",
      "Deployed on Vercel for optimal performance"
    ],
    challenges: "Integrating AI-powered analysis with accurate ATS scoring while maintaining fast response times.",
    solution: "Leveraged Google Gemini API for intelligent analysis and optimized API calls for performance.",
    impact: "Helping students and professionals optimize their resumes and prepare for interviews effectively",
    github: "https://github.com/YashDaga17/careerboost",
    live: "https://careerboost.vercel.app",
    status: "Completed",
    category: "AI Platform",
    highlighted: true
  },
  {
    id: "proj5",
    title: "RASEED",
    description: "AI-powered receipt management platform using Next.js and Google Gemini 2.0, achieving 90%+ accuracy in processing receipts through photos, videos, and live camera for Google Wallet integration.",
    longDescription: "RASEED is an intelligent receipt management platform built during the Google Agentic AI Day Hackathon. It uses Google Gemini 2.0 for multi-modal receipt processing (photos, videos, live camera), achieving 90%+ accuracy. Features include multilingual support (12+ languages), automated spending analytics, and Google Wallet integration, targeting 200M+ users.",
    image: "/projects/raseed.jpg",
    images: ["/projects/raseed.jpg"],
    technologies: ["TypeScript", "Next.js", "Gemini API", "Firebase"],
    features: [
      "Multi-modal receipt processing (photos, videos, live camera)",
      "90%+ accuracy with Google Gemini 2.0",
      "Google Wallet integration",
      "Multilingual support for 12+ languages",
      "Automated spending analytics and budget tracking",
      "Personalized financial insights for 200M+ Google Wallet users"
    ],
    challenges: "Processing diverse receipt formats across multiple input modes with high accuracy using AI.",
    solution: "Leveraged Google Gemini 2.0 multi-modal capabilities for intelligent receipt parsing and data extraction.",
    impact: "Google Hackathon Second Runner Up — targeting 200M+ Google Wallet users",
    github: "https://github.com/YashDaga17/raseed-ai",
    status: "Completed",
    category: "AI Platform",
    highlighted: true
  },
  {
    id: "proj4",
    title: "BigTreeRecruitment",
    description: "Redesigned company landing page from scratch using Figma and converted to responsive React UI using Locofy plugin.",
    longDescription: "Complete redesign of BigTree Recruitment's landing page with modern UI/UX principles. The project involved creating designs in Figma and converting them to a fully responsive React application using Locofy for seamless design-to-code workflow.",
    image: "/projects/bigtree.jpg",
    images: ["/projects/bigtree.jpg"],
    technologies: ["React.js", "Figma", "Locofy"],
    features: [
      "Modern, responsive landing page design",
      "Interactive components and smooth navigation",
      "Multiple sections (Technology, Construction, Finance)",
      "Figma to React conversion using Locofy",
      "Cross-browser compatibility", 
      "Mobile-first responsive design"
    ],
    challenges: "Converting complex Figma designs to pixel-perfect React components while maintaining responsiveness.",
    solution: "Used Locofy plugin for efficient design-to-code conversion and custom CSS for fine-tuning.",
    impact: "Improved time-on-site by 40% with enhanced user experience",
    github: "https://github.com/YashDaga17/bigtree-recruitment",
    live: "https://bigtreegroup.ca/",
    status: "Completed",
    category: "Client Build",
    highlighted: true
  }
]

// Education
export const education: Education[] = [
  {
    id: "edu1",
    institution: "Vellore Institute of Technology",
    degree: "Bachelor of Technology",
    field: "Computer Science",
    duration: "Aug 2020 - May 2024",
    startDate: "2020-08",
    endDate: "2024-05",
    location: "Amaravati, Andhra Pradesh",
    gpa: "8.63/10",
    honors: [],
    coursework: [
      "Data Structures & Algorithms",
      "Database Management Systems", 
      "Computer Networks",
      "Software Engineering",
      "Machine Learning",
      "Web Technologies",
      "Mobile Application Development",
      "Cloud Computing",
      "Operating Systems",
      "Computer Graphics"
    ],
    activities: [
      "CodeChef VIT-AP Designer",
      "HarmonyOS-VIT-AP Club Member",
      "Technical Event Participant"
    ]
  },
  {
    id: "edu2", 
    institution: "The Amaatra Academy",
    degree: "CBSE",
    field: "Science",
    duration: "Apr 2018 - Jun 2020",
    startDate: "2018-04",
    endDate: "2020-06", 
    location: "Bengaluru, Karnataka",
    gpa: "83%",
    honors: [],
    coursework: [
      "Physics",
      "Chemistry", 
      "Mathematics",
      "Computer Science",
      "English"
    ],
    activities: [
      "Computer Science Student"
    ]
  }
]

// Hackathons & Competitions - Real achievements
export const hackathons: Hackathon[] = [
  {
    id: "hack0",
    name: "Google Agentic AI Day Hackathon by Hack2Skill",
    organizer: "Hack2Skill",
    date: "2025-07",
    duration: "2 Days",
    location: "Online",
    type: "Online",
    position: "Second Runner Up",
    award: "3rd Prize",
    project: {
      title: "RASEED",
      description: "Architected AI-powered receipt management platform using Next.js and Google Gemini 2.0, achieving 90%+ accuracy in processing receipts through photos, videos, and live camera for Google Wallet integration.",
      technologies: ["TypeScript", "Next.js", "Gemini API", "Firebase"],
      github: "https://github.com/YashDaga17/raseed-ai"
    },
    teamSize: 3,
    highlights: [
      "Architected RASEED, an AI-powered receipt management platform using Next.js and Google Gemini 2.0, achieving 90%+ accuracy in processing receipts through photos, videos, and live camera for Google Wallet integration",
      "Invented intelligent financial assistant with multilingual support (12+ languages) and automated spending analytics, targeting 200M+ Google Wallet users with personalized financial insights and budget tracking"
    ]
  },
  {
    id: "hack1",
    name: "Protostars Cohort by Hashed Emergent",
    organizer: "Hashed Emergent",
    date: "2024-09",
    duration: "8 Week Hybrid Program",
    location: "Hybrid",
    type: "Hybrid",
    position: "Second Prize Winner",
    award: "2nd Prize",
    project: {
      title: "Sponsorship",
      description: "Crafted React-based in-game advertising platform that enables brands to create interactive quests within Minecraft servers, targeting 100+ million monthly players through seamless XGaming plugin integration.",
      technologies: ["React", "JavaScript", "Bootstrap"],
      github: "https://github.com/YashDaga17/Sponsorship",
      demo: "https://yashdaga17.github.io/Sponsorship/"
    },
    teamSize: 4,
    highlights: [
      "Crafted sponsorship, a React-based in-game advertising platform that enables brands to create interactive quests within Minecraft servers, targeting 100+ million monthly players through seamless XGaming plugin integration",
      "Constructed comprehensive quest management system with reward distribution using JavaScript and Bootstrap, allowing server admins to monetize gameplay while players earn NFTs and in-game assets through branded sponsor interactions"
    ]
  },
  {
    id: "hack2", 
    name: "Make4thon by Major League Hacking (MLH)",
    organizer: "Major League Hacking (MLH)",
    date: "2022-05",
    duration: "48 hours",
    location: "Online",
    type: "Online",
    position: "First Prize Winner",
    award: "1st Prize",
    project: {
      title: "Pride World",
      description: "Conceptualized 'Pride World' that features expert guidance and mini sessions for the LGBTQ+ community.",
      technologies: ["React", "JavaScript"],
      github: "https://github.com/YashDaga17/Pride-World"
    },
    teamSize: 3,
    highlights: [
      "Conceptualized 'Pride World' that features expert guidance and mini sessions for the LGBTQ+ community"
    ]
  },
  {
    id: "hack3",
    name: "HacktheLeague (HTL) by The@Company", 
    organizer: "The@Company",
    date: "2022-02",
    duration: "Online Hackathon",
    location: "Online",
    type: "Online",
    position: "Winner",
    award: "1st Prize",
    project: {
      title: "Consult",
      description: "Novel idea around anonymous therapy scheduling platform.",
      technologies: ["React", "Node.js", "MongoDB", "Healthcare APIs"],
      github: "https://github.com/YashDaga17/consult-therapy"
    },
    teamSize: 4,
    highlights: [
      "Won 1st place among 30+ teams",
      "Built innovative anonymous therapy scheduling platform",
      "Addressed mental health accessibility challenges",
      "Pitched novel solution for therapy appointment management"
    ]
  },
  {
    id: "hack4",
    name: "InnoApp Contest by HarmonyOS-VIT-AP Club",
    organizer: "HarmonyOS-VIT-AP Club",
    date: "2021-11",
    duration: "App Design Contest",
    location: "Online", 
    type: "Online",
    position: "Second Prize Winner",
    award: "2nd Prize",
    project: {
      title: "Med-Gen",
      description: "Developed Med-Gen, a health-focused organ donation app on HarmonyOS platform.",
      technologies: ["Java", "DevEcoStudio"],
      github: "https://github.com/YashDaga17/Med_Gen"
    },
    teamSize: 2,
    highlights: [
      "Developed Med-Gen, a health-focused organ donation app on HarmonyOS platform"
    ]
  }
]

// Testimonials
export const testimonials: Testimonial[] = []

// Certifications & Credentials - Real certificates
export const certificates: Certificate[] = [
  {
    id: "cert1",
    name: "Microsoft Power BI Desktop for Business Intelligence",
    issuer: "Microsoft",
    date: "2025-08",
    skills: ["Power BI", "Data Visualization", "Business Analytics", "Dashboard Design"]
  },
  {
    id: "cert2",
    name: "100xdevs 0-1 Full-stack Web Development Course",
    issuer: "100xdevs",
    date: "2025-04",
    skills: ["Full-stack Development", "React", "Node.js", "Web Development", "JavaScript"]
  },
  {
    id: "cert3",
    name: "Microsoft Certified: Azure Fundamentals",
    issuer: "Microsoft",
    date: "2023-05",
    skills: ["Azure", "Cloud Computing", "Cloud Services", "Microsoft Azure"]
  },
  {
    id: "cert4",
    name: "Microsoft Certified: Power Platform Fundamentals",
    issuer: "Microsoft",
    date: "2023-05",
    skills: ["Power Platform", "Power Apps", "Power Automate", "Power BI", "Microsoft 365"]
  }
]

// Volunteering & Community Service - Real experience
export const volunteering: Volunteering[] = [
  {
    id: "vol1",
    organization: "Tech & Community Involvement",
    role: "Community Moderator, Ambassador, and Designer",
    duration: "Nov 2021 - Apr 2024",
    startDate: "2021-11",
    endDate: "2024-04",
    location: "Remote",
    description: "Moderated technical communities, led growth campaigns, and contributed as designer for various tech communities and organizations.",
    achievements: [
      "Moderated technical communities (Scaler, Hack2Skill) by managing Discord servers",
      "Resolved user queries and shared curated content (polls, Q&As, UI/UX resources)",
      "Led community growth campaigns (Trikon, Zuno), organizing events and giveaways",
      "Drove 300+ user acquisition and boosted engagement across platforms",
      "Contributed as designer for CodeChef VIT-AP, creating event posters and assets",
      "Used Canva and PowerPoint to increase event visibility and participation"
    ],
    skills: ["Community Management", "Discord Moderation", "Event Organization", "Design", "User Engagement"],
    type: "Technical"
  }
]

// Publications & Research - Real publication
export const publications: Publication[] = [
  {
    id: "pub1",
    title: "An Intelligent Raspberry-Pi-Based Parking Slot Identification System",
    type: "Journal Paper",
    authors: ["Yash Daga", "Co-authors"],
    venue: "Q3 Journal, Indexing: Scopus",
    date: "2023-11",
    abstract: "This paper presents an intelligent parking system using Raspberry Pi for automated parking slot identification and management, providing real-time parking availability information.",
    keywords: ["IoT", "Raspberry Pi", "Smart Parking", "Computer Vision", "Urban Technology"],
    citations: 0
  }
]

// Notable Achievements
export const achievements: Achievement[] = [
  {
    id: "ach1",
    title: "Second Runner Up — Google Agentic AI Day Hackathon",
    category: "Competition",
    date: "2025-07",
    organization: "Google x Hack2Skill",
    description: "Architected RASEED, an AI-powered receipt management platform using Next.js and Google Gemini 2.0, achieving 90%+ accuracy in processing receipts for Google Wallet integration.",
    significance: "Competed and placed 3rd in a major Google-sponsored hackathon focused on agentic AI."
  },
  {
    id: "ach2",
    title: "Second Prize Winner — Protostars Cohort by Hashed Emergent",
    category: "Competition",
    date: "2024-09",
    organization: "Hashed Emergent",
    description: "Built Sponsorship, a React-based in-game advertising platform for Minecraft servers during an 8-week hybrid program.",
    significance: "Won 2nd place in an 8-week hybrid incubation program focused on Web3 gaming."
  },
  {
    id: "ach3",
    title: "First Prize Winner — Make4thon by MLH",
    category: "Competition",
    date: "2022-05",
    organization: "Major League Hacking (MLH)",
    description: "Conceptualized 'Pride World' featuring expert guidance and mini sessions for the LGBTQ+ community.",
    significance: "Won 1st place at a Major League Hacking event."
  },
  {
    id: "ach4",
    title: "Second Prize Winner — InnoApp Contest by HarmonyOS-VIT-AP Club",
    category: "Competition",
    date: "2021-11",
    organization: "HarmonyOS-VIT-AP Club",
    description: "Developed Med-Gen, a health-focused organ donation app on HarmonyOS.",
    significance: "Won 2nd place in an app design contest."
  },
  {
    id: "ach5",
    title: "B.Tech in Computer Science — CGPA 8.63",
    category: "Academic",
    date: "2024-05",
    organization: "Vellore Institute of Technology, Amaravati",
    description: "Graduated with a strong CGPA of 8.63/10 in Computer Science from VIT.",
    significance: "Strong academic foundation in CS with coursework spanning DSA, ML, Cloud Computing, and Web Technologies."
  },
  {
    id: "ach6",
    title: "Published Research — Intelligent Parking Slot Identification",
    category: "Technical",
    date: "2023-11",
    organization: "Scopus-Indexed Q3 Journal",
    description: "Co-authored a Scopus-indexed journal paper on an intelligent Raspberry Pi-based parking slot identification system.",
    significance: "Published research indexed in Scopus, demonstrating ability to contribute to academic literature."
  }
]

// Services
export const services: Service[] = [
  {
    id: "service1",
    title: "Full-Stack Web Development",
    description: "End-to-end web application development using modern technologies like React, Next.js, and Node.js.",
    icon: "🌐",
    features: [
      "Custom web application development",
      "Responsive design implementation",
      "API integration and development",
      "Database design and optimization",
      "Performance optimization",
      "Deployment and maintenance"
    ],
    technologies: ["React", "Next.js", "Node.js", "TypeScript", "MongoDB", "PostgreSQL"]
  },
  {
    id: "service2",
    title: "Mobile App Development",
    description: "Cross-platform mobile application development with React Native and Flutter.",
    icon: "📱",
    features: [
      "iOS and Android app development",
      "Cross-platform solutions",
      "Native performance optimization",
      "App store deployment",
      "Push notifications",
      "Offline functionality"
    ],
    technologies: ["React Native", "Flutter", "Expo", "Firebase", "App Store", "Play Store"]
  },
  {
    id: "service3",
    title: "Cloud Solutions & DevOps",
    description: "Cloud infrastructure setup, deployment automation, and DevOps implementation.",
    icon: "☁️",
    features: [
      "AWS/GCP cloud setup",
      "CI/CD pipeline implementation",
      "Docker containerization",
      "Infrastructure as Code",
      "Monitoring and logging",
      "Security best practices"
    ],
    technologies: ["AWS", "Docker", "GitHub Actions", "Terraform", "Kubernetes", "Monitoring Tools"]
  }
]
