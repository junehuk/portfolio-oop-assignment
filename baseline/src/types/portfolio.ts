export type SkillGroup = {
  title: string;
  items: string[];
  description?: string;
};

export type Project = {
  launched?: boolean;
  integration?: { title: string; description: string; links: { title: string; url: string }[] };
  contribution?: string;
  workPeriod?: string;
  outcomes?: { value: string; label: string }[];
  cases?: { title: string; problem: string; action: string; result: string; url: string }[];
  mediaKind?: 'mobile' | 'desktop';
  category?: 'featured' | 'side' | 'hackathon';
  core?: string;
  evidence?: { title: string; url: string }[];
  inProgress?: string;
  title: string;
  summary: string;
  description: string[];
  features: string[];
  techStack: string[];
  previewImage?: {
    title: string;
    description: string;
    image: string;
    alt: string;
  };
  slides?: {
    title: string;
    description: string;
    image: string;
    alt: string;
  }[];
  details?: {
    overview: string[];
    myRole: string[];
    highlights: string[];
    learned: string[];
  };
  role?: string;
  githubUrl?: string;
  demoUrl?: string;
};
