/**
 * Portfolio content for Vishnu AP. Edit these records to update the site.
 * Details are based on the supplied resume and project descriptions.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Vishnu AP',
  displayName: 'Vishnu AP',
  firstName: 'VISHNU',
  seriesTag: 'THE SERIES',
  originalLabel: 'A VISHNU ORIGINAL',
  role: 'Prompt Engineer & AI Agent Developer',
  tagline: ['Prompt Engineer', 'LLM & AI Agents', 'AI & Data Science'],
  intro:
    'Third-year B.Tech Artificial Intelligence and Data Science student at Karpagam Academy of Higher Education, building multi-agent AI systems, LLM-powered products, and practical data applications.',
  location: 'Coimbatore, India',
  email: 'vishnu.jodugasa@gmail.com',
  phone: '+91 63811 31740',
  links: {
    github: 'https://github.com/VishnuA-ai',
    linkedin: undefined as string | undefined,
  },
  resumePdf: '/assets/Vishnu_AP_Resume.pdf',
  resumeFilename: 'Vishnu_AP_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Vishnu AP',
  },
  interests: ['Multi-Agent AI', 'LLM Systems', 'Computer Vision'],
};

export const education = [
  {
    school: 'Karpagam Academy of Higher Education',
    place: 'Coimbatore',
    degree: 'B.Tech in Artificial Intelligence and Data Science',
    degreeShort: 'B.Tech · AI & DS',
    period: '2024 – 2028',
    stage: '3rd Year',
    score: 'GPA 6.7',
  },
  {
    school: 'Higher Secondary Certificate',
    place: '',
    degree: 'HSC',
    degreeShort: 'HSC',
    period: '',
    stage: '',
    score: '71.17%',
  },
];

export const experience = [
  {
    company: 'Techvyn Builders',
    role: 'Trainee AI Engineer',
    place: 'Remote',
    period: 'Jun 2026 – Jul 2026',
    points: [
      'Built and deployed AI agents to automate workflows and extend product capabilities.',
      'Diagnosed and resolved reliability and performance issues across deployed AI systems.',
      'Worked with startup partners on AI product development and delivery planning.',
    ],
  },
  {
    company: 'Gateway Solutions',
    role: 'Data Analyst Intern',
    place: 'Remote',
    period: 'Jan 2026 – Feb 2026',
    points: [
      'Analyzed business data to identify trends, patterns, and key performance indicators.',
      'Built Power BI dashboards and used SQL for data extraction and transformation.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  url?: string;
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const projects: Project[] = [
  {
    id: 'contextflow',
    title: 'ContextFlow',
    year: 'Aug 2026',
    genre: 'Multi-Agent AI · Consensus · Research',
    logline: 'A consensus layer that detects when AI agents disagree and brings conflicting decisions forward for review.',
    stack: ['AWS Strands Agents SDK', 'FastAPI', 'React', 'TypeScript', 'AWS Bedrock', 'SHA-256'],
    build: [
      'Built a three-agent research workflow with Scout, Critic, and Synthesis agents, coordinated through semantic state vectors and a consensus protocol.',
      'Connected the workflow to a FastAPI backend and React dashboard with live divergence indicators and an audit journal. Project materials report detection under 50 ms in demo runs.',
    ],
    features: [
      'Detects divergent agent conclusions and flags unresolved conflicts for human review',
      'SHA-256 semantic state vectors and an auditable decision journal',
      'AWS Bedrock integration with a simulation fallback',
      'Research workflow and live consensus dashboard',
    ],
    metrics: [
      { value: '3', label: 'research agents' },
      { value: '<50 ms', label: 'reported demo detection time' },
      { value: '100%', label: 'prevention reported in project demo' },
    ],
    url: 'https://context-flow-agent-p94x.vercel.app/',
    github: 'https://github.com/VishnuA-ai/ContextFlow-agent',
    palette: crimson,
    motif: 'flow',
  },
  {
    id: 'reliefrelay',
    title: 'ReliefRelay',
    year: '2026',
    genre: 'Civic Tech · Community Coordination',
    logline: 'A community-powered way to organize volunteer offers so coordinators can review and coordinate support.',
    stack: ['React', 'Firebase AI Logic', 'AI-assisted workflows'],
    build: [
      'Designed an offer flow where people describe resources, skills, availability, and limitations in their own words.',
      'Uses AI to structure an offer for review; coordinators verify details before acting. The system does not approve volunteers or dispatch assistance automatically.',
    ],
    features: [
      'Organizes offers such as transport, food, water, supplies, and skills',
      'Captures availability and limitations alongside each offer',
      'Three-step flow: share, organize, and human review',
      'Clear boundary between AI assistance and coordinator decisions',
    ],
    metrics: [
      { value: '3 steps', label: 'from offer to review' },
      { value: 'AI-assisted', label: 'offer organization' },
      { value: 'Human', label: 'review before action' },
    ],
    url: 'https://reliefrelay-6sgl.vercel.app/',
    palette: jade,
    motif: 'tenants',
  },
  {
    id: 'fabmind-x',
    title: 'FABMIND X',
    year: '2026',
    genre: 'Semiconductor AI · Data · Digital Twin',
    logline: 'A local-first manufacturing intelligence platform for wafer analysis, sensor anomalies, experiments, and engineering investigations.',
    stack: ['Next.js 15', 'React 19', 'FastAPI', 'Python', 'scikit-learn', 'Docker'],
    build: [
      'Created a modular platform for wafer image preprocessing, sensor CSV analysis, machine-learning experiments, investigations, and technical reporting.',
      'Designed the app to distinguish real dataset analysis from synthetic digital-twin demos; anomaly scores are investigative signals, not failure probabilities.',
    ],
    features: [
      'Wafer image validation and preprocessing',
      'Sensor anomaly analysis with Isolation Forest',
      'Reproducible Random Forest experiments',
      'Synthetic digital-twin simulation and local fallback assistant',
    ],
    metrics: [
      { value: 'Local-first', label: 'works without a cloud subscription' },
      { value: '5', label: 'engineering workspaces' },
      { value: 'Synthetic', label: 'digital-twin values clearly labelled' },
    ],
    url: 'https://fabmind-6pqo.vercel.app/dashboard',
    palette: ocean,
    motif: 'shield',
  },
  {
    id: 'sentinelai',
    title: 'SentinelAI',
    year: 'Ongoing',
    genre: 'Computer Vision · Industrial Safety',
    logline: 'An industrial safety platform in development for identifying hazards and surfacing operational insights.',
    stack: ['Python', 'OpenCV', 'YOLOv8', 'Ollama'],
    build: [
      'Developing real-time object detection, person tracking, and pose estimation for proactive hazard monitoring.',
      'Exploring near-miss prediction, dynamic risk scoring, and an LLM copilot for querying safety events.',
    ],
    features: [
      'Real-time object detection and person tracking',
      'Pose estimation for safety monitoring',
      'Near-miss prediction and risk scoring in development',
      'Ollama-powered copilot for safety-event queries',
    ],
    metrics: [
      { value: 'In progress', label: 'active development' },
      { value: 'Vision + LLM', label: 'safety workflow' },
    ],
    palette: amber,
    motif: 'shield',
  },
  {
    id: 'dubai-real-estate',
    title: 'Dubai Real Estate Assistant',
    year: 'Ongoing',
    genre: 'LLM Agents · Prompt Engineering',
    logline: 'A conversational real-estate assistant organized as four specialized agents with deliberate handoffs.',
    stack: ['Python', 'LLM Agents', 'Prompt Engineering'],
    build: [
      'Designed a four-agent workflow for end-to-end real-estate assistance, with each agent assigned a distinct prompt role and specialization.',
      'Focused on reliable handoffs and consistent behavior across longer conversations.',
    ],
    features: [
      'Four specialized agent roles',
      'Role-specific prompt design',
      'Handoff flow between agents',
      'Long-conversation consistency focus',
    ],
    metrics: [
      { value: '4', label: 'specialized agents' },
      { value: 'Ongoing', label: 'workflow development' },
    ],
    palette: violet,
    motif: 'tenants',
  },
  {
    id: 'placemate-ai',
    title: 'PlaceMate AI',
    year: 'Jun 2026',
    genre: 'AI · Career Preparation · Web App',
    logline: 'An AI-powered placement preparation platform covering practice, interview simulation, and career planning.',
    stack: ['Python', 'LLM Integration', 'Machine Learning', 'Web Application'],
    build: [
      'Built a full-stack platform integrating AI support across the student placement preparation journey.',
      'Added voice-based HR interview simulation, more than 1,000 domain-specific interview questions, and personalized career roadmaps.',
    ],
    features: [
      'AI voice HR interview simulation',
      '1,000+ domain-specific interview questions',
      'Machine-learning-powered career roadmaps',
      'End-to-end web application',
    ],
    metrics: [
      { value: '1,000+', label: 'interview questions' },
      { value: 'AI voice', label: 'HR interview simulation' },
      { value: 'Full-stack', label: 'web application' },
    ],
    palette: crimson,
    motif: 'flow',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'agents-for-humans',
    title: 'ContextFlow',
    org: 'Agents for Humans Hackathon',
    detail: 'Hackathon project in the Professional Agents track, built with the AWS Strands Agents SDK.',
    laurel: 'Hackathon Project',
  },
  {
    id: 'techvyn-builders',
    title: 'Trainee AI Engineer',
    org: 'Techvyn Builders',
    detail: 'Contributed to deployed AI agents and product workflows during a remote internship.',
    laurel: 'Jun – Jul 2026',
  },
  {
    id: 'gateway-solutions',
    title: 'Data Analyst Intern',
    org: 'Gateway Solutions',
    detail: 'Analyzed business data and created Power BI dashboards with SQL-based data workflows.',
    laurel: 'Jan – Feb 2026',
  },
];

export type Certification = { issuer: string; name: string; link?: string };

export const certifications: Certification[] = [
  { issuer: 'Anthropic', name: 'Introduction to Model Context Protocol' },
  { issuer: 'Anthropic', name: 'Claude Code in Action' },
  { issuer: 'Anthropic', name: 'Introduction to Agent Skills' },
  { issuer: 'FutureSkills Prime / NASSCOM IT-ITeS SSC', name: 'Gen AI 101' },
  { issuer: 'FutureSkills Prime / NASSCOM IT-ITeS SSC', name: 'Generative AI Fluency' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'llm-agents',
    title: 'Prompt Engineering & LLMs',
    subtitle: 'Prompts, retrieval, and agent workflows',
    skills: [
      { name: 'Prompt Design', mono: 'Pr' },
      { name: 'System Prompts', mono: 'Sy' },
      { name: 'RAG', mono: 'Rg' },
      { name: 'Vector Embeddings', mono: 'Ve' },
      { name: 'LLM Integration', mono: 'Ll' },
      { name: 'AI Agents', mono: 'Ag' },
      { name: 'Multi-Agent Orchestration', mono: 'Ma' },
      { name: 'Hugging Face Transformers', mono: 'Hf' },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    subtitle: 'Language, vision, and predictive systems',
    skills: [
      { name: 'Machine Learning', mono: 'Ml' },
      { name: 'Deep Learning', mono: 'Dl' },
      { name: 'NLP', mono: 'Nl' },
      { name: 'BERT', mono: 'Be' },
      { name: 'Computer Vision', mono: 'Cv' },
      { name: 'YOLOv8', mono: 'Y8' },
      { name: 'Object Detection', mono: 'Od' },
      { name: 'Sentiment Analysis', mono: 'Sa' },
      { name: 'Pose Estimation', mono: 'Pe' },
    ],
  },
  {
    id: 'data-science',
    title: 'Data Science',
    subtitle: 'From exploration to business insight',
    skills: [
      { name: 'Data Analysis', mono: 'Da' },
      { name: 'EDA', mono: 'Ed' },
      { name: 'Feature Engineering', mono: 'Fe' },
      { name: 'Data Visualization', mono: 'Dv' },
      { name: 'Predictive Modelling', mono: 'Pm' },
      { name: 'Business Intelligence', mono: 'Bi' },
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Languages and the web',
    skills: [
      { name: 'Python', mono: 'Py', note: 'Primary' },
      { name: 'JavaScript', mono: 'Js' },
      { name: 'SQL', mono: 'Sq' },
      { name: 'HTML / CSS', mono: 'Ht' },
    ],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & Libraries',
    subtitle: 'Application and ML foundations',
    skills: [
      { name: 'TensorFlow', mono: 'Tf' },
      { name: 'Keras', mono: 'Ke' },
      { name: 'scikit-learn', mono: 'Sk' },
      { name: 'OpenCV', mono: 'Oc' },
      { name: 'MediaPipe', mono: 'Mp' },
      { name: 'NLTK', mono: 'Nk' },
      { name: 'NumPy', mono: 'Np' },
      { name: 'Pandas', mono: 'Pd' },
      { name: 'Flask', mono: 'Fl' },
      { name: 'React', mono: 'Re' },
      { name: 'Next.js', mono: 'Nx' },
      { name: 'FastAPI', mono: 'Fa' },
    ],
  },
  {
    id: 'tools',
    title: 'Databases & Tools',
    subtitle: 'Working locally and in the cloud',
    skills: [
      { name: 'MySQL', mono: 'My' },
      { name: 'SQLite', mono: 'Sq' },
      { name: 'Power BI', mono: 'Pb' },
      { name: 'Git / GitHub', mono: 'Gh' },
      { name: 'Docker', mono: 'Dk' },
      { name: 'Jupyter', mono: 'Jp' },
      { name: 'Google Colab', mono: 'Gc' },
      { name: 'VS Code', mono: 'Vs' },
      { name: 'Streamlit Cloud', mono: 'St' },
      { name: 'GCP', mono: 'Gp' },
      { name: 'AWS Bedrock', mono: 'Aw' },
    ],
  },
];

export const skillEvidence: Record<string, string[]> = {
  'Prompt Design': ['ContextFlow', 'SentinelAI', 'Dubai Real Estate Assistant'],
  'System Prompts': ['SentinelAI', 'Dubai Real Estate Assistant'],
  RAG: ['LLM and research workflows'],
  'Vector Embeddings': ['LLM and retrieval workflows'],
  'LLM Integration': ['ContextFlow', 'ReliefRelay', 'PlaceMate AI'],
  'AI Agents': ['ContextFlow', 'ReliefRelay', 'Dubai Real Estate Assistant'],
  'Multi-Agent Orchestration': ['ContextFlow', 'Dubai Real Estate Assistant'],
  'Hugging Face Transformers': ['AI & Machine Learning toolkit'],
  'Machine Learning': ['FABMIND X', 'PlaceMate AI'],
  'Deep Learning': ['AI & Machine Learning toolkit'],
  NLP: ['ContextFlow', 'AI & Machine Learning toolkit'],
  BERT: ['AI & Machine Learning toolkit'],
  'Computer Vision': ['SentinelAI', 'FABMIND X'],
  YOLOv8: ['SentinelAI'],
  'Object Detection': ['SentinelAI'],
  'Sentiment Analysis': ['AI & Machine Learning toolkit'],
  'Pose Estimation': ['SentinelAI'],
  'Data Analysis': ['Gateway Solutions', 'FABMIND X'],
  EDA: ['Gateway Solutions', 'FABMIND X'],
  'Feature Engineering': ['FABMIND X'],
  'Data Visualization': ['Power BI dashboards'],
  'Predictive Modelling': ['FABMIND X'],
  'Business Intelligence': ['Gateway Solutions'],
  Python: ['ContextFlow', 'SentinelAI', 'FABMIND X', 'PlaceMate AI'],
  JavaScript: ['ReliefRelay', 'FABMIND X'],
  SQL: ['Gateway Solutions', 'FABMIND X'],
  'HTML / CSS': ['Web application interfaces'],
  TensorFlow: ['AI & Machine Learning toolkit'],
  Keras: ['AI & Machine Learning toolkit'],
  'scikit-learn': ['FABMIND X'],
  OpenCV: ['SentinelAI', 'FABMIND X'],
  MediaPipe: ['SentinelAI'],
  NLTK: ['AI & Machine Learning toolkit'],
  NumPy: ['FABMIND X'],
  Pandas: ['Gateway Solutions', 'FABMIND X'],
  Flask: ['Python web applications'],
  React: ['ContextFlow', 'ReliefRelay'],
  'Next.js': ['FABMIND X'],
  FastAPI: ['ContextFlow', 'FABMIND X'],
  MySQL: ['Data and application projects'],
  SQLite: ['FABMIND X'],
  'Power BI': ['Gateway Solutions'],
  'Git / GitHub': ['Project development'],
  Docker: ['FABMIND X'],
  Jupyter: ['ML experiments'],
  'Google Colab': ['AI & Machine Learning toolkit'],
  'VS Code': ['Development workflow'],
  'Streamlit Cloud': ['AI application deployment'],
  GCP: ['Cloud platform exposure'],
  'AWS Bedrock': ['ContextFlow'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Campus Arc',
    period: '2024 – 2028',
    synopsis: 'Studying Artificial Intelligence and Data Science at Karpagam Academy of Higher Education in Coimbatore.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'AI & Data Science',
        description: 'Third-year B.Tech student building a foundation in artificial intelligence and data science.',
        tags: ['B.Tech', 'AI & DS', '3rd Year'],
        runtime: '2024 – 2028',
        palette: violet,
      },
      {
        code: 'S01 E02',
        title: 'The Foundation',
        description: 'Higher Secondary Certificate completed with a score of 71.17%.',
        tags: ['HSC', '71.17%'],
        runtime: 'Academic foundation',
        palette: amber,
      },
    ],
  },
  {
    number: 2,
    title: 'Turning Data into Decisions',
    period: 'Jan – Feb 2026',
    synopsis: 'A remote data analyst internship focused on business datasets and reporting.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The Analyst',
        description: 'Used data analysis to identify trends, patterns, and business performance indicators.',
        tags: ['Data Analysis', 'EDA', 'Business Intelligence'],
        runtime: 'Gateway Solutions',
        palette: ocean,
      },
      {
        code: 'S02 E02',
        title: 'The Dashboard',
        description: 'Created Power BI dashboards and SQL workflows to support data-informed decisions.',
        tags: ['Power BI', 'SQL', 'Remote'],
        runtime: 'Jan – Feb 2026',
        palette: jade,
      },
    ],
  },
  {
    number: 3,
    title: 'Agent Engineering',
    period: 'Jun – Jul 2026',
    synopsis: 'A remote trainee AI engineering internship with Techvyn Builders.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'The AI Engineer',
        description: 'Built and deployed AI agents to automate workflows and extend product capabilities.',
        tags: ['AI Agents', 'Product AI', 'Remote'],
        runtime: 'Techvyn Builders',
        palette: crimson,
      },
      {
        code: 'S03 E02',
        title: 'Production Readiness',
        description: 'Resolved reliability and performance issues and collaborated on product delivery.',
        tags: ['Debugging', 'Reliability', 'Product Development'],
        runtime: 'Jun – Jul 2026',
        palette: amber,
      },
    ],
  },
  {
    number: 4,
    title: 'Building with AI',
    period: '2026 – Now',
    synopsis: 'Projects spanning multi-agent consensus, community coordination, industrial safety, and semiconductor intelligence.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'The Consensus Layer',
        description: 'ContextFlow combines three research agents with a consensus protocol and an auditable dashboard.',
        tags: ['Strands Agents', 'FastAPI', 'AWS Bedrock'],
        runtime: 'Aug 2026',
        palette: crimson,
      },
      {
        code: 'S04 E02',
        title: 'AI for Communities',
        description: 'ReliefRelay structures volunteer offers for human coordinator review.',
        tags: ['Civic Tech', 'Firebase AI Logic', 'Human Review'],
        runtime: '2026',
        palette: jade,
      },
      {
        code: 'S04 E03',
        title: 'Engineering Intelligence',
        description: 'FABMIND X explores wafer images, sensor data, ML experiments, and clearly labelled synthetic simulations.',
        tags: ['FastAPI', 'Computer Vision', 'Machine Learning'],
        runtime: '2026',
        palette: ocean,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Multi-agent project', title: 'ContextFlow', detail: 'Consensus and research automation', palette: crimson },
  { label: 'Community tech', title: 'ReliefRelay', detail: 'AI-assisted, human-reviewed offers', palette: jade },
  { label: 'Semiconductor AI', title: 'FABMIND X', detail: 'Local-first engineering intelligence', palette: ocean },
  { label: 'Industrial safety', title: 'SentinelAI', detail: 'Vision and LLM workflows in progress', palette: amber },
  { label: 'Real estate agents', title: 'Four-agent flow', detail: 'Specialized prompts and handoffs', palette: violet },
  { label: 'Placement prep', title: 'PlaceMate AI', detail: 'Voice interviews and career roadmaps', palette: crimson },
  { label: 'AI engineering', title: 'Techvyn Builders', detail: 'Trainee AI Engineer internship', palette: ocean },
  { label: 'Data analytics', title: 'Gateway Solutions', detail: 'Power BI dashboards and SQL', palette: jade },
  { label: 'Core language', title: 'Python', detail: 'AI, agents, data, and backend work', palette: amber },
  { label: 'Current focus', title: 'Agentic AI', detail: 'Reliable systems with human review', palette: violet },
];

export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education',
    title: 'B.Tech · AI & DS',
    lines: ['Karpagam Academy of Higher Education', 'Coimbatore · 2024 – 2028'],
    chips: ['3rd Year', 'GPA 6.7'],
  },
  {
    kicker: 'Focus',
    title: 'Prompt to product.',
    lines: ['Prompt engineering, LLM systems, and multi-agent workflows', 'Python · JavaScript · SQL · FastAPI · React'],
    chips: ['AI Agents', 'RAG', 'Computer Vision'],
  },
  {
    kicker: 'Experience',
    title: 'Two internships',
    lines: ['Trainee AI Engineer · Techvyn Builders · Jun – Jul 2026', 'Data Analyst Intern · Gateway Solutions · Jan – Feb 2026'],
  },
  {
    kicker: 'Project',
    title: 'ContextFlow',
    lines: ['Three Strands agents · consensus workflow · auditable decisions', 'Agents for Humans Hackathon · Professional Agents track'],
  },
  {
    kicker: 'Projects',
    title: 'Build for people and industry',
    lines: ['ReliefRelay — AI-assisted community offers, reviewed by coordinators', 'FABMIND X — local-first semiconductor manufacturing intelligence'],
  },
  {
    kicker: 'In progress',
    title: 'The next systems',
    lines: ['SentinelAI for industrial safety', 'A four-agent Dubai real-estate assistant'],
  },
];

export type ProfileId = 'vishnu' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'vishnu',
    name: 'Vishnu',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Experience, projects & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot · Education & focus', palette: violet },
  journey: {
    nav: 'Journey',
    card: 'My Journey',
    meta: seasons.length + ' Seasons · ' + seasons.reduce((n, s) => n + s.episodes.length, 0) + ' Episodes',
    palette: amber,
  },
  originals: { nav: 'Projects', card: 'My Projects', meta: projects.length + ' Originals · 2026', palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Selected projects & focus areas', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: skillCategories.length + ' Categories', palette: ocean },
  moments: { nav: 'Highlights', card: 'Highlights', meta: achievements.length + ' Highlights · ' + certifications.length + ' Courses', palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume · View & download', palette: violet },
};
