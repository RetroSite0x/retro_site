// Canonical portfolio data — single source of truth for all terminal commands.

export interface EducationEntry {
  degree: string;
  institution: string;
  years: string;
}

export interface WorkRole {
  role: string;
  org: string;
}

export interface ExperienceEntry {
  role: string;
  org: string;
  period: string;
  bullets: string[];
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface ProjectEntry {
  name: string;
  lang: string;
  status: string;
  desc: string;
}

export interface PaperEntry {
  title: string;
  venue: string;
  /** Empty when the sources give no year. */
  year: string;
}

export interface DatasetEntry {
  name: string;
  desc: string;
  source: string;
}

export interface TimelineEntry {
  year: string;
  event: string;
}

export interface BlogEntry {
  file: string;
  title: string;
}

// ── Identity ───────────────────────────────────────────────────────────

export const identity = {
  name: 'Ann Naser Nabil',
  displayName: 'ANN NASER NABIL',
  role: 'Researcher & AI Systems Builder',
  location: 'Dhaka, Bangladesh',
  email: 'ann.n.nabil@gmail.com',
  status: 'Online',
} as const;

// ── Links ──────────────────────────────────────────────────────────────

export const links = {
  githubResearch: 'https://github.com/nabil0x',
  // The old engineering account is gone; both keys point at the one GitHub account.
  githubEngineering: 'https://github.com/nabil0x',
  githubUsername: 'nabil0x',
  website: 'https://nabil.iam.bd',
  portfolio: 'https://nabil.ami.bd',
  academic: 'https://ann-naser-nabil.github.io',
  linkedin: 'https://linkedin.com/in/ann-naser-nabil',
  linkedinUsername: 'ann-naser-nabil',
  x: 'https://x.com/ann_naser',
  xHandle: '@ann_naser',
  orcid: '0009-0006-3561-045X',
  scholar: 'https://scholar.google.com/citations?user=QtwobpUAAAAJ',
  glyphsmith: 'https://glyphsmith.dev/',
  arxivSearch: 'https://arxiv.org/search/?query=Ann+Naser+Nabil',
  huggingface: 'https://huggingface.co/AnnNaserNabil',
  huggingfaceUsername: 'AnnNaserNabil',
} as const;

// ── Education ──────────────────────────────────────────────────────────

export const education: readonly EducationEntry[] = [
  { degree: 'MSc Economics', institution: 'Jahangirnagar University', years: '2024\u2013present (completing)' },
  { degree: 'BSc Economics', institution: 'Jahangirnagar University', years: '2018\u20132024' },
];

// ── Research Focus ─────────────────────────────────────────────────────

export const focusAreas: readonly string[] = [
  'Low-Resource Bangla NLP',
  'Multilingual LLMs',
  'Computational Social Science',
  'Economic Narrative Analysis',
];

export const focusSummary = 'Bangla NLP, Computational Social Sci';

// ── Work & Passion Roles ───────────────────────────────────────────────

export const workRoles: readonly WorkRole[] = [
  { role: 'Lead Technical Architect', org: 'Doshomik IELTS' },
  { role: 'AI Engineer', org: 'B2G Soft' },
  { role: 'Research Operation Lead', org: 'ResearchDen' },
  { role: 'Maintainer', org: 'LILA Lab' },
  { role: 'Automation Operation Specialist', org: 'Khub Soja' },
  { role: 'Data Science Intern', org: 'Somikoron AI' },
];

// ── BENI ───────────────────────────────────────────────────────────────

export const beni = {
  fullName: 'Bangladesh Economic Narrative Index',
  shortName: 'BENI',
  banglaArticles: '1.47M+',
  globalCorpus: '10-language Global corpus',
  arxivId: '2606.10225',
  global10Articles: '522,397',
  global10Languages: 10,
  global10Families: 7,
  sources: 'Potrika (2014-2020), BNAD (2021-2024)',
} as const;

// ── Skills ─────────────────────────────────────────────────────────────

export const skills: readonly SkillCategory[] = [
  { category: 'Languages',  items: ['Python', 'SQL', 'Bash', 'JavaScript', 'TypeScript'] },
  { category: 'ML/AI',      items: ['NLP', 'Deep Learning', 'TensorFlow', 'PyTorch', 'Scikit-Learn'] },
  { category: 'NLP',        items: ['spaCy', 'NLTK', 'Transformers', 'RAG', 'LLM Evaluation'] },
  { category: 'Automation', items: ['n8n', 'APIs', 'Webhooks', 'Workflow Automation'] },
  { category: 'Data',       items: ['Pandas', 'NumPy', 'Econometrics', 'Time Series'] },
  { category: 'Tools',      items: ['Git', 'Docker', 'FastAPI', 'Flask', 'Streamlit'] },
  { category: 'Databases',  items: ['PostgreSQL', 'MySQL', 'SQLite'] },
  { category: 'Research',   items: ['Bangla NLP', 'Economic Narrative Analysis', 'CSS'] },
];

// ── Projects ───────────────────────────────────────────────────────────

export const projects: readonly ProjectEntry[] = [
  { name: 'AutoMLBench',     lang: 'Python', status: 'ON PYPI', desc: 'Automated ML Model Benchmarking framework' },
  { name: 'TidyFlow',        lang: 'Python', status: 'ON PYPI', desc: 'Lightweight Data Preprocessing Toolbox' },
  { name: 'FireViz',         lang: 'Python', status: 'ON PYPI', desc: 'Fast & Simple Data Visualization library' },
  { name: 'NLP News Rec.',   lang: 'Python', status: 'ACTIVE', desc: 'NLP-based news recommendation system' },
  { name: 'Disease Predictor', lang: 'Python', status: 'ACTIVE', desc: 'AI-powered disease prediction' },
  { name: 'Movie Recommender', lang: 'Python', status: 'ACTIVE', desc: 'Intelligent movie recommendation engine' },
];

// ── Papers ─────────────────────────────────────────────────────────────

export const papers: readonly PaperEntry[] = [
  {
    title: 'BENI Global 10: Multilingual Economic Narrative Corpus for the Global South',
    venue: 'arXiv preprint, arXiv:2606.10225',
    year: '2026',
  },
  {
    title: 'Economic Narrative Indices and Media-Based Sentiment Measures: A Systematic Review of Methodologies, Applications and Research Gaps (2007\u20132025)',
    venue: 'Published, SSRN',
    year: '2026',
  },
  {
    title: 'CB-SentiLex: An Auditable Weak-Supervision Framework for Central Bank Stance Detection with a Bangladesh Bank Benchmark',
    venue: 'In revision',
    year: '2026',
  },
  {
    title: 'Narrative-Based Inflation Nowcasting',
    venue: 'In revision',
    year: '',
  },
  {
    title: 'When Smaller Teachers Win: A Distillation-Quantization Pipeline for Efficient Hate Speech Detection in a Low-Resource Language, Bangla',
    venue: 'Under review',
    year: '2026',
  },
  {
    title: 'Efficient Multilabel Bangla Cyberbullying Detection: A Deployment-Aware Study of Knowledge Distillation and Structured Pruning',
    venue: 'Under review',
    year: '2026',
  },
  {
    title: 'Language-Aware Topic Modeling for Non-Latin Low-Resource Mental Health Corpora',
    venue: 'Preparing submission',
    year: '',
  },
  {
    title: 'FinFact-BD: A Benchmark for Bengali Financial Misinformation Detection',
    venue: 'In preparation',
    year: '',
  },
  {
    title: 'BENI v1.0: A Harmonised Bangla News Dataset for Economic Narrative Measurement',
    venue: 'Dataset, HuggingFace',
    year: '2026',
  },
  {
    title: 'Does Institutional Quality Matter for Financial Development? Evidence from Six Asian Emerging Economies',
    venue: 'Undergraduate thesis, Jahangirnagar University; presented at SAEC 2024 (7th SANEM Annual Economists Conference)',
    year: '2024',
  },
];

// ── Datasets ───────────────────────────────────────────────────────────

export const datasets: readonly DatasetEntry[] = [
  {
    name: 'BENI v1.0',
    desc: 'Harmonised Bangla news dataset, 1.47M articles, 2014\u20132024',
    source: 'HuggingFace: AnnNaserNabil/BENI_v1_0',
  },
  {
    name: 'BENI Global 10',
    desc: `${beni.global10Languages} languages, ${beni.global10Articles} articles after filtering`,
    source: `arXiv:${beni.arxivId}`,
  },
  {
    name: 'CB-SentiLex',
    desc: 'Bangladesh Bank stance benchmark, 7,432 sentences (in revision)',
    source: 'Zenodo: 10.5281/zenodo.21337423',
  },
  {
    name: 'Moner Janala',
    desc: 'Bengali mental-health advice columns',
    source: 'Zenodo: 10.5281/zenodo.21481172',
  },
  {
    name: 'FinFact-BD',
    desc: 'Bengali financial misinformation benchmark (in preparation)',
    source: 'GitHub: nabil0x/FinFact-BD',
  },
  {
    name: 'Bengali distress detection',
    desc: 'Multi-label, severity flags (in progress)',
    source: 'Not yet released',
  },
];

// ── Experience ─────────────────────────────────────────────────────────

export const experience: readonly ExperienceEntry[] = [
  {
    role: 'Lead Technical Architect',
    org: 'Doshomik IELTS',
    period: '2026 - Present',
    bullets: [
      'Built the first version end to end; MVP launched',
      'Sets its technical direction, including the AI learning infrastructure',
    ],
  },
  {
    role: 'AI Engineer',
    org: 'B2G Soft',
    period: 'Present',
    bullets: [],
  },
  {
    role: 'Research Operation Lead',
    org: 'ResearchDen',
    period: 'Present',
    bullets: ['Bangla NLP, with the ResearchDen team'],
  },
  {
    role: 'Maintainer',
    org: 'LILA Lab',
    period: 'Present',
    bullets: [],
  },
  {
    role: 'Automation Operation Specialist',
    org: 'Khub Soja',
    period: 'Oct 2024 - 2026',
    bullets: [
      'Built 20+ n8n automation workflows',
      '10+ API integrations',
      'Event-driven architecture',
    ],
  },
  {
    role: 'Data Science Intern',
    org: 'Somikoron AI',
    period: 'Jan - Jul 2024 (remote, NY, USA)',
    bullets: [
      'NLP news recommendation system',
      '50K+ articles processed',
      '75% faster extraction',
    ],
  },
  {
    role: 'Creative Writer',
    org: 'Prothom Alo',
    period: '2014 - Present',
    bullets: ['Feature stories, satire, youth content'],
  },
  {
    role: 'Writer',
    org: 'Earki',
    period: '2018 - Present',
    bullets: ['Satirical writing, social commentary'],
  },
];

// ── Timeline ───────────────────────────────────────────────────────────

export const timeline: readonly TimelineEntry[] = [
  { year: '2014', event: 'Started writing for Prothom Alo' },
  { year: '2018', event: 'Joined Earki as writer' },
  { year: '2018', event: 'Began BSc Economics at Jahangirnagar University' },
  { year: '2024', event: 'BSc Economics completed' },
  { year: '2024', event: 'Data Science Intern @ Somikoron AI' },
  { year: '2024', event: 'Started MSc Economics' },
  { year: '2024', event: 'Automation Operation Specialist @ Khub Soja' },
  { year: '2024', event: 'Presented at SAEC 2024 (7th SANEM Annual Economists Conference)' },
  { year: '2025', event: 'Released AutoMLBench, TidyFlow, FireViz' },
  { year: '2026', event: 'BENI v1.0 dataset published on HuggingFace' },
  { year: '2026', event: 'BENI Global 10 published on arXiv (first-author)' },
  { year: '2026', event: 'Systematic review of economic narrative indices published on SSRN' },
  { year: '2026', event: 'Lead Technical Architect @ Doshomik IELTS (MVP launched)' },
  { year: '2026', event: 'Building this retro UNIX portfolio' },
];

// ── Blog ───────────────────────────────────────────────────────────────

export const blogPosts: readonly BlogEntry[] = [
  { file: 'hello-world.md', title: 'Welcome to my digital garden' },
  { file: 'beni-story.md',  title: 'The Story Behind BENI' },
];


