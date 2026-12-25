// Central configuration — edit all personal content here.

export const profile = {
  name: 'Molugu Venkata Viswas',
  logo: 'MOLUGU VENKATA VISWAS',
  heroName: ['VENKATA', 'VISWAS.'],
  title: 'Generative AI Engineer | AI Filmmaking | Creative Automation',
  intro: 'Building intelligent creative workflows at the intersection of Generative AI, technology, and visual storytelling.',
  support: 'I work with Generative AI, AI-powered filmmaking, automation, and multimedia production to transform creative ideas into compelling digital experiences.',
  status: 'Open to interesting conversations',
  // Replace with a real portrait, e.g. import portrait from '../assets/portrait.jpg'
  portrait: null,
};

export const links = {
  email: 'venkataviswasmolugu@gmail.com',
  phone: '+91 8247368859',
  phoneHref: '+918247368859',
  github: 'https://github.com/viswas04',
  // TODO: replace with your real LinkedIn profile URL. If left empty, the button is
  // hidden-safe: it falls back to a LinkedIn people search for the name.
  linkedin: '',
};
export const linkedinUrl =
  links.linkedin ||
  'https://www.linkedin.com/search/results/people/?keywords=Molugu%20Venkata%20Viswas';

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export const about = {
  heading: 'A little about me.',
  paragraphs: [
    "I'm a Generative AI Engineer with hands-on experience in AI-powered filmmaking, creative production workflows, and automation.",
    'My work combines technical knowledge of Python, computer vision, and AI technologies with creative capabilities in cinematic visuals, image generation, video generation, and visual storytelling.',
    'I enjoy exploring emerging AI technologies and building practical workflows that improve creative production.',
  ],
  highlights: ['Generative AI', 'AI Filmmaking', 'Creative Automation', 'Python & Computer Vision'],
};

export const servicesSection = {
  eyebrow: 'WHAT I DO',
  heading: 'My Services',
  subtitle: 'Combining Generative AI, technology, and creativity to bring ideas to life.',
  items: [
    {
      title: 'AI Filmmaking',
      description:
        'Creating cinematic visual stories using Generative AI tools, from ideation and visual generation to video production.',
      icon: 'Clapperboard',
    },
    {
      title: 'AI Video Production',
      description:
        'Generating cinematic video sequences using modern AI video generation technologies.',
      icon: 'Film',
    },
    {
      title: 'Storyboarding & Visual Development',
      description:
        'Developing storyboards, shot compositions, and visual concepts for creative projects.',
      icon: 'PanelsTopLeft',
    },
    {
      title: 'AI Image Generation',
      description:
        'Creating detailed cinematic visuals, characters, environments, and creative assets using Generative AI.',
      icon: 'Image',
    },
    {
      title: 'Video Editing & Post-Production',
      description:
        'Enhancing video content through editing, sequencing, visual effects, and post-production workflows.',
      icon: 'Video',
    },
    {
      title: 'AI Workflow Automation',
      description:
        'Building AI-powered workflows to streamline repetitive creative and production tasks.',
      icon: 'Workflow',
    },
    {
      title: 'AI Content Creation',
      description:
        'Developing engaging visual and multimedia content using Generative AI technologies.',
      icon: 'PenTool',
    },
  ],
};

export const experience = [
  {
    company: 'HOME THEATRE AI STUDIOS',
    role: 'Gen AI Engineer',
    duration: 'April 2026 – Present',
    points: [
      'Create AI-generated visuals, cinematic sequences, and scene compositions for film production.',
      'Develop AI-powered filmmaking workflows using image generation, video generation, and AI-driven storytelling techniques.',
      'Use Generative AI tools and prompt engineering to achieve desired visual styles.',
      'Optimize AI-driven production workflows through automation.',
      'Contribute to creative production processes using AI tools and visual storytelling.',
    ],
  },
  {
    company: 'PEOPLE MEDIA FACTORY',
    role: 'AI Developer',
    duration: 'October 2025 – March 2026',
    points: [
      'Developed Python-based AI prototypes and automation solutions for filmmaking workflows.',
      'Built automation pipelines integrating AI/ML capabilities.',
      'Applied Python and computer vision techniques to develop AI-powered creative tools.',
      'Improved accuracy, reliability, and performance of AI-based production solutions.',
    ],
  },
];

// image: set to an imported asset path to replace the placeholder.
// showreelUrl / projectUrl: set real URLs when available; otherwise buttons show a "coming soon" state.
export const projects = [
  {
    title: 'AN EPIC FROM MAHABHARATHA',
    category: 'AI-Powered Cinematic Video Production',
    description:
      'A cinematic visual adaptation of the Mahabharatha using Generative AI technologies, transforming epic storytelling into engaging AI-generated images and video sequences.',
    featured: true,
    contribution: [
      'Member of a five-person creative production team.',
      'AI-based image generation.',
      'Cinematic video creation.',
      'Prompt engineering.',
      'Visual storytelling and production workflows.',
    ],
    tools: ['Seedream', 'GPT Image', 'ChatGPT', 'Flow', 'Seedance', 'Kling AI', 'MiniMax', 'Google Veo'],
    image: null,
    showreelUrl: '',
    projectUrl: '',
  },
  {
    title: 'AI CREATIVE WORKFLOWS',
    category: 'Generative AI & Automation',
    description:
      'Exploring AI-powered workflows for creative production, image generation, video generation, and production automation.',
    placeholder: true,
    image: null,
  },
  {
    title: 'AI & COMPUTER VISION EXPERIMENTS',
    category: 'AI Development',
    description: 'Python-based experimentation with computer vision, AI prototypes, and creative automation.',
    placeholder: true,
    image: null,
  },
];

export const skills = [
  {
    group: 'GENERATIVE AI',
    items: [
      'ChatGPT',
      'Gemini AI',
      'OpenArt',
      'Midjourney',
      'Adobe Firefly',
      'Nano Banana',
      'FLUX',
      'Seedream',
      'GPT Image',
    ],
  },
  {
    group: 'AI VIDEO GENERATION',
    items: [
      'Google Veo',
      'Runway ML',
      'Kling AI',
      'Seedance',
      'Higgsfield',
      'MiniMax',
      'Flow',
    ],
  },
  {
    group: 'PROGRAMMING & AI',
    items: [
      'Python',
      'OpenCV',
      'TensorFlow',
      'Prompt Engineering',
      'LLM Integration',
      'Workflow Automation',
    ],
  },
  {
    group: 'VIDEO PRODUCTION',
    items: [
      'Adobe Premiere Pro',
      'Adobe After Effects',
      'DaVinci Resolve',
      'Cinematic Scene Composition',
      'Storyboarding',
      'Visual Storytelling',
      'Post-Production Workflows',
    ],
  },
  {
    group: 'DEVELOPMENT TOOLS',
    items: ['Git', 'GitHub', 'Docker'],
  },
  {
    group: 'AI WORKFLOWS & ENHANCEMENT',
    items: ['ComfyUI', 'Magnific AI', 'Whisk', 'Grok'],
  },
];

export const education = [
  { degree: 'B.Tech — Computer Science and Data Science', school: 'Kakinada Institute of Engineering and Technology', years: '2021–2025', score: 'CGPA: 7.23/10' },
  { degree: 'Intermediate — MPC', school: 'Narayana Junior College', years: '2019–2021', score: 'CGPA: 9.6/10' },
  { degree: 'Schooling', school: 'Bhashyam Public School', years: '2018–2019', score: 'CGPA: 9.8/10' },
];

export const contact = {
  heading: 'Have an interesting project in mind?',
  description: "I'm always interested in exploring innovative ideas at the intersection of AI, technology, and creative production.",
};
