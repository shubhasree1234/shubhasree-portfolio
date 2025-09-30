import type { NavLink, SocialLink, Stat, Project, Experience, EducationItem, Certification, Skill, ResearchPublication } from './types';
import { Linkedin, Github, Instagram, LayoutGrid, User, Lightbulb, Briefcase, GraduationCap, Building2, Mail, Bot, BrainCircuit, Database, BarChart, Code, ShieldCheck, FileText } from 'lucide-react';

export const CONTACT_INFO = {
  email: 'shubhasree.sarkar3103@gmail.com',
  phone: '+91-7978584688',
  location: 'Bengaluru, India',
};

export const SOCIAL_LINKS: SocialLink[] = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/shubhasree-sarkar-51052178/', icon: Linkedin },
  { name: 'GitHub', url: 'https://github.com/shubhasree1234', icon: Github },
  { name: 'Instagram', url: 'https://www.instagram.com/data.product_design/', icon: Instagram },
];

export const NAV_LINKS: NavLink[] = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/skills', label: 'Skills' },
  { href: '/experience', label: 'Experience' },
  { href: '/education', label: 'Education' },
  { href: '/augment', label: 'AI Augment'},
  { href: '/contact', label: 'Contact' },
];

export const PORTFOLIO_NAV: NavLink[] = [
    { href: '/projects', label: 'Projects', icon: Briefcase },
    { href: '/about', label: 'About', icon: User },
    { href: '/skills', label: 'Skills', icon: Lightbulb },
    { href: '/contact', label: 'Contact', icon: Mail },
]

export const HOME_STATS: Stat[] = [
  { value: '$30M+', label: 'Media Addressed' },
  { value: '6+ Yrs', label: 'Experience' },
  { value: 'GenAI', label: 'Hackathon Winner' },
  { value: 'Published', label: 'Research' },
];

export const PROJECTS_DATA: Project[] = [
  {
    slug: 'perplexity-ai-case-study',
    title: 'Product Thinking Case Study - Perplexity.ai',
    category: 'Academic',
    duration: '3 weeks',
    image: 'project-perplexity',
    featured: true,
    description: 'Comprehensive product analysis and strategic recommendations for Perplexity.ai, focusing on market positioning and user experience optimization.',
    tags: ['Market Research', 'Personas'],
    tools: 'Pitch, Figma',
    details: {
      logo: 'perplexity-logo.svg', // Assuming a logo file in public/
      subtitle: 'AI-Powered Search & Research Platform',
      challenge: 'How would you apply product thinking frameworks to improve Perplexity.ai?',
      briefDescription: 'Comprehensive product analysis and strategic recommendations for Perplexity.ai, focusing on market positioning and user experience optimization through structured product thinking methodology.',
      summary: 'Improving Perplexity.ai using Product Thinking steps',
      skillsDemonstrated: ['Market Research', 'Personas', 'Problem Solving', 'Product Thinking', 'Solution Matrix', 'Success Metrics', 'User Categorisation', 'User Problems', 'User Research'],
      toolsUsed: ['Pitch', 'Figma'],
      accordion: [
        { title: 'Understanding Perplexity.ai', subtitle: 'Product deep dive and competitive analysis', icon: 'Search', content: 'Conducted a comprehensive analysis of the competitive landscape, including major players like Google and niche AI search tools. Identified market trends and user expectations for AI-powered search engines.' },
        { title: 'User Research & Categorisation', subtitle: 'Identified key user personas (casual browsers to power users)', icon: 'Users', content: 'Interviewed target users to understand their search behaviors, pain points with existing tools, and perception of Perplexity.ai. Developed user personas to guide design and feature decisions.' },
        { title: 'Problem Identification', subtitle: 'Discovered core problems the product solves for each persona', icon: 'AlertTriangle', content: 'Synthesized research findings to pinpoint key problem areas such as user onboarding, clarity of features, and differentiation from competitors. Prioritized problems based on user impact and business goals.' },
        { title: 'Solution Development', subtitle: 'Brainstormed high-impact solutions', icon: 'Rocket', content: 'Brainstormed and developed a range of solutions, including UI enhancements, new feature concepts like "Deep Dive" mode, and improved onboarding flows to address the identified problems.' },
        { title: 'Wireframing & Visualization', subtitle: 'Designed clean wireframes to bring solutions to life', icon: 'DraftingCompass', content: 'Created low-fidelity and high-fidelity wireframes to visualize the proposed solutions. Developed interactive prototypes to test usability and gather feedback on the new designs.' },
        { title: 'Success Metrics Definition', subtitle: 'Established KPIs to measure solution effectiveness', icon: 'BarChart3', content: 'Established a set of key performance indicators (KPIs) to measure the impact of the proposed changes, including user engagement, retention rates, and conversion metrics.' },
      ],
      discoveries: [
        { 
          title: 'User Insights', 
          points: [
            { title: "Who's Using It", description: 'Key user personas from casual browsers to power users' },
            { title: "Core Value Prop", description: 'What users truly value about the product' },
            { title: "Pain Points", description: 'Primary friction areas in user experience' },
          ] 
        },
        { 
          title: 'Product Strengths', 
          points: [
            { title: "What I Loved", description: 'Standout features like UX design, speed, user understanding' },
            { title: "Competitive Advantages", description: 'Unique positioning in the AI search market' },
            { title: "User Satisfaction Drivers", description: 'Features that create the most user value' },
          ] 
        },
        { 
          title: 'Growth Opportunities', 
          points: [
            { title: "User Acquisition", description: 'Strategies to scale user base' },
            { title: "Usage Optimization", description: 'Methods to increase user engagement' },
            { title: "Revenue Enhancement", description: 'Approaches to improve monetization' },
          ]
        },
      ],
      recommendations: [
        { 
          title: 'Enhanced Personalization Engine', 
          type: 'High Impact - Quick Win',
          tags: ['High Impact', 'Medium Effort'],
          problem: 'Users struggle with irrelevant search results',
          solution: 'Implement ML-driven personalization based on search history and preferences',
          impact: '35% increase in user satisfaction, 20% boost in session duration',
          extra: { type: 'Implementation Complexity', value: 'Medium - requires ML model training and integration' }
        },
        { 
          title: 'Collaborative Search Features', 
          type: 'Medium Impact - Strategic',
          tags: ['Medium Impact', 'High Effort'],
          problem: 'Power users need to share and collaborate on research',
          solution: 'Add team workspaces, shared collections, and collaborative annotations',
          impact: '15% increase in premium conversions, improved user retention',
          extra: { type: 'Implementation Timeline', value: '6-8 months for full implementation' }
        },
        { 
          title: 'AI-Powered Research Assistant', 
          type: 'Long-term - Transformative',
          tags: ['High Impact', 'High Effort'],
          problem: 'Users need deeper research capabilities beyond simple queries',
          solution: 'Develop comprehensive research assistant with document analysis and synthesis',
          impact: 'Market differentiation, 50% increase in user engagement',
          extra: { type: 'Resource Requirements', value: 'Significant ML/AI team expansion required' }
        },
      ],
      metrics: {
        primary: [
          { title: 'User Acquisition', details: 'MAU growth rate • user retention', value: '25% monthly growth' },
          { title: 'Engagement', details: 'Session duration • queries per session • feature adoption', value: '40% increase' },
          { title: 'Satisfaction', details: 'NPS score • user feedback ratings', value: 'NPS > 50' },
        ],
        secondary: [
            { title: 'Conversion', details: 'Free to paid conversion rate', value: '8% conversion' },
            { title: 'Efficiency', details: 'Query resolution time • search accuracy', value: '<2s response' },
            { title: 'Growth', details: 'Referral rate • organic growth metrics', value: '15% referral rate' },
        ],
      },
      tradeoffs: [
        {
          title: 'Technical Constraints',
          pitfall: 'Implementation challenges with AI model training and real-time processing',
          mitigation: 'Phased rollout with A/B testing and gradual feature deployment',
        },
        {
          title: 'User Adoption',
          pitfall: 'Change management considerations for new features',
          mitigation: 'Comprehensive onboarding and user education campaigns',
        },
        {
          title: 'Resource Limitations',
          pitfall: 'Development and design requirements for complex features',
          mitigation: 'Prioritization matrix and resource allocation optimization',
        },
        {
          title: 'Market Risks',
          pitfall: 'Competitive response and market changes',
          mitigation: 'Continuous market monitoring and agile strategy adjustments',
        },
      ],
      ctaUrl: 'https://pitch.com/v/final-perplexity-case-study-cohort-28-group-1-gyxttk',
    }
  },
  {
    slug: 'reachifyme-gtm-strategy',
    title: 'GTM Strategy - ReachifyMe User Acquisition',
    category: 'Hackathon',
    duration: '3 weeks',
    image: 'project-reachify',
    featured: true,
    description: 'Winning GTM strategy for B2B SaaS US market expansion with cost-efficient acquisition plan.',
    tags: ['GTM Strategy', 'Market Analysis', 'Hackathon Winner'],
    tools: 'Figma, Notion, Canva',
    details: {
      subtitle: 'Growth Strategy Hackathon - Winning Entry',
      challenge: "How might we expand ReachifyMe's user base by 40% in 3 months through a strategic GTM playbook?",
      briefDescription: "As a Growth Product Manager, designed a comprehensive GTM strategy to scale user acquisition targeting Micro SMEs and content creators through LinkedIn-first channels, resulting in a winning hackathon submission.",
      summary: "ReachifyMe is an AI-powered LinkedIn content platform designed for early-stage startups and Micro SMEs. Within 3 months, it has acquired 4,000+ free users and 200+ paid users. The company now aims to scale growth by increasing user acquisition through a high-impact GTM strategy.",
      skillsDemonstrated: ['Competitor Analysis', 'Customer Journey Map', 'Funnel Analytics', 'GTM Strategies', 'Market Analysis', 'Personas', 'Product Launch', 'Product Roadmap', 'SWOT Analysis', 'Success Metrics', 'User Segmentation'],
      toolsUsed: ['Figma', 'Notion', 'Canva'],
      accordion: [
        { title: 'Understanding ReachifyMe & Market Context', subtitle: 'Product deep dive and market analysis', icon: 'Search', content: 'Product Overview: AI-powered LinkedIn content creation platform. Target: Micro SMEs, early-stage startups, solopreneurs. Features: Personalized posts, carousels, images via AI. Leverages user prompts, trending topics, SME profile understanding. Current Traction: 4,000+ free trial users, 200+ paid annual accounts (₹7,500/year), achieved in just 3 months. Market Landscape: 22% YoY increase in solopreneur LinkedIn content, 60% of SME founders use LinkedIn for lead generation, AI tools remain under-penetrated in emerging markets. Opportunity to own whitespace with targeted approach.' },
        { title: 'Target User Segmentation', subtitle: 'Identified key personas to drive growth', icon: 'Users', content: "The Solo Hustler: Freelancer/Consultant scaling personal brand. Pain point: Time-consuming content creation. Goal: Consistent LinkedIn presence. The Scrappy Founder: Micro SME driving inbound leads. Pain point: Limited marketing resources. Goal: Professional content without hiring. The Content Newbie: Creator experimenting with LinkedIn influence. Pain point: Lack of content strategy knowledge. Goal: Quick wins to build confidence." },
        { title: 'Consumer Journey Mapping', subtitle: 'Mapped user journey and identified friction points', icon: 'Map', content: "Journey Stages: Discovery → Trial → Engagement → Conversion → Referral. Pain Points Identified: Friction at first content generation experience, limited post-trial conversion rates, lack of perceived differentiation from competitors, unclear value proposition for paid tiers." },
        { title: 'Solution Development & Strategy', subtitle: 'Comprehensive GTM playbook with tiered approach', icon: 'Lightbulb', content: 'Product Roadmap Recommendations: Introduce "Creator Starter Plan" (₹299/mo) for low-commitment entry, A/B test onboarding nudges based on persona behavior, launch LinkedIn Creator Challenge for viral content. Pricing Strategy: Shift from flat pricing to tiered model. ₹299/mo: Solo Starter, ₹7,500/year: Pro+ SME Access. Monthly billing for frictionless entry. Marketing Strategy: Creator-led webinars and workshops, referral rewards + community badges, LinkedIn growth loop via viral carousel templates. Sales Strategy: Education-first vs. direct selling, re-engagement campaigns for trial drop-offs, email flows segmented by persona behavior.' },
      ],
      discoveries: [
        { 
          title: 'User Insights', 
          points: [
            { title: "Who's Using It", description: 'Solopreneurs scaling personal brands, Micro SME founders seeking visibility, Content creators entering LinkedIn space' },
            { title: "Core Value Prop", description: "AI-powered content generation saves 80% time, Personalized to user's industry and voice, Built-in trending topic suggestions" },
            { title: "Pain Points", description: 'High learning curve for AI tools, Uncertainty about content quality, Price sensitivity among target users' },
          ] 
        },
        { 
          title: 'Product Strengths', 
          points: [
            { title: "What I Loved", description: 'Fast onboarding process, Relevant AI content prompts, Proven early traction (4K+ users in 3 months)' },
            { title: "Competitive Advantages", description: 'LinkedIn-first focus vs. multi-platform tools, SME-specific content understanding, Community-driven template library' },
            { title: "User Satisfaction Drivers", description: 'Time savings on content creation, Improved LinkedIn engagement metrics, Professional-quality output' },
          ] 
        },
        { 
          title: 'Growth Opportunities', 
          points: [
            { title: "User Acquisition", description: 'Untapped solopreneur market, Rising AI tool adoption, LinkedIn\'s growing creator economy' },
            { title: "Usage Optimization", description: 'Increase DAU/MAU ratio, Improve trial-to-paid conversion, Enhance viral coefficient' },
            { title: "Revenue Enhancement", description: 'Tiered pricing flexibility, Annual vs. monthly optimization, Add-on feature monetization' },
          ]
        },
      ],
      recommendations: [
        { 
          title: 'Tiered Pricing Model', 
          type: 'High Impact - Quick Win',
          tags: ['High Impact', 'Medium Effort'],
          problem: 'Flat pricing (₹7,500/year only) creates barrier to entry and limits market segments',
          solution: 'Launch ₹299/mo "Solo Starter" tier. Maintain ₹7,500/year Pro+ tier. Add monthly billing option for flexibility.',
          impact: '35% increase in trial-to-paid conversion. Broaden market reach to price-sensitive users. Reduce upfront commitment friction.',
          extra: { type: 'Implementation Timeline', value: '2-3 weeks (pricing update, payment gateway integration)' }
        },
        { 
          title: 'LinkedIn Creator Challenge', 
          type: 'Medium Impact - Strategic',
          tags: ['Medium Impact', 'High Effort'],
          problem: 'Low brand awareness and viral coefficient among target users',
          solution: 'Monthly LinkedIn content challenge. Leaderboard with community recognition. Viral carousel templates as challenge prompts. Referral rewards for participation.',
          impact: '50% increase in organic user acquisition. Boost viral coefficient from 0.2 to 0.8. Strengthen community engagement.',
          extra: { type: 'Implementation Timeline', value: '6-8 months for full implementation' }
        },
        { 
          title: 'Persona-Based Onboarding', 
          type: 'Long-term - Transformative',
          tags: ['High Impact', 'High Effort'],
          problem: "Generic onboarding doesn't address specific user needs, causing drop-offs",
          solution: 'Customized onboarding flows per persona. A/B test onboarding nudges. Progressive disclosure of features. Quick-win content generation in first session.',
          impact: '25% reduction in first-week churn. Improved feature adoption rates. Higher user satisfaction scores.',
          extra: { type: 'Implementation Timeline', value: '3-4 months (UX design, development, testing)' }
        },
      ],
      metrics: {
        primary: [
          { title: 'User Acquisition', details: 'MAU growth rate, user retention, cohort analysis', value: '25% monthly growth', subValue: '3-Month Goal: 6,000+ users (40% increase)' },
          { title: 'Engagement', details: 'Session duration, queries per session, feature adoption, DAU/MAU ratio', value: '40% increase', subValue: 'Success Indicator: DAU/MAU > 0.30' },
          { title: 'Satisfaction', details: 'NPS score, user feedback ratings, support ticket volume', value: 'NPS > 50', subValue: 'Success Indicator: < 5% churn rate' },
        ],
        secondary: [
          { title: 'Conversion', details: 'Free to paid conversion rate', value: '8% trial-to-paid', subValue: 'Current: ~5% (200/4000)' },
          { title: 'Efficiency', details: 'Content generation speed, search accuracy, system uptime', value: '<2s response', subValue: 'Goal: 99.5% uptime' },
          { title: 'Growth', details: 'Viral coefficient, organic growth, referral program participation', value: '15% referral rate', subValue: 'Goal: Viral coefficient > 0.5' },
        ],
      },
      tradeoffs: [
        {
          title: 'Technical Implementation',
          pitfall: 'Tiered pricing requires payment gateway updates and billing infrastructure changes',
          mitigation: 'Phased rollout starting with monthly billing, parallel testing environment, gradual migration of existing users.',
        },
        {
          title: 'Market Competition',
          pitfall: 'Larger platforms (LinkedIn, Buffer) launching competing features',
          mitigation: 'Focus on niche differentiation (SME-specific AI), build strong community moat, rapid iteration based on user feedback.',
        },
        {
          title: 'User Education',
          pitfall: 'Target users may resist AI adoption or find tools complex',
          mitigation: 'Extensive onboarding education, quick-win first experience, video tutorials and templates, responsive customer support.',
        },
        {
          title: 'Resource Constraints',
          pitfall: 'Limited marketing budget for rapid user acquisition',
          mitigation: 'Prioritize organic and viral growth, community-led acquisition, strategic influencer partnerships, performance-based marketing spend.',
        },
      ],
      ctaUrl: 'https://www.canva.com/design/DAGaZOcBIaA/Lm42bnbzkhUXmUyA-zzJyw/edit',
    }
  },
  {
    slug: 'ai-note-taking-app',
    title: 'User Research & Product Discovery - AI Note-taking App',
    category: 'Academic',
    duration: '4 weeks',
    image: 'project-ai-notes',
    description: 'In-depth user research analyzing AI adoption barriers and user behavior patterns in productivity tools.',
    tags: ['User Research', 'Behavioral Analysis'],
    tools: 'Pitch, Google Forms',
  },
  {
    slug: 'naukri-com-growth-analysis',
    title: 'Product Growth Strategy - Naukri.com',
    category: 'Academic',
    duration: '2 weeks',
    image: 'project-naukri',
    description: 'AARRR framework implementation for revenue optimization and user engagement improvement.',
    tags: ['Growth Strategy', 'AARRR Framework'],
    tools: 'Pitch, Google Forms, Figma',
  },
  {
    slug: 'langys-analytics-dashboard',
    title: 'Product Analytics - Langys Intelligent Dashboard',
    category: 'Academic',
    duration: '3 weeks',
    image: 'project-langys',
    description: 'Market entry analysis using Zomato data with real-time dashboard for data-driven decision making.',
    tags: ['Product Analytics', 'Market Analysis'],
    tools: 'Pitch, MixPanel',
  },
  {
    slug: 'youtube-improvement-proposal',
    title: 'Product Improvement - YouTube Watch Session Enhancement',
    category: 'Academic',
    duration: '2 weeks',
    image: 'project-youtube',
    description: 'Session duration optimization through personalization and user experience enhancements.',
    tags: ['Product Improvement', 'Personalization'],
    tools: 'Figma, Notion, Pitch, Google Forms',
  },
];

export const EXPERIENCE_DATA: Experience[] = [
    {
        company: 'Fractal Analytics',
        role: 'Decision Scientist',
        period: '2021 - Present',
        description: [
            'Optimized $30M Media Spend across European markets, resulting in ~10% uplift in incremental media net revenue and enhanced MROI.',
            'Supported Market Mix Modeling (MMM) for 10 Brands in Europe, reducing model delivery turnaround by 7-10 days.',
            'Delivered Quarterly Performance Reports, highlighting key metrics like ROI and media effectiveness.',
            'Presented strategic insights from MMM outputs to address diverse market learning objectives.',
            'Built interactive Power BI dashboards to visualize complex MMM data, accelerating decision-making.',
        ],
        skills: ['Market Mix Modelling', 'Media Spend Optimization', 'Stakeholder Engagement', 'Power BI', 'Performance Reporting']
    },
    {
        company: 'IVY Professional School',
        role: 'Data Analyst Intern',
        period: '2020 - 2021',
        description: [
            'Developed and implemented Regression and Classification models using Python for data-driven decision-making.',
            'Conducted in-depth data analysis using SQL and MS Excel for data manipulation and exploration.',
            'Created dynamic visualizations and reports using Power BI, Google Data Studio, and Tableau.',
        ],
        skills: ['Python', 'SQL', 'MS Excel', 'Power BI', 'Tableau', 'Google Data Studio', 'Machine Learning']
    },
    {
        company: 'HDFC Mutual Fund',
        role: 'Sales & Marketing Manager',
        period: '2018 - 2020',
        description: [
            'Achieved ₹15 Cr+ in sales, surpassing targets with a 9% YoY revenue growth.',
            'Increased Assets Under Management by 10% through new user engagement.',
            'Boosted investor participation by 40% during COVID via digital onboarding and education programs.',
            'Expanded bank partnerships by 18% and onboarded 20% more retail agents.',
        ],
        skills: ['Sales Growth', 'Digital Marketing', 'Partnership Management', 'Business Development', 'Key Negotiations']
    }
];

export const EDUCATION_DATA: EducationItem[] = [
    { 
        degree: 'MBA in Finance, Marketing', 
        institution: 'KIIT School of Management (KSOM), Bhubaneswar', 
        period: 'Jun, 2016 → May, 2018', 
        description: 'Portfolio Management | Marketing | Accounting | Business Development | Management | Financial Services', 
        url: 'https://drive.google.com/file/d/1z_xXgB3LqNRU9ZhYlOMWt_LS6JiZ14Mn/view' 
    },
    { 
        degree: 'M.Sc. in Applied Geology', 
        institution: 'University of Calcutta', 
        period: 'Jun, 2012 → May, 2014', 
        description: 'Geological Mapping | Structural Geology | ArcGIS | Petroleum Geology | AutoCAD | Geology | Geophysics | Geochemistry', 
        url: 'https://drive.google.com/file/d/1YPjy9Y3TI5MkxEaWOSQ0U9o9ub1FUwXM/view' 
    },
    { 
        degree: 'B.Sc. in Geology', 
        institution: 'University of Calcutta', 
        period: 'Jun, 2009 → May, 2012', 
        description: 'Mineral Exploration | Geological Mapping | Structural Geology | Economic Geology | Petroleum Geology | Crystallography', 
        url: 'https://drive.google.com/file/d/15HVXW1NXBLA5klytHOUGiqvEK4sGHGMw/view' 
    },
];

export const CERTIFICATIONS_DATA: Certification[] = [
    { 
        name: 'Product Management Bootcamp', 
        issuer: 'Issued by Hello PM', 
        url: 'https://drive.google.com/file/d/1AcuwPQG8V_27TUN1GnQlHVg40yrG6N3Y/view',
        period: 'Aug, 2024 → Mar, 2025',
        description: 'An intensive and immersive live learning program for product management and growth concepts coached by product mentors across industries.',
        topics: ['Product Thinking', 'User & Market Research', 'Product Growth', 'User Acquisition & Product Marketing', 'Product Roadmap & Execution', 'Technology for PMs and Product Analytics', 'GTM strategy']
    },
    { 
        name: 'Post Graduate Program in Data Science and Business Analytics', 
        issuer: 'Issued by Texas McCombs School of Business, Great Lakes Executive Learning',
        url: 'https://drive.google.com/file/d/1XVpMYznyzo-LJla4g7NdjDuqM0wI_3gY/view',
        period: 'Jul, 2021 → Aug, 2022',
        description: 'Topics covered: Statistics| Probability | EDA | Data Mining | ML algorithms- Clustering | CART | Random Forest | ANN | Decision Tree | Predictive modelling- LDA | Linear Regression | Logistic Regression | Time Series forecasting | Data Analytics | Data Visualisation | Marketing & Retail Analytics | Finance & Risk Analytics.',
        programmingLanguages: ['Python', 'SQL', 'R'],
        visualizationTools: ['Power BI', 'Tableau']
    },
];

export const RESEARCH_PUBLICATION: ResearchPublication = {
    title: 'Study of Machine Learning Techniques to Mitigate Fraudulent Transactions in Credit Cards',
    journal: 'Advanced Machine Intelligence and Signal Processing • Springer • June 2022',
    description: 'Research paper focusing on machine learning approaches for credit card fraud detection, published in Springer Advanced Machine Intelligence and Signal Processing series.',
    citation: 'Sarkar, S. et al. (2022). Study of Machine Learning Techniques to Mitigate Fraudulent Transactions in Credit Cards. Springer.',
    url: 'https://link.springer.com/chapter/10.1007/978-981-19-0840-8_42',
    peerReviewed: true,
};

export const SKILLS_DATA: { category: string; skills: Skill[] }[] = [
  {
    category: 'Product & AI',
    skills: [
      { name: 'Generative AI', icon: Bot },
      { name: 'Product Strategy', icon: Lightbulb },
      { name: 'User Research', icon: User },
      { name: 'Wireframing', icon: LayoutGrid },
    ],
  },
  {
    category: 'Data & Analytics',
    skills: [
      { name: 'Machine Learning', icon: BrainCircuit },
      { name: 'SQL & Databases', icon: Database },
      { name: 'Data Visualization', icon: BarChart },
      { name: 'Python', icon: Code },
    ],
  },
  {
    category: 'Professional',
    skills: [
      { name: 'Agile Methodologies', icon: ShieldCheck },
      { name: 'Technical Writing', icon: FileText },
      { name: 'Stakeholder Management', icon: Briefcase },
      { name: 'Leadership', icon: GraduationCap },
    ],
  },
];

    