import type { LucideIcon } from 'lucide-react';

export type NavLink = {
  href: string;
  label: string;
  icon?: LucideIcon;
};

export type SocialLink = {
  name: string;
  url: string;
  icon: LucideIcon;
};

export type Stat = {
  value: string;
  label:string;
};

export type Project = {
  slug: string;
  title: string;
  category: 'All' | 'Academic' | 'Hackathon';
  duration: string;
  image: string;
  featured?: boolean;
  description: string;
  tags?: string[];
  tools?: string;
  details?: ProjectDetails;
};

export type Contact = {
  id?: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: any;
}

export type AccordionItemData = {
  title: string;
  subtitle: string;
  icon: 'Search' | 'Users' | 'AlertTriangle' | 'Rocket' | 'DraftingCompass' | 'BarChart3' | 'Map' | 'Lightbulb' | 'Target';
  content: string;
};

export type Recommendation = {
  title: string;
  priority?: string;
  type?: string;
  tags: string[];
  problem?: string;
  solution?: string;
  impact?: string;
  extra?: {
    type: string;
    value: string;
  };
  implementationComplexity?: string;
  timeline?: string;
  currentProblem?: string;
  proposedSolution?: string;
  implementationApproach?: string;
  expectedImpact?: string;
};

export type Metric = {
  title: string;
  details: string;
  value: string;
  subValue?: string;
  goal?: string;
  target?: string;
  measures?: string;
  successIndicator?: string;
  current?: string;
  measurement?: string;
  why?: string;
};

export type Tradeoff = {
  title: string;
  pitfall: string;
  mitigation: string;
  potentialChallenge?: string;
};

export type Persona = {
  name: string;
  demographics: string;
  currentBehavior: string;
  painPoints: string[];
  goals: string[];
  devicePreference: string;
}

export type ProjectDetails = {
  logo?: string;
  subtitle: string;
  challenge: string;
  briefDescription: string;
  summary: string;
  skillsDemonstrated: string[];
  toolsUsed: string[];
  accordion: AccordionItemData[];
  discoveries: {
    title: string;
    points: {
      title: string;
      description: string;
    }[];
  }[];
  recommendations?: Recommendation[];
  metrics?: {
    primary: Metric[];
    secondary: Metric[];
    framework?: string;
  };
  tradeoffs?: Tradeoff[];
  ctaUrl: string;
  context?: string;
  marketLandscape?: string;
  swot?: {
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    threats: string[];
  };
  businessModel?: {
    keyActivities: string[];
    valueProposition: string[];
    customerSegments: string[];
    channels: string[];
    revenueStreams: string[];
    keyMetrics: string[];
  };
  outcome?: {
    achievement?: string;
    deliverables: (string | Record<string, string[]>)[];
    projectedImpact: string[];
    recommendations?: { phase: string; tasks: string[] }[];
    expectedImpact?: {
      title: string;
      projections: string;
      longTermValue: string;
    };
  };
  methodology?: string;
  externalLinks?: {
    title: string;
    description: string;
    url: string;
    feedbackEmail?: string;
    includes?: string[];
  };
  researchContext?: string;
  coreJTBD?: string;
  researchFindings?: {
    title: string;
    description: string;
    problems: {
      title: string;
      details: string;
    }[];
  };
  targetPersonas?: Persona[];
  researchMethodology?: {
    title: string;
    processFlow: string;
    distribution?: string;
    keyFindings?: string[];
    structure?: string;
    keyInsights?: string[];
  }[];
  problemPrioritization?: {
    impactVsEffort: {
      title: string;
      effort: string;
    }[];
    rice: {
      name: string;
      score: number;
    }[];
  };
  customerJourneyMap?: {
    stage: string;
    touchpoints: string;
    thoughts: string;
    emotions: string;
    painPoints: string;
    opportunities: string;
  }[];
  outcomeAndImpact?: {
    deliverables: string[];
    keyInsights: {
      primary: string;
      criticalSuccessFactors: string[];
    };
    productImplications: {
      mvp: string[];
      phase2: string[];
      phase3: string[];
    };
    marketPositioning: string;
  };
  methodologyOverview?: {
    process: string;
    rigor?: string[];
    researchMethods?: string[];
    frameworkApplication?: string[];
    analyticalFramework?: {
      title: string;
      points: {
          title: string;
          items: string[];
      }[];
    };
    toolsAndTech?: {
        title: string;
        tools: {
            name: string;
            description: string;
        }[];
    };
  };
  keyGrowthGoals?: string[];
  aarrrFramework?: {
    acquisition: { title: string; tactics: { title: string; description: string}[]; expectedImpact: string};
    activation: { title: string; recruiterTactics: { title: string; description: string}[]; jobSeekerTactics: { title: string; description: string}[]; personalization: { title: string; description: string}; expectedImpact: string};
    retention: { title: string; jobSeekerTactics: { title: string; description: string}[]; recruiterTactics: { title: string; description: string}[]; gamification: { title: string; description: string}; expectedImpact: string};
    referral: { title: string; jobSeekerProgram: { title: string; description: string}; recruiterProgram: { title: string; description: string}; viralMechanisms: { title: string; description: string}; expectedImpact: string};
    revenue: { 
      title: string;
      recruiterMonetization: { title: string; newTiers: { title: string; description: string}[]; valueFeatures: string[]};
      jobSeekerMonetization: { title: string; freemium: { title: string; description: string}[]; additionalStreams: string[]};
      crossSelling: { title: string; description: string};
      expectedImpact: string
    };
  };
  growthStrategySnapshot?: {
    userSegmentation: { recruiters: string[]; jobSeekers: string[]};
    keyGoals: { conversion: string; listing: string; ltv: string };
    businessImpact: { revenue: string; userMetrics: string };
    strategicPillars: { title: string; description: string}[];
  };
  problemPrioritizationMatrix?: {
    quickWins: { title: string; description: string}[];
    strategicBets: { title: string; description: string}[];
    fillIns: string[];
    avoid: string[];
  };
  solutionImpactAnalysis?: { title: string; problem: string; solution: string; revenueImpact: string; implementation: string}[];
  wireframes?: { title: string; description: string}[];
  clientContext?: string;
  productContext?: string;
  whenBrandsApproach?: string;
  projectDeliverables?: string;
  keyMetricsDefined?: {
    geographic: { title: string; metrics: { title: string; items: string[] }[] };
    consumer: { title: string; metrics: { title: string; items: string[] }[] };
    menu: { title: string; metrics: { title: string; items: string[] }[] };
    pricing: { title: string; metrics: { title: string; items: string[] }[] };
    success: { title: string; metrics: { title: string; items: string[] }[] };
  };
  dashboardDeliverables?: {
      title: string;
      kpis: string[];
      visuals: string[];
  }[];
  platformContext?: string;
  coreChallenge?: string;
  strategicImportance?: string;
  gtmStrategy?: {
    internalRollout: { title: string; items: string[] }[];
    phasedPublicLaunch: { title: string; items: string[] }[];
    marketingAndEducation: { title: string; items: string[] }[];
    successMonitoring: { title: string; items: string[] }[];
  };
  businessModelImplications?: {
    keyActivities: string[];
    valueProposition: string[];
    channels: string[];
    revenueStreams: string[];
  };
  successMetrics?: {
    primary: Metric[];
    secondary: Metric[];
    timeline: { title: string; tasks: string[] }[];
  }
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  description: string[];
  skills?: string[];
};

export type EducationItem = {
  degree: string;
  institution: string;
  period: string;
  description: string;
  url: string;
};

export type Certification = {
  name: string;
  issuer: string;
  url: string;
  period?: string;
  description?: string;
  topics?: string[];
  programmingLanguages?: string[];
  visualizationTools?: string[];
};

export type ResearchPublication = {
  title: string;
  journal: string;
  description: string;
  citation: string;
  url: string;
  peerReviewed: boolean;
};

export type Skill = {
  name: string;
  icon: LucideIcon;
};

    
