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
      challenge: "How might we drive discovery and conversion within Micro SMEs, solopreneurs, and creators unfamiliar with AI tools using a lean, scalable GTM motion?",
      briefDescription: "Designed a comprehensive GTM strategy to scale ReachifyMe's user base by 40% in 3 months. Created persona-led playbook with tiered pricing, multi-channel acquisition strategy, and measurable KPIs. Winning submission for GenAI Hackathon.",
      summary: "ReachifyMe is an AI-powered LinkedIn content platform designed for early-stage startups and Micro SMEs. Within 3 months, it acquired 4,000+ free users and 200+ paid users. As Growth Product Manager, I designed a GTM strategy to expand the user base by 40% in 3 months targeting Micro SMEs and content creators through LinkedIn-first acquisition channels.",
      skillsDemonstrated: ['Competitor Analysis', 'Customer Journey Map', 'Funnel Analytics', 'GTM Strategies', 'Market Analysis', 'Personas', 'Product Launch', 'Product Roadmap', 'SWOT Analysis', 'Success Metrics', 'User Segmentation'],
      toolsUsed: ['Figma', 'Notion', 'Canva'],
      context: "ReachifyMe helps users generate personalized LinkedIn posts, carousels, and images using AI through user-defined prompts, trending topics, and deep SME profile understanding.\n\nCurrent traction: 4,000+ free users and 200+ paid accounts (₹7,500/year) in 3 months.\n\nDespite early momentum, visibility gaps existed among target users, creating opportunity for strategic GTM expansion.",
      marketLandscape: "- 22% YoY increase in solopreneur LinkedIn content creation\n- 60% of SME founders use LinkedIn for lead generation\n- AI tools for LinkedIn remain under-penetrated in emerging markets\n- Significant whitespace opportunity with hyper-targeted approach",
      accordion: [
        { title: 'Understanding the Company & Market', subtitle: 'Product overview and market opportunity analysis', icon: 'Search', content: "Conducted comprehensive analysis of ReachifyMe's positioning in the AI content creation space. Identified that LinkedIn saw explosive growth in professional content creation, yet AI tools remained under-adopted among target segments. Analyzed competitive landscape including major players and niche AI search tools. Mapped market trends showing rising solopreneur economy and increasing AI tool curiosity among SMEs." },
        { title: 'Target User Segmentation', subtitle: 'Identifying and categorizing key user personas', icon: 'Users', content: "Identified three primary user segments:\n\n- The Solo Hustler: Freelancers and consultants scaling their personal brand.\n- The Scrappy Founder: Micro SME leaders driving inbound leads on a budget.\n- The Content Newbie: Creators new to LinkedIn lacking a content strategy.\n\nEach persona was mapped to pain points, goals, and pricing sensitivity to inform GTM tactics." },
        { title: 'Consumer Journey Mapping', subtitle: 'End-to-end user experience and friction points', icon: 'Map', content: "Mapped the user journey across five stages: Discovery → Trial → Engagement → Conversion → Referral. Identified critical friction points, including initial content generation, unclear value proposition post-trial, and a rigid pricing structure. These insights directly informed the proposed product roadmap and GTM strategy." },
        { title: 'GTM Strategy Development', subtitle: 'Comprehensive go-to-market playbook', icon: 'Rocket', content: "Developed a multi-faceted GTM strategy including a product roadmap with a new 'Creator Starter Plan', A/B testing for onboarding, and a LinkedIn Creator Challenge. The pricing strategy shifted to a tiered model with monthly options. Marketing focused on creator-led webinars and referral rewards, while the sales strategy adopted an education-first approach." },
      ],
       discoveries: [
        { 
          title: 'User Insights', 
          points: [
            { title: "Who's Using It", description: "Solopreneurs, freelancers, and consultants looking to scale personal brands. Micro SME founders seeking cost-effective lead generation. Content creators entering the LinkedIn professional space." },
            { title: "Core Value Proposition", description: "Platform saves 80% of content creation time through AI-powered personalization. Generates posts aligned to user's industry, voice, and goals. Provides trending topic suggestions eliminating content ideation friction." },
            { title: "Pain Points", description: "Learning curve for AI tool adoption. Uncertainty about AI-generated content quality. Price sensitivity among bootstrapped startups and solopreneurs. Need for quick wins to justify investment." },
          ] 
        },
        { 
          title: 'Product Strengths', 
          points: [
            { title: "What I Loved", description: "Fast, intuitive onboarding process requiring minimal setup. Highly relevant AI content prompts demonstrating strong SME understanding. Proven early traction with 4,000+ users in just 3 months showing product-market fit." },
            { title: "Competitive Advantages", description: "LinkedIn-first focus versus multi-platform generalist tools. Deep SME-specific content understanding and personalization. Community-driven template library providing immediate value." },
            { title: "User Satisfaction Drivers", description: "Significant time savings on repetitive content tasks. Measurable improvements in LinkedIn engagement metrics. Professional-quality output matching personal voice and brand." },
          ] 
        },
        { 
          title: 'Growth Opportunities', 
          points: [
            { title: "User Acquisition", description: "Untapped solopreneur market showing 22% YoY growth. Rising AI tool adoption creating favorable market conditions. LinkedIn's expanding creator economy providing distribution channel." },
            { title: "Usage Optimization", description: "Increase DAU/MAU ratio through habit-forming features. Improve trial-to-paid conversion with tiered pricing. Enhance viral coefficient through referral programs and challenges." },
            { title: "Revenue Enhancement", description: "Tiered pricing creating multiple entry points and upgrade paths. Optimized annual versus monthly billing for different user segments. Potential for add-on feature monetization and enterprise tier." },
          ]
        },
      ],
      recommendations: [
        { 
          title: 'Tiered Pricing Model',
          priority: 'High Impact - Quick Win',
          tags: ['High Impact', 'Medium Effort'],
          problem: 'Flat ₹7,500 annual pricing creates barrier to entry and limits addressable market segments. Price-sensitive users unable to try paid features. No flexibility for users wanting monthly commitment.',
          solution: "Launch three-tier pricing structure:\n- Solo Starter: ₹299/month for individual creators\n- Pro+: ₹7,500/year for established professionals\n- Enterprise: Custom pricing for agencies (future)\n\nAdd monthly billing option across all tiers for flexibility.",
          impact: '35% increase in trial-to-paid conversion rate. Broader market reach capturing price-sensitive segments. Reduced perceived risk with lower upfront commitment.',
          extra: { type: 'Timeline', value: '2-3 weeks' },
          implementationComplexity: 'Medium - requires payment gateway integration, billing system updates, and migration path for existing users.'
        },
        { 
          title: 'LinkedIn Creator Challenge',
          priority: 'Medium Impact - Strategic',
          tags: ['Medium Impact', 'High Effort'],
          problem: 'Low brand awareness in target market. Minimal viral coefficient limiting organic growth. Need for community engagement and user-generated content.',
          solution: 'Monthly LinkedIn content challenge with leaderboard, community recognition, and prizes. Viral carousel templates as challenge prompts. Referral rewards for participation and sharing. Gamification elements driving engagement.',
          impact: '50% increase in organic user acquisition. Boost viral coefficient from 0.2 to 0.8. Strengthen community bonds and platform stickiness. Generate authentic user testimonials and case studies.',
          extra: { type: 'Timeline', value: '6-8 months for full implementation' },
          implementationComplexity: 'High - requires platform development, community management, prize fulfillment, and ongoing content creation.'
        },
        { 
          title: 'Persona-Based Onboarding',
          priority: 'Long-term Transformative',
          tags: ['High Impact', 'High Effort'],
          problem: "Generic onboarding fails to address specific user needs causing early drop-offs. Users don't discover features relevant to their goals. First-time experience doesn't create immediate value perception.",
          solution: 'Customized onboarding flows per identified persona. A/B test different onboarding nudges and feature introductions. Progressive disclosure of advanced features. Ensure quick-win content generation in first session.',
          impact: '25% reduction in first-week churn rate. Higher feature adoption and engagement. Improved user satisfaction scores. Better conversion through relevant feature discovery.',
          extra: { type: 'Timeline', value: '3-4 months' },
          implementationComplexity: 'High - requires UX research, design of multiple flows, development, and extensive testing.'
        },
      ],
      swot: {
        strengths: ["Fast, intuitive onboarding experience", "Relevant AI content prompts showing SME understanding", "Proven early traction (4K+ users in 3 months)", "LinkedIn-first positioning in growing market"],
        weaknesses: ["Limited brand awareness in target segments", "Flat pricing structure lacking flexibility", "Minimal differentiation in crowded AI tools market", "High customer acquisition cost relative to pricing"],
        opportunities: ["Rising solopreneur economy (22% YoY growth)", "High AI curiosity and adoption momentum", "Under-penetrated emerging markets", "LinkedIn's expanding creator tools ecosystem"],
        threats: ["Larger platforms (LinkedIn, Buffer) launching competing features", "Commoditization of LinkedIn automation tools", "Intense competition from established players", "Pricing pressure from free alternatives"]
      },
      metrics: {
        primary: [
          { title: 'User Acquisition', details: 'Target: 25% monthly growth', value: '6,000+ users in 3 months', subValue: 'Measures: MAU growth rate, user retention, cohort analysis\nGoal: 6,000+ users in 3 months (40% increase from 4,000 baseline)' },
          { title: 'Engagement', details: 'Target: 40% increase', value: 'DAU/MAU > 0.30', subValue: 'Measures: Session duration, queries per session, feature adoption rate, DAU/MAU ratio\nSuccess indicator: DAU/MAU exceeds 0.30' },
          { title: 'Satisfaction', details: 'Target: NPS > 50', value: 'Churn < 5%', subValue: 'Measures: Net Promoter Score, user feedback ratings, support ticket volume\nSuccess indicator: Churn rate below 5%' },
        ],
        secondary: [
          { title: 'Conversion', details: 'Target: 8% trial-to-paid conversion', value: 'from ~5%', subValue: 'Expected improvement with tiered pricing strategy' },
          { title: 'Efficiency', details: 'Target: <2s content generation response time', value: '99.5% Uptime', subValue: 'Measures: Query resolution speed, search accuracy, system uptime\nGoal: 99.5% platform availability' },
          { title: 'Growth', details: 'Target: 15% referral rate', value: 'v > 0.5', subValue: 'Measures: Viral coefficient, organic growth percentage, referral program participation\nGoal: Viral coefficient above 0.5' },
        ],
        framework: "- 30/60/90-day measurement cycles\n- Real-time dashboard tracking key metrics\n- Weekly metric reviews with stakeholder updates\n- Monthly strategy adjustments based on performance"
      },
      tradeoffs: [
        {
          title: 'Technical Constraints',
          potentialChallenge: 'Tiered pricing requires payment system infrastructure changes and billing automation updates.',
          mitigation: 'Phased rollout starting with monthly billing option. Parallel testing environment before full migration. Gradual transition plan for existing paid users.',
          pitfall: '',
        },
        {
          title: 'Market Competition',
          potentialChallenge: 'Larger platforms like LinkedIn or Buffer could launch competing AI features with distribution advantages.',
          mitigation: 'Focus on niche differentiation for SME-specific needs. Build strong community moat through engagement programs. Maintain rapid iteration cycle based on user feedback. Establish thought leadership in SME content space.',
          pitfall: '',
        },
        {
          title: 'User Education',
          potentialChallenge: 'Target users may resist AI adoption or find tools too complex, limiting conversion rates.',
          mitigation: 'Comprehensive onboarding education with video tutorials. Quick-win first experience demonstrating immediate value. Responsive customer support for troubleshooting. Template library reducing learning curve.',
          pitfall: '',
        },
        {
          title: 'Resource Constraints',
          potentialChallenge: 'Limited marketing budget restricts ability to compete with well-funded competitors on paid acquisition.',
          mitigation: 'Prioritize organic and viral growth strategies. Community-led acquisition through referral programs. Strategic influencer partnerships for credibility. Performance-based marketing with clear ROI targets.',
          pitfall: '',
        },
      ],
      businessModel: {
        keyActivities: ["AI content generation engine development", "User onboarding automation", "Community management and engagement"],
        valueProposition: ["Simplify LinkedIn content creation for non-creators", "Save 80% time on content generation", "Deliver professional-quality AI-powered posts matching personal brand"],
        customerSegments: ["Micro SMEs seeking lead generation", "Solopreneurs building personal brands", "Content creators entering professional space"],
        channels: ["LinkedIn organic content and engagement", "Referral and community programs", "Creator-led webinars", "Influencer partnerships"],
        revenueStreams: ["Subscription-based model with tiered pricing", "Monthly and annual billing options", "Future enterprise tier for agencies"],
        keyMetrics: ["Trial to paid conversion rate", "Customer acquisition cost vs. lifetime value", "Viral coefficient and organic growth", "Revenue per customer segment"],
      },
      outcome: {
        achievement: "Winner of GenAI Hackathon for most effective and cost-efficient GTM strategy.",
        deliverables: [
          "Created comprehensive persona-led GTM playbook tailored to LinkedIn-first audiences",
          "Outlined detailed 3-month growth sprint targeting 40% user base increase",
          "Delivered scalable frameworks for product positioning, pricing, and funnel optimization",
          "Developed tiered pricing strategy with accessible ₹299/month entry point",
          "Designed multi-channel acquisition strategy with measurable KPIs and success metrics"
        ],
        projectedImpact: [
          "User Growth: 40% increase (4,000 to 6,000+ users in 3 months)",
          "Conversion Rate: Improvement from 5% to 8% trial-to-paid",
          "Revenue Growth: 60% increase through tiered pricing adoption",
          "CAC Reduction: 30% decrease through organic and referral channels",
          "Market Positioning: Establish thought leadership in SME LinkedIn content space"
        ]
      },
      methodology: "Exploring Company Overview → Understanding Problem Statement → Analyzing Market Trends → Conducting Competitive Analysis → Identifying Consumer Segments → Focusing on Early Adopters → Why Solopreneurs? → Defining the User Persona → Mapping the Consumer Journey → Drafting the Product Roadmap → Determining Key Metrics → Outlining the Solution & Unit Economics → Setting the Product Launch Timeline → GTM (Pricing Strategy & External Marketing Plan) → GTM (Sales Strategy & Budget) → Designing the Sales Funnel → Developing the Business Canvas Model → Identifying Key Competitive Advantage → Conducting a SWOT Analysis",
      externalLinks: {
        title: "View Full Case Study",
        description: "Access the complete GTM strategy presentation with detailed financial projections, persona research, competitive analysis, and execution roadmap.",
        url: "https://www.canva.com/design/DAGaZOcBIaA/Lm42bnbzkhUXmUyA-zzJyw/edit",
        feedbackEmail: "shubhasree.sarkar3103@gmail.com"
      },
      ctaUrl: 'https://www.canva.com/design/DAGaZOcBIaA/Lm42bnbzkhUXmUyA-zzJyw/edit',
    }
  },
  {
    slug: 'ai-note-taking-app',
    title: 'User Research & Product Discovery - AI Note-taking App',
    category: 'Academic',
    duration: '3 weeks',
    image: 'project-ai-notes',
    description: 'In-depth user research analyzing AI adoption barriers and user behavior patterns in productivity tools.',
    tags: ['User Research', 'Behavioral Analysis'],
    tools: 'Pitch, Google Forms',
    details: {
      subtitle: 'User Research & Product Discovery - Automated AI Note-taking app',
      challenge: "How can we build an AI-powered notetaker that users actually trust and adopt, when most still fall back on manual note-taking despite a decade of AI solutions?",
      briefDescription: "Despite AI notetakers existing for over a decade, most users still resort to manual note-taking - typing or writing during meetings, losing focus and missing key takeaways. There's a clear gap between automation capability and user trust, usability, and relevance. This research aimed to uncover why and identify opportunities for the next generation of AI note-taking tools.",
      summary: "Comprehensive user research study for building a next-generation AI-powered notetaker competing with Otter.ai and Fireflies.ai. Two primary research focus areas:\n\n1. To understand what users do for note-taking and what kind of major users actually takes notes\n2. To understand what problems users are facing while using AI Note-taking tools\n\nAs Founding Product Manager, conducted end-to-end user research combining quantitative surveys and qualitative interviews to uncover functional and emotional user needs.",
      skillsDemonstrated: ['Customer Journey Map', 'Customer Voice & Analytics', 'Data Analysis & Interpretation', 'Jobs To Be Done', 'Market Research', 'Personas', 'Problem Solving', 'Product Thinking', 'Research Methodology', 'User Insights', 'User Interviews', 'User Problems', 'User Research', 'User Surveys'],
      toolsUsed: ['Pitch', 'Google Forms'],
      researchContext: "Role: Founding Product Manager for new AI-powered notetaker\nMarket: Competing with established players like Otter.ai and Fireflies.ai\nOpportunity: Gap between automation potential and actual user adoption",
      coreJTBD: "“When I'm in a meeting, I want to capture important details effortlessly, so I can stay focused and never miss a critical point.”\n\nMapped core JTBD with situational, emotional, and social triggers to understand complete user motivation.",
      accordion: [
        { title: "Understanding the Problem & Requirements", subtitle: "Defining research scope and objectives", icon: 'Search', content: "Identified fundamental disconnect: AI notetaking tools exist but aren't being adopted widely. Users continue manual note-taking despite obvious inefficiency. Research needed to uncover why this gap persists and what factors drive or hinder adoption.\n\nCategorized research into two parallel tracks:\n- User Research I: Quantitative surveys to understand broad patterns\n- User Research II: Qualitative interviews for deep emotional insights\n\nBoth tracks designed to complement each other, providing both breadth and depth of understanding." },
        { title: "Target User Segmentation", subtitle: "Identifying who takes notes and why", icon: 'Users', content: "Segmented users into four primary personas:\n\nEducators\n- Create lecture content and track student progress\n- Need reliable transcription during teaching\n- Struggle with real-time note organization\n\nCorporate Professionals\n- Document meetings and action items\n- Balance participation with capturing details\n- Pain point: Missing context while focused on transcribing\n\nPodcast Hosts & Content Creators\n- Record conversations for later editing\n- Need accurate timestamps and speaker identification\n- Challenge: Finding specific moments in long recordings\n\nStudents & Researchers\n- Capture lecture content and study material\n- Balance listening comprehension with note-taking\n- Pain: Cognitive overload during fast-paced lectures\n\nFor each persona, identified specific pain points, workflows, device preferences, and note-taking habits to inform product strategy." },
        { title: "User Research Plan - Quantitative Track", subtitle: "Survey-based research to quantify patterns", icon: 'BarChart3', content: "Developed comprehensive survey methodology:\n\nObjectives Definition:\n- Understand current note-taking behaviors and tools\n- Quantify pain points with existing AI solutions\n- Measure feature gaps and unmet needs\n- Identify adoption barriers and pricing sensitivity\n\nHypothesis Building:\n- Users distrust AI accuracy for important meetings\n- Post-meeting organization is bigger problem than real-time capture\n- Privacy concerns limit AI tool adoption\n- Existing tools generate too much irrelevant information\n\nSurvey Design:\n- Mixed question types (multiple choice, rating scales, open-ended)\n- Distributed via Google Forms for easy participation\n- Target: 100+ responses across user segments\n\nAnalysis Approach:\n- Quantitative data analysis for patterns\n- Segmentation by user type and use case\n- Statistical validation of hypotheses\n- Identification of feature priority rankings" },
        { title: "User Research Plan - Qualitative Track", subtitle: "In-depth interviews following MOM's test principles", icon: 'Lightbulb', content: "Designed qualitative research methodology focused on uncovering emotional friction:\n\nIdentifying Right Users:\n- Recruited from each persona segment\n- Mix of current AI tool users and non-users\n- Balanced between tech-savvy and traditional note-takers\n\nBuilding Interview Questions (MOM's Test Framework):\n- Focused on past behaviors rather than hypotheticals\n- Asked about specific instances, not generalizations\n- Avoided leading questions or solution validation\n- Probed emotional responses and decision-making\n\nResearch Methods Matched to Objectives:\n- User Interviews → Discover emotional friction points and trust issues\n- Contextual Inquiry → Observe real note-taking behavior in natural settings\n- Usability Tests → Test MVP flows with actual meeting scenarios\n\nProcess:\n- 15-20 in-depth interviews per persona segment\n- 45-60 minute sessions with recording and transcription\n- Real-time observation of note-taking during sample meetings\n- Post-interview analysis identifying themes and patterns" },
        { title: "Problem Prioritization & Insights", subtitle: "Synthesizing research into actionable insights", icon: 'Rocket', content: "Bucketed identified problems into four key themes:\n\nSpeech-to-Text Accuracy\n- Accents and technical jargon poorly recognized\n- Background noise causing transcription errors\n- Multiple speakers creating confusion\n\nContextual Relevance\n- AI generates everything, not what matters\n- Lack of intelligent filtering and summarization\n- Missing ability to highlight action items automatically\n\nCognitive Load Reduction\n- Too much information to process post-meeting\n- Unclear organization making retrieval difficult\n- No smart categorization or tagging\n\nSeamless Post-Meeting Workflows\n- Poor integration with existing tools (Notion, Slack, etc.)\n- Manual export and organization required\n- Lack of searchability and cross-referencing\n\nPrioritization Framework:\n- Used Impact vs Effort matrix for quick wins identification\n- Applied RICE framework (Reach, Impact, Confidence, Effort) for strategic prioritization\n- Created compelling narrative: \"From note overload → to focus-first meetings → to intelligent, contextualized summaries\"" }
      ],
      discoveries: [
        { title: 'User Behaviors & Patterns', points: [
            { title: "Current Note-Taking Habits", description: "Most users still use manual methods (typing, handwriting) despite AI tool availability. Primary reason: lack of trust in AI accuracy for important content. Secondary concern: information overload from verbose transcripts." },
            { title: "JTBD Insights", description: "Core job isn't transcription - it's staying present in conversation while capturing key points. Emotional dimension: anxiety about missing critical information. Social dimension: appearing engaged while documenting." },
            { title: "Adoption Barriers", description: "- Privacy concerns with AI listening to confidential meetings\n- Cost perception - unclear value proposition for paid tiers\n- Integration friction - doesn't fit existing workflows\n- Setup complexity - too much configuration required" },
          ]
        },
        { title: 'Pain Points Across Journey', points: [
            { title: "Pre-Meeting Stage", description: "- Unclear which tool to use for different meeting types\n- Setup time cutting into actual meeting time\n- Permission and access issues with meeting platforms" },
            { title: "During Meeting", description: "- Lack of real-time verification of capture quality\n- Can't tag or mark important moments easily\n- Transcription lag creating uncertainty\n- Overload of irrelevant information being captured" },
            { title: "Post-Meeting Stage", description: "- Too much text to review and process\n- Poor organization making specific info hard to find\n- No intelligent summary or action item extraction\n- Manual work required to make notes useful" },
            { title: "Long-Term Usage", description: "- No cross-referencing between related meetings\n- Search functionality inadequate for finding specific content\n- No learning or personalization over time\n- Export limitations to other tools" }
          ]
        },
        { title: 'Competitive Landscape Gaps', points: [
            { title: "Current Tool Limitations", description: "Otter.ai, Fireflies.ai, and similar tools focus heavily on transcription accuracy but miss contextual intelligence. Generate verbose transcripts requiring manual processing. Limited personalization to user's specific needs and preferences." },
            { title: "Opportunity Areas", description: "- Intelligent summarization showing only what matters\n- Real-time tagging and moment-marking during meetings\n- Automatic action item and decision extraction\n- Seamless integration with productivity tools\n- Privacy-first architecture addressing security concerns" },
            { title: "Market Positioning", description: "Move from “AI transcription tool” to “AI meeting intelligence platform”. Focus on context and relevance over pure transcription volume. Emphasize trust, usability, and actual adoption." }
          ]
        }
      ],
      researchFindings: {
        title: 'Key User Problems in Journey',
        description: 'Mapped end-to-end user journey revealing friction points:',
        problems: [
          { title: "Lack of Transcription Accuracy", details: "- Technical terminology and industry jargon frequently misrecognized\n- Accents and speech patterns causing errors\n- Multiple overlapping speakers creating confusion\n- Background noise and poor audio quality impacting results" },
          { title: "Missed Real-Time Tagging", details: "- No ability to mark important moments during live meetings\n- Can't flag action items or decisions in real-time\n- Missing context for why something was important\n- Delayed tagging requires remembering what was critical" },
          { title: "Overload of Irrelevant Information", details: "- Pages of verbatim transcript requiring hours to process\n- No distinction between small talk and critical content\n- Lack of intelligent filtering or summarization\n- Cognitive burden of reviewing everything post-meeting" },
          { title: "Poor Organization & Retrieval", details: "- Flat list of meeting notes without structure\n- Difficult to find specific information across meetings\n- No categorization or thematic grouping\n- Limited search functionality for past content" },
        ]
      },
      targetPersonas: [
        { name: "Corporate Professional (Sarah)", demographics: "32, Marketing Manager, 5-8 meetings daily", currentBehavior: "Types notes in Google Docs during meetings", painPoints: ["Misses nuances while trying to capture everything", "Hard to stay engaged when focused on documenting", "Post-meeting notes often incomplete or unclear"], goals: ["Stay fully present in discussions", "Capture action items and decisions automatically", "Quick retrieval of past meeting decisions"], devicePreference: "Laptop during video calls, phone for in-person" },
        { name: "Student (Raj)", demographics: "21, Engineering Student, 15-20 lectures weekly", currentBehavior: "Handwritten notes with audio recording backup", painPoints: ["Can't keep up with fast-paced technical lectures", "Reviewing hours of recordings is time-prohibitive", "Misses connections between related concepts"], goals: ["Understand concepts during lecture, not just transcribe", "Create structured study materials from lectures", "Find specific topics quickly when reviewing"], devicePreference: "Laptop or tablet in class" },
        { name: "Content Creator (Maria)", demographics: "28, Podcast Host, 3-5 interviews weekly", currentBehavior: "Records everything, manually timestamps key moments", painPoints: ["Hours spent finding good quotes for social media", "Difficult to create show notes and timestamps", "Missing subtle moments buried in long conversations"], goals: ["Easy identification of shareable moments", "Automated show notes with timestamps", "Searchable archive of past guest insights"], devicePreference: "Professional recording equipment with backup" },
        { name: "Educator (James)", demographics: "45, University Professor, 10-12 class sessions weekly", currentBehavior: "Lecture from notes, students record", painPoints: ["Students miss key points while trying to transcribe", "No way to provide official study materials", "Repeated questions about content already covered"], goals: ["Provide accurate lecture transcripts to students", "Focus on teaching rather than students' note-taking", "Create searchable course content library"], devicePreference: "Classroom AV system integration" },
      ],
      researchMethodology: [
        { title: "User Research Phase I: Surveys", processFlow: "Identifying Objectives → Problem Prioritization → Strategy & Process → Building Hypothesis → Conducting Surveys → Results & Insights Generation → Identifying JTBD → Identifying User Personas → Building Summary", distribution: "Google Forms with 45 questions across 6 sections\nDistributed through LinkedIn, Twitter, university groups\nIncentivized with Amazon gift cards for completion\n127 responses collected over 2-week period", keyFindings: ["68% of respondents still use manual note-taking primarily", "43% have tried AI tools but reverted to manual methods", "Top concern: AI accuracy (mentioned by 71%)", "Second concern: Information overload (mentioned by 54%)", "Willingness to pay: $10-15/month for solution that solves both issues"] },
        { title: "User Research Phase II: Interviews", processFlow: "Identifying Right Users to Interview → Building Questions per MOM's Test → Strategy & Process → Building Hypothesis around Objectives → Conducting User Interviews → Generating Insights → Opportunity Areas → Discovery in Context → Problem Prioritization using Customer Voice & Analytics Data → Customer Journey Map", structure: "18 total interviews across 4 persona segments\n50-minute sessions via Zoom with screen sharing\nContextual inquiry: observed 8 real meetings in progress\nPost-interview surveys for quantitative validation", keyInsights: ["Users want control over what gets captured, not everything", "Trust issues stem from past experiences with errors in critical moments", "Post-meeting review time is actually bigger pain than real-time capture", "Integration with existing workflows more important than standalone features", "Privacy and security concerns prevent enterprise adoption"] }
      ],
      problemPrioritization: {
        impactVsEffort: [
          { title: "Intelligent summarization, action item extraction", effort: "Low Effort" },
          { title: "Multi-speaker recognition, contextual relevance AI", effort: "High Effort" },
          { title: "UI improvements, basic filtering", effort: "Low Effort" },
          { title: "Full meeting transcription video with highlights", effort: "High Effort" },
        ],
        rice: [
          { name: "Intelligent Summary Generation", score: 145 },
          { name: "Real-time Tagging", score: 102 },
          { name: "Action Item Extraction", score: 96 },
          { name: "Cross-referencing Past Meetings", score: 54 },
        ]
      },
      customerJourneyMap: [
        { stage: "Awareness & Consideration", touchpoints: "Search, colleague recommendation, seeing others use tool", thoughts: "“Will this actually work for me?” “Is it worth the learning curve?”", emotions: "Curious but skeptical, hesitant to change established workflow", painPoints: "Unclear value proposition, difficult to compare options", opportunities: "Clear demonstration of value, free trial with no setup friction" },
        { stage: "First Use / Onboarding", touchpoints: "Account setup, first meeting recording, initial transcript review", thoughts: "“This setup is taking too long” “Will it work with my meeting platform?”", emotions: "Impatient, anxious about missing current meeting", painPoints: "Complex configuration, unclear how to start, permission issues", opportunities: "One-click setup, guided first experience, immediate value demonstration" },
        { stage: "Active Usage", touchpoints: "Regular meeting capture, transcript review, sharing with team", thoughts: "“Is this capturing everything?” “How do I find what I need?”", emotions: "Growing trust or frustration depending on accuracy", painPoints: "Information overload, difficult retrieval, manual organization required", opportunities: "Smart summaries, automatic organization, intelligent search" },
        { stage: "Advanced Features & Integration", touchpoints: "Exploring advanced features, integrating with other tools, team sharing", thoughts: "“How can I make this work better for me?” “Can my team use this too?”", emotions: "Engaged if working well, frustrated if hitting limitations", painPoints: "Limited integrations, no customization, unclear pricing for teams", opportunities: "Workflow integration, personalization, team collaboration features" },
        { stage: "Retention & Advocacy", touchpoints: "Subscription renewal, recommending to others, expanding usage", thoughts: "“Is this worth continuing to pay for?” “Should I recommend this?”", emotions: "Satisfied and loyal, or considering alternatives", painPoints: "Cost vs value perception, missing features in competitors", opportunities: "Clear ROI demonstration, referral incentives, community building" },
      ],
      outcomeAndImpact: {
        deliverables: [
          "Comprehensive user research report with 127 survey responses and 18 in-depth interviews",
          "Four detailed user personas with behavioral patterns and pain points",
          "Complete customer journey map identifying friction across 12 touchpoints",
          "Prioritized problem list using RICE framework and impact/effort analysis",
          "Actionable product recommendations for MVP and roadmap",
        ],
        keyInsights: {
          primary: "Shift from “transcription tool” to “meeting intelligence platform” focusing on context over completeness. Users don't want everything captured - they want the important parts identified and organized intelligently.",
          criticalSuccessFactors: [
            "Accuracy threshold: 95%+ for users to trust AI (current tools at 85-90%)",
            "Summarization: Reduce transcript review time by 80%",
            "Integration: Seamless workflow with Notion, Slack, email within first release",
            "Privacy: Clear data policies and local processing options for enterprise",
          ]
        },
        productImplications: {
          mvp: ["Intelligent summarization showing key points only", "Real-time tagging with one-click moment marking", "Automatic action item extraction", "Basic integration with calendar and productivity tools"],
          phase2: ["Speaker identification and tracking", "Cross-meeting search and reference", "Team collaboration and sharing", "Advanced analytics on meeting patterns"],
          phase3: ["Personalization based on usage patterns", "Industry-specific terminology training", "Video highlight creation", "Multi-language support"],
        },
        marketPositioning: "Position as “AI Meeting Partner” rather than note-taking tool. Focus messaging on staying present and focused rather than capture efficiency. Target enterprise with privacy-first architecture addressing security concerns that block current tool adoption."
      },
      methodologyOverview: {
        process: "Understanding Problem Statement & Requirement → Approach Taken → Categorization into User Research I & II\n\nUser Research I (Quantitative):\nIdentifying Objectives → Problem Prioritization → Strategy & Process → Building Hypothesis → Conducting Surveys → Result & Insights Generation → Identifying JTBD → Identifying User Personas → Building Summary\n\nUser Research II (Qualitative):\nIdentifying Right Users to Interview → Building Questions as per MOM's Test → Strategy & Process → Building Hypothesis around Objectives → Conducting User Interviews → Generating Insights → Opportunity Areas → Discovery in Context → Problem Prioritization using Customer Voice & Analytics Data → Customer Journey Map",
        rigor: [
          "Mixed methods approach combining quantitative and qualitative data",
          "Sample size: 127 survey respondents + 18 interview participants",
          "Validated findings across multiple data sources",
          "Used established frameworks (JTBD, MOM's Test, RICE, Impact/Effort)",
          "Iterative analysis with hypothesis validation",
        ]
      },
      externalLinks: {
        title: "View Full Case Study",
        description: "Access the complete user research presentation with detailed interview transcripts, survey data analysis, persona profiles, and product recommendations.",
        url: 'https://pitch.com/v/user-research-product-discovery-automated-ai-note-taking-app-group-16-bd478s',
        feedbackEmail: 'shubhasree.sarkar3103@gmail.com'
      },
      ctaUrl: 'https://pitch.com/v/user-research-product-discovery-automated-ai-note-taking-app-group-16-bd478s'
    }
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
    details: {
      subtitle: 'Revenue Optimization & User Engagement Improvement',
      challenge: 'How can we develop a comprehensive growth strategy for Naukri.com that enhances revenue across all user segments while improving the overall user experience?',
      briefDescription: 'Product Growth Sprint focused on scaling revenue for India\'s leading job portal. Analyzed both B2B (recruiters) and B2C (job seekers) user segments to identify growth opportunities across the entire AARRR funnel. Created actionable strategy combining product-led growth levers, deep user segmentation, and real-time analytics for a revenue-first, user-friendly roadmap.',
      summary: 'Created comprehensive growth strategy to boost Naukri.com\'s revenue using the AARRR framework. Analyzed the complete product journey from acquisition to monetization, identifying tactical improvements at each stage to increase total revenue both directly and indirectly.',
      skillsDemonstrated: ['AARRR framework', 'Customer Journey Map', 'Jobs To Be Done', 'Market Research', 'Personas', 'Problem Prioritisation Matrix', 'Problem Solving', 'Product Growth', 'Research Methodology', 'Solution Matrix', 'User Insights', 'User Interviews', 'User Problems', 'User Research', 'Wireframing'],
      toolsUsed: ['Pitch', 'Google Forms', 'Figma'],
      context: "Naukri.com serves two distinct user segments with different needs and monetization opportunities:\n- Recruiters (Startups, SMEs, Enterprises) seeking quality candidates\n- Job Seekers (Freshers, Experienced, Freelancers) looking for opportunities\n\nChallenge was optimizing growth across both segments while maintaining platform quality and user satisfaction.",
      keyGrowthGoals: [
        'Increase conversion to paid plans for recruiters',
        'Boost job listings and resume database monetization',
        'Improve user lifetime value through retention loops',
        'Create sustainable revenue streams from both segments'
      ],
      accordion: [
        {
          title: "Understanding Naukri & Market Position",
          subtitle: "Platform analysis and competitive landscape",
          icon: 'Search',
          content: "Conducted comprehensive analysis of Naukri.com's market position as India's leading job portal. Examined demographics of both recruiter and job seeker segments. Analyzed competitive landscape including LinkedIn, Indeed, Monster, and emerging players.\n\nIdentified Naukri's key strengths: extensive resume database, strong brand recognition in India, established recruiter relationships. Recognized challenges: increasing competition, evolving user expectations, need for better conversion optimization.\n\nUnderstanding revealed dual-sided marketplace dynamics requiring balanced growth strategy serving both supply (job seekers) and demand (recruiters) sides effectively."
        },
        {
          title: "User Segmentation Analysis",
          subtitle: "Deep dive into B2B and B2C personas",
          icon: 'Users',
          content: "Segmented users into detailed personas across both sides of marketplace:\n\nB2B Segment - Recruiters:\n- Startup Recruiters: Small teams, budget-conscious, need quick hiring\n- SME Recruiters: Growing companies, moderate budgets, volume hiring\n- Enterprise Recruiters: Large organizations, complex needs, employer branding focus\n\nB2C Segment - Job Seekers:\n- Freshers: Recent graduates, entry-level positions, high volume applications\n- Experienced Professionals: 3-10 years experience, selective applications, quality focus\n- Freelancers/Consultants: Project-based work, portfolio showcase needs\n\nFor each persona, mapped specific pain points, workflows, device preferences, and monetization potential."
        },
        {
          title: "Jobs To Be Done & Journey Mapping",
          subtitle: "Understanding core user needs and journey friction",
          icon: 'Map',
          content: "Identified core JTBD for each segment:\n\nRecruiters' JTBD:\n\"When I need to hire quality candidates quickly, I want to access relevant resumes and post visible job listings, so I can fill positions efficiently without wasting time or budget.\"\n\nJob Seekers' JTBD:\n\"When I'm looking for career opportunities, I want to discover relevant jobs and showcase my profile effectively, so I can land interviews and advance my career.\"\n\nMapped complete user journey for both segments identifying friction points:\n- Acquisition: Discovery and first visit challenges\n- Activation: Onboarding and first value perception\n- Retention: Reasons users return or abandon platform\n- Referral: What drives word-of-mouth and sharing\n- Revenue: Payment friction and perceived value gaps"
        },
        {
            title: "Current AARRR Analysis & Challenges",
            subtitle: "Identifying gaps in existing growth funnel",
            icon: 'AlertTriangle',
            content: "Analyzed current AARRR framework performance revealing several challenges:\n\nAcquisition Challenges:\n- High organic traffic but low conversion to registration\n- Paid acquisition costs increasing with competition\n- Limited partnerships for co-marketing opportunities\n\nActivation Challenges:\n- Complex onboarding for recruiters causing drop-offs\n- Job seekers not completing profiles reducing match quality\n- Unclear value proposition in first experience\n\nRetention Challenges:\n- Low return visit rate after initial job application\n- Recruiters posting once then abandoning platform\n- No compelling reason to return daily or weekly\n\nReferral Challenges:\n- Minimal viral mechanisms built into product\n- No incentives for users to share or refer others\n- Limited social proof and community features\n\nRevenue Challenges:\n- Flat pricing limiting addressable market\n- Under-monetization of job seeker segment\n- Missed cross-sell and upsell opportunities"
        },
        {
          title: "Proposed AARRR Framework & Solutions",
          subtitle: "Comprehensive growth strategy across funnel",
          icon: 'Rocket',
          content: "Developed enhanced AARRR framework with specific tactics for each stage, detailed in subsequent sections. Prioritized solutions using problem prioritization matrix based on impact vs effort analysis.\n\nCreated wireframes for key improvements including redesigned onboarding, notification systems, referral mechanisms, and new revenue features. Estimated revenue impact and implementation timeline for each initiative."
        }
      ],
      discoveries: [
        {
          title: "User Insights",
          points: [
            { title: "Recruiter Behaviors", description: "Most recruiters judge platform quality by first 10 resumes viewed. They abandon if candidates don't match requirements. Pricing decisions based on cost-per-hire calculations, not absolute price. Urgent hiring needs create willingness to pay premium for visibility." },
            { title: "Job Seeker Behaviors", description: "Active job seekers visit multiple times daily during search phase. Once employed, engagement drops dramatically until next job search. Profile completion strongly correlates with interview success. Users trust platform more when seeing recruiter views and interest signals." },
            { title: "Pain Point Patterns", description: "Both segments frustrated by poor matching quality. Recruiters overwhelmed by unqualified applications. Job seekers annoyed by irrelevant job recommendations. Privacy concerns around profile visibility. Trust issues around job posting legitimacy." }
          ]
        },
        {
          title: "Competitive Insights",
          points: [
            { title: "LinkedIn Strengths", description: "Professional network effects creating engagement beyond job search. Strong employer branding capabilities. Premium features well-monetized. Weakness: expensive for SMEs, focused on experienced professionals." },
            { title: "Indeed/Monster Approach", description: "Aggregation model with broad coverage. Strong SEO and traffic. Weakness: quality and relevance issues, commoditized platform." },
            { title: "Naukri's Unique Position", description: "Deep India market penetration and brand trust. Extensive resume database built over decades. Strong relationships with Indian enterprises. Weakness: traditional UI/UX, limited social features, under-monetized job seeker segment." }
          ]
        },
        {
          title: "Growth Opportunities",
          points: [
            { title: "Product-Led Growth Potential", description: "Freemium model for SME recruiters reducing friction. Self-serve onboarding eliminating sales dependency. Viral features driving organic acquisition. Data network effects improving match quality." },
            { title: "Revenue Expansion", description: "Job seeker segment largely un-monetized presenting huge opportunity. Resume services and career coaching natural adjacencies. Skill assessments and certifications adding value. Enterprise pricing not capturing full value provided." },
            { title: "Market Expansion", description: "Remote work enabling pan-India job market growth. Gig economy creating freelancer segment opportunity. Tier 2/3 cities under-penetrated with growing demand. International hiring for Indian talent emerging trend." }
          ]
        }
      ],
      aarrrFramework: {
        acquisition: {
          title: "Acquisition - Bring the Right Users In",
          tactics: [
            { title: "SEO Optimization", description: "Rank high on job-specific long-tail keywords. Optimize job listings for search engine visibility. Create content hub for career advice and industry insights. Target \"jobs in [city]\" and \"[role] jobs\" search terms." },
            { title: "Strategic Partnerships", description: "Partner with educational platforms for fresher recruitment. Collaborate with certification providers for co-marketing. Integrate with university career services. Work with industry associations for specialized hiring." },
            { title: "Paid Acquisition", description: "Targeted LinkedIn ads for recruiter acquisition. Google ads for job seeker acquisition by role and location. Retargeting campaigns for abandoned registrations. Influencer partnerships with career coaches." }
          ],
          expectedImpact: "- 25% increase in organic traffic through SEO\n- 15% reduction in paid acquisition costs through partnerships\n- 30% improvement in acquisition conversion rate"
        },
        activation: {
          title: "Activation - Deliver \"Aha!\" Moments",
          recruiterTactics: [
            { title: "Recruiter Activation", description: "Redesigned onboarding to post first job in under 3 minutes. Guided walkthrough showing resume database quality. Immediate access to relevant candidate profiles. Quick success: show interested candidates within 24 hours." }
          ],
          jobSeekerTactics: [
            { title: "Job Seeker Activation", description: "Progressive profile completion with milestone rewards. Guided walkthrough highlighting key features. Personalized job recommendations from first login. One-click application for relevant opportunities." }
          ],
          personalization: {
            title: "Personalization Engine",
            description: "Behavioral data tracking for relevant job matching. Skill-based algorithms for better candidate-job fit. Industry and experience level considerations. Location and salary preference matching."
          },
          expectedImpact: "- 15% increase in activation rate (completing key first action)\n- 40% improvement in profile completion rates\n- 25% increase in first-week engagement"
        },
        retention: {
          title: "Retention - Keep Them Coming Back",
          jobSeekerTactics: [
            { title: "Job Seeker Retention", description: "Smart job alerts based on profile and behavior. Notification nudges for relevant new postings. Weekly digest of matched opportunities. Profile view notifications showing recruiter interest." }
          ],
          recruiterTactics: [
            { title: "Recruiter Retention", description: "Weekly insights dashboard (views, click-through rate, applicant quality). Competitive intelligence on similar job postings. Recommendations for improving job visibility. Alerts when qualified candidates join platform." }
          ],
          gamification: {
            title: "Gamification Elements",
            description: "Profile completion badges for job seekers. Activity streaks rewarding consistent engagement. Employer brand score for recruiters. Achievement system for both segments."
          },
          expectedImpact: "- 20% increase in weekly active users\n- 35% improvement in 30-day retention rate\n- 50% increase in push notification engagement"
        },
        referral: {
          title: "Referral - Turn Users into Advocates",
          jobSeekerProgram: {
            title: "Job Seeker Referral Program",
            description: "Credits for premium features when referring friends. One-click resume sharing with network. Social proof showing friends' success stories. Community features for peer recommendations."
          },
          recruiterProgram: {
            title: "Recruiter Referral Program",
            description: "\"Refer & Hire\" campaigns with visibility boost credits. Incentives for referring other hiring managers. Co-branded job postings for sharing. Testimonials and case studies program."
          },
          viralMechanisms: {
            title: "Viral Mechanisms",
            description: "Easy sharing of interesting job listings. Public profiles for personal branding. Success stories and placement announcements. Company review and rating system."
          },
          expectedImpact: "- 10% of new users from referrals (from current 3%)\n- 25% increase in job listing shares\n- Viral coefficient improvement from 0.15 to 0.35"
        },
        revenue: {
          title: "Revenue - Monetize the Value",
          recruiterMonetization: {
            title: "Recruiter Monetization",
            newTiers: [
              { title: "Basic", description: "Free job posting with limited visibility" },
              { title: "Standard", description: "₹15,000/month - enhanced visibility and 50 resume views" },
              { title: "Professional", description: "₹35,000/month - priority listing and 150 resume views" },
              { title: "Enterprise", description: "Custom pricing - dedicated support and unlimited access" }
            ],
            valueFeatures: [
                "Premium job listings with highlighted placement",
                "Featured employer branding on candidate pages",
                "Access to resume database search",
                "Advanced analytics and reporting",
                "Applicant tracking system integration"
            ]
          },
          jobSeekerMonetization: {
            title: "Job Seeker Monetization",
            freemium: [
              { title: "Free", description: "Basic profile and job applications" },
              { title: "Premium (₹999/month)", description: "Profile boost, priority applications, recruiter insights" },
              { title: "Premium Plus (₹1,999/month)", description: "Resume services, career coaching, skill assessments" }
            ],
            additionalStreams: [
              "Resume writing and optimization services (₹2,500-5,000)",
              "Career coaching and interview preparation (₹5,000-10,000 per session)",
              "Skill assessment and certification programs (₹1,000-3,000)",
              "Online workshops and webinars (₹500-2,000)"
            ]
          },
          crossSelling: {
            title: "Cross-Selling Opportunities",
            description: "Offer ad slots to education companies. Visibility boosts for urgent hiring. Background verification services. Skill training partnerships with revenue share."
          },
          expectedImpact: "- 20% revenue uplift through upselling and resume services\n- 30% of free users converting to some paid feature\n- 50% increase in average revenue per recruiter"
        }
      },
      growthStrategySnapshot: {
        userSegmentation: {
          recruiters: [
            "Startups: Price-sensitive, need quick results, volume < 10 hires/year",
            "SMEs: Moderate budgets, 10-50 hires/year, growing employer brand needs",
            "Enterprises: Large budgets, 100+ hires/year, complex requirements, long-term partnerships"
          ],
          jobSeekers: [
            "Freshers: High volume, entry-level, education-based matching",
            "Experienced: Quality-focused, 3-15 years, skills and projects matter",
            "Freelancers: Project-based, portfolio showcase, flexible arrangements"
          ]
        },
        keyGoals: {
          conversion: "Increase free-to-paid conversion for recruiters from current 12% to 20%. Improve job seeker profile completion from 35% to 65%. Drive premium feature adoption through value demonstration.",
          listing: "Boost monthly job postings by 40% through easier posting and better value. Increase resume database by 25% through better activation. Improve match quality driving more applications per listing.",
          ltv: "Improve 12-month retention from 45% to 60% through retention loops. Increase frequency of recruiter returns through insights and alerts. Drive repeat purchases through subscription models."
        },
        businessImpact: {
          revenue: "+20% from upselling and cross-selling resume services\n+15% from improved activation converting free users\n+10% from referral program reducing acquisition costs\n+25% from new job seeker monetization streams\nTotal estimated revenue uplift: 40-50% within 12 months",
          userMetrics: "+15% in activation rates through improved onboarding\n+20% in retention through engagement loops\n+10% in referrals through incentive programs\n+30% in paid conversion through value-based pricing"
        },
        strategicPillars: [
          { title: "Product-Led Growth", description: "Self-serve models reducing sales dependency. Freemium tiers expanding addressable market. Viral mechanisms driving organic acquisition. Data network effects improving over time." },
          { title: "User Segmentation", description: "Tailored experiences for each persona. Pricing aligned with segment willingness-to-pay. Features prioritized by segment value. Marketing targeted by segment channels." },
          { title: "Real-Time Analytics", description: "Performance dashboards for decision-making. A/B testing culture for optimization. Cohort analysis tracking retention. Funnel metrics identifying drop-off points." }
        ]
      },
      problemPrioritizationMatrix: {
        quickWins: [
          { title: "Improved Onboarding Flow", description: "Current drop-off at 60% during registration. Redesigned flow can improve activation by 15% with 2-week dev effort. Immediate revenue impact through better conversion." },
          { title: "Job Alert Optimization", description: "Current alerts have 5% open rate. Personalized, timely alerts can improve to 25% open rate. Low technical complexity, high retention impact." },
          { title: "Profile Completion Nudges", description: "Only 35% complete profiles reducing match quality. Gamified completion can improve to 65%. Simple feature, significant platform quality improvement." }
        ],
        strategicBets: [
          { title: "AI-Powered Matching Engine", description: "Current keyword matching misses context. ML-based matching improves quality significantly. Requires 3-month development but transforms core value proposition." },
          { title: "Resume Services Platform", description: "New revenue stream targeting 50M job seekers. Requires operations setup, partner management. Potential ₹500Cr revenue opportunity annually." },
          { title: "Integrated ATS for Recruiters", description: "Reduce need for external tools creating stickiness. Significant development effort but strong moat. Enterprise pricing uplift of 50-100%." }
        ],
        fillIns: [
            "UI refresh and mobile optimization",
            "Basic profile customization options",
            "Email template improvements",
            "Minor feature enhancements"
        ],
        avoid: [
            "Complex social networking features",
            "Video interviewing platform",
            "Full HRMS suite expansion",
            "Geographic expansion without product-market fit"
        ]
      },
      solutionImpactAnalysis: [
        {
          title: "Tiered Pricing for Recruiters",
          problem: "Flat pricing excludes SMEs and startups due to high cost.",
          solution: "Three-tier model (₹15K/35K/Custom) with feature differentiation.",
          revenueImpact: "SME segment (currently 20% of market): +₹150Cr annually\nStartup segment (currently 10% of market): +₹50Cr annually\nEnterprise upsells: +₹100Cr annually\nTotal: +₹300Cr revenue opportunity",
          implementation: "4 weeks (pricing updates, payment gateway, migration)"
        },
        {
          title: "Job Seeker Premium Subscriptions",
          problem: "Job seeker segment completely un-monetized except resume services.",
          solution: "Freemium model with premium tiers at ₹999 and ₹1,999/month.",
          revenueImpact: "Target 2% of 50M active users converting to premium\n1M paid users × ₹999 average = ₹1,000Cr annually\nResume services additional ₹200Cr annually\nTotal: +₹1,200Cr revenue opportunity",
          implementation: "8 weeks (feature development, payment flow, support setup)"
        },
        {
          title: "Retention & Engagement Loops",
          problem: "Low return visit rate after initial activity.",
          solution: "Smart alerts, insights dashboards, gamification, weekly digests.",
          revenueImpact: "20% improvement in retention = 15% increase in lifetime value\nHigher engagement = better matches = more conversions\nEstimated +₹400Cr through improved retention economics",
          implementation: "6 weeks (notification system, analytics dashboard, gamification)"
        },
        {
          title: "Referral Programs",
          problem: "Minimal organic growth, high paid acquisition costs.",
          solution: "Incentivized referral programs for both segments with credits/rewards.",
          revenueImpact: "10% of new users from referrals vs current 3%\nCAC reduction of 30% = ₹100Cr annual savings\nNetwork effects improving match quality and stickiness",
          implementation: "4 weeks (referral system, credit mechanism, tracking)"
        }
      ],
      wireframes: [
        { title: "Redesigned Recruiter Onboarding", description: "Simplified 3-step flow: Company details → Job posting → Resume preview. Progressive disclosure avoiding overwhelming new users. Immediate value demonstration with sample candidate profiles. Expected improvement: 40% reduction in drop-offs." },
        { title: "Job Seeker Profile Completion", description: "Milestone-based completion with rewards at 25%, 50%, 75%, 100%. Visual progress indicator creating completion motivation. Contextual tips showing how completion improves job matches. Expected improvement: Profile completion from 35% to 65%." },
        { title: "Smart Notification System", description: "Personalized job alerts with \"Why this matches\" explanations. Digest format reducing notification fatigue. Action-oriented CTAs for immediate response. Expected improvement: Open rates from 5% to 25%." },
        { title: "Premium Feature Showcase", description: "Clear value proposition for paid tiers. Success stories from premium users. Free trial with one-click upgrade path. Expected improvement: 30% increase in conversion." }
      ],
      methodologyOverview: {
        process: "About Naukri → Understanding Demographics → Competitive Analysis → User Segment Analysis (B2B & B2C) → Analyzing User Personas → User Journey Mapping → Jobs To Be Done Framework → Current AARRR Analysis & Challenges → Proposed AARRR Framework → Problem Prioritization Matrix → Solutions & Impact Analysis → Revenue Impact Projections → Wireframe Development",
        researchMethods: [
          "Competitive benchmarking against LinkedIn, Indeed, Monster",
          "User interviews with 20 recruiters and 30 job seekers",
          "Survey analysis from 500+ respondents via Google Forms",
          "Behavioral data analysis from platform analytics",
          "Market sizing and revenue opportunity assessment"
        ],
        frameworkApplication: [
            "AARRR funnel for growth strategy structure",
            "Jobs To Be Done for understanding user motivations",
            "Problem prioritization matrix for solution selection",
            "Impact vs Effort analysis for roadmap prioritization"
        ]
      },
      outcome: {
        recommendations: [
          {
            phase: "Phase 1 (0-3 months)",
            tasks: [
              "Implement tiered pricing for recruiters",
              "Launch improved onboarding flows",
              "Deploy smart notification system",
              "Start basic referral program"
            ]
          },
          {
            phase: "Phase 2 (3-6 months)",
            tasks: [
              "Introduce job seeker premium subscriptions",
              "Build retention loops and gamification",
              "Develop insights dashboards",
              "Enhance matching algorithm"
            ]
          },
          {
            phase: "Phase 3 (6-12 months)",
            tasks: [
              "Launch resume services platform",
              "Expand to adjacent revenue streams",
              "Build integrated ATS features",
              "Scale referral and viral mechanisms"
            ]
          }
        ],
        expectedImpact: {
          title: "Expected Cumulative Impact",
          projections: "Year 1 Projections:\n- Revenue growth: +40-50% (₹2,000Cr+ incremental)\n- User growth: +35% active users\n- Retention improvement: +25%\n- Paid conversion: +60%\n- CAC reduction: -30%",
          longTermValue: "Stronger two-sided marketplace with better liquidity\nMultiple revenue streams reducing dependency\nProduct-led growth reducing sales costs\nData network effects creating moat\nPlatform stickiness through integrated workflows"
        }
      },
      externalLinks: {
        title: "View Full Strategy & Prototype",
        description: "Access the complete growth strategy presentation with detailed analysis, AARRR breakdown, wireframes, and financial projections.",
        url: 'https://pitch.com/v/naukri-product-growth-assignment-jbkmju/c672848a-53d6-40db-b81d-85615e03eeff',
        includes: [
          "Interactive wireframe prototypes",
          "Video walkthrough of proposed changes",
          "Detailed user journey maps",
          "Revenue model calculations",
          "Implementation roadmap"
        ],
        feedbackEmail: 'shubhasree.sarkar3103@gmail.com'
      },
      ctaUrl: 'https://pitch.com/v/naukri-product-growth-assignment-jbkmju/c672848a-53d6-40db-b81d-85615e03eeff',
    }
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
    details: {
      subtitle: "Enabling Data-Driven Market Expansion for an International QSR Chain",
      challenge: "How can we identify the key metrics to support Langy's entry into the Indian market through Zomato's Analytica platform?",
      briefDescription: "Designed a comprehensive analytics dashboard leveraging Zomato's vast data ecosystem to power strategic market expansion decisions for Langy's, a major international QSR chain. Created a real-time insight framework covering city selection, pricing optimization, menu localization, and customer segmentation for a successful India entry.",
      summary: "Leveraged Zomato's extensive consumer, order, and location intelligence data to define and deliver a comprehensive set of actionable insights via a real-time dashboard, enabling Langy's to make data-driven decisions for their India market entry — including ideal launch cities, pricing strategy, menu preferences, and customer segmentation. As Product Manager for Zomato Analytica, I created a robust insight framework helping an international QSR chain make informed decisions about market entry, location strategy, pricing, and competition in the Indian food service market.",
      skillsDemonstrated: ["Funnel Analytics", "Market Research", "Personas", "Problem Solving", "Product Analytics", "Success Metrics", "User Problems"],
      toolsUsed: ["Pitch", "MixPanel"],
      clientContext: "Thriving quick-service restaurant chain with:\n- 1000+ stores in Europe\n- 500+ stores in North America\n- Goal: Expand to 5000 stores by 2030\n- Next Target: India market entry\n\nLangy's validated the Indian market potential and partnered with Zomato Analytica for data-driven expansion insights.",
      productContext: "Strategic B2B analytics division launched to:\n- Provide rich, actionable insights to food chains\n- Build deeper B2B relationships beyond restaurant partnerships\n- Open new revenue streams for Zomato\n- Empower brands with market intelligence for expansion and optimization.",
      whenBrandsApproach: "- To understand the FoodTech market and emerging trends\n- When expanding into new geographies\n- For India market entry strategies\n- To revamp pricing, menus, or introduce new SKUs.",
      projectDeliverables: "Real-time dashboards tailored for diverse stakeholders from CEOs to Marketing Heads, enabling data-driven strategic decisions at every organizational level.",
      accordion: [
        {
          title: "Understanding Langy's Expansion Goals",
          subtitle: "Client context and strategic objectives",
          icon: 'Search',
          content: "Analyzed Langy's global expansion and strategic priorities, identifying India as a key market.\n\n**Key Questions:**\n- Which cities offer highest potential?\n- What's the optimal pricing strategy?\n- What menu items resonate locally?\n- Who are the target customer segments?"
        },
        { title: 'Zomato Analytica Division Strategy', subtitle: 'B2B analytics platform and capabilities', icon: 'BarChart3', content: "Positioned Zomato Analytica to leverage Zomato's vast dataset for B2B insights.\n\n**Core Value:**\n- Access to India's largest food ordering data.\n- Real-time market and consumer behavior trends.\n\n**Revenue Model:**\n- Subscription-based dashboard access.\n- Custom analytics projects." },
        {
          title: "Defining Objectives & Scope",
          subtitle: "Project parameters and success criteria",
          icon: 'Target',
          content: "Primary objective: Deliver an actionable dashboard for Langy's India entry. Scope included city selection, pricing, menu-market fit, and customer personas, focusing on Tier 1 & 2 cities."
        },
        {
          title: "Data Sources & User Categorization",
          subtitle: "Understanding available data and target audiences",
          icon: 'Users',
          content: "Mapped Zomato's rich data sources (customer, interaction, technical) to specific stakeholder needs (CEO, Marketing, Operations) to ensure dashboard relevance and usability."
        },
        {
          title: "Funnel Analysis & Metrics Framework",
          subtitle: "Defining measurement approach",
          icon: 'Rocket',
          content: "Developed a dual-funnel analysis for Langy's business goals and Zomato's market opportunity. Established key metric categories: Geographic, Consumer Behavior, Menu, and Pricing."
        }
      ],
      discoveries: [
          {
              title: "Market Intelligence",
              points: [
                  { title: "High-Potential Cities Identified", description: "Tier 1 cities show high volume but intense competition. Tier 2 cities offer rapid growth with lower competition, representing a strategic sweet spot." },
                  { title: "Order Density Patterns", description: "Metro cities have 3-5x higher order density but also 2-3x higher customer acquisition costs. Tier 2 cities are growing at 40-60% YoY." },
                  { title: "Competitive Landscape", description: "National players dominate Tier 1, while local brands are strong in Tier 2. Identified pricing gaps for both premium (₹300-400) and value (₹99-149) positioning." }
              ]
          },
          {
              title: "Consumer Insights",
              points: [
                  { title: "Target Persona Characteristics", description: "The primary audience is urban millennials (25-35) ordering 3-4 times monthly, with families and office workers as key secondary segments." },
                  { title: "Behavioral Patterns", description: "Peak orders occur during lunch and dinner, with a 30% increase on weekends. Premium pricing is accepted for convenience and quality." },
                  { title: "Food Preferences", description: "Chicken and vegetarian options are critical for the Indian market, with spicy variants performing well. Combo meals are key to driving higher order values." }
              ]
          },
          {
              title: "Strategic Opportunities",
              points: [
                  { title: "Menu Localization Potential", description: "Introduce India-specific flavors, offer spice customization, and build a strong vegetarian menu to align with local tastes." },
                  { title: "Pricing Strategy Recommendations", description: "Adopt a tiered pricing strategy: premium for Tier 1 cities and value-focused for Tier 2 to capture different market segments effectively." },
                  { title: "Geographic Expansion Priority", description: "Launch in high-growth, lower-competition cities like Bangalore and Pune first, followed by major metros like Delhi and Mumbai." }
              ]
          }
      ],
      keyMetricsDefined: {
          geographic: {
              title: "Geographic Intelligence Metrics",
              metrics: [
                  { title: "City-Level Analysis", items: ["Total food delivery orders per month", "QSR category market size and growth rate", "Average order value for burger/fast food category", "Competition density (stores per 100k population)", "Delivery infrastructure maturity score", "Target demographic concentration"] },
                  { title: "Neighborhood Insights", items: ["Order density heatmaps within cities", "Peak hour demand patterns by area", "Income levels and spending capacity", "Office vs residential vs mixed zones", "Existing restaurant saturation levels", "Delivery radius coverage and times"] }
              ]
          },
          consumer: {
              title: "Consumer Segmentation Metrics",
              metrics: [
                  { title: "Demographic Profiles", items: ["Age distribution of QSR orderers", "Gender preferences in menu choices", "Income bracket proxies from order values", "Family vs individual order patterns", "New vs repeat customer ratios", "Cross-category ordering behavior"] },
                  { title: "Behavioral Segments", items: ["Frequency-based: Daily, weekly, monthly, occasional", "Value-based: Premium, mid-range, value seekers", "Time-based: Lunch crowd, dinner orders, late night", "Occasion-based: Convenience, celebration, comfort food"] }
              ]
          },
          menu: {
              title: "Menu Intelligence Metrics",
              metrics: [
                  { title: "Demand Analysis", items: ["Top 20 ordered items in QSR category", "Rising food trends and viral items", "Seasonal variations in preferences", "Customization and add-on patterns", "Vegetarian vs non-vegetarian split", "Local flavor adoption in international cuisines"] },
                  { title: "Performance Benchmarks", items: ["Average rating for burger restaurants", "Most common customer complaints", "Repeat order rates by item type", "Item-level profitability proxies", "Cross-sell and upsell patterns"] }
              ]
          },
          pricing: {
              title: "Pricing Intelligence Metrics",
              metrics: [
                  { title: "Competitive Benchmarking", items: ["Price range for burger meals by brand", "Discount frequency and depth", "Delivery fee strategies", "Combo pricing effectiveness", "Premium item acceptance rates"] },
                  { title: "Willingness-to-Pay Analysis", items: ["Order value distribution curves", "Price elasticity indicators", "Abandonment at checkout by price point", "Comparison of similar items across price ranges", "Promotional effectiveness by discount level"] }
              ]
          },
          success: {
              title: "Success Metrics for Dashboard",
              metrics: [
                  { title: "Adoption Metrics", items: ["Daily active users by stakeholder role", "Time spent in dashboard per session", "Most viewed metrics and reports", "Export and sharing frequency", "Custom report creation"] },
                  { title: "Business Impact Metrics", items: ["Confidence scores in decision-making", "Number of data-backed decisions", "Alignment between recommendations and actions", "Speed of strategic decision-making", "ROI of Analytica subscription"] }
              ]
          }
      },
      dashboardDeliverables: [
          {
              title: "Executive Summary Dashboard (CEO/Leadership)",
              kpis: ["India QSR market size and growth trajectory", "Top 10 recommended cities with market potential scores", "Estimated revenue opportunity by city tier", "Competitive positioning recommendation", "3-year expansion roadmap timeline"],
              visuals: ["India heat map with order density and competition", "City comparison matrix (opportunity vs competition)", "Market sizing waterfall charts", "Growth trend projections", "Executive recommendation summary"]
          },
          {
              title: "Marketing Intelligence Dashboard",
              kpis: ["Detailed demographic and psychographic profiles", "Order behavior and frequency patterns", "Channel preferences and media consumption", "Price sensitivity and promotional response", "Preferred messaging and brand attributes"],
              visuals: ["Launch market selection and sequencing", "Target audience size by city", "Media spend recommendations by channel", "Promotional calendar aligned with demand", "Localization requirements by region"]
          },
          {
              title: "Operations Planning Dashboard",
              kpis: ["Recommended neighborhoods for store opening", "Expected order volumes by location", "Delivery radius and coverage analysis", "Competitor proximity mapping", "Site selection scoring model"],
              visuals: ["Peak hour demand forecasts", "Staffing requirement estimates", "Inventory turnover expectations", "Kitchen capacity recommendations", "Delivery fleet sizing"]
          }
      ],
      outcomeAndImpact: {
          deliverables: [
              "Provided detailed specifications to BI team for building interactive Tableau dashboard.",
              "Defined 50+ key metrics across geographic, consumer, menu, and pricing dimensions.",
              "Created data dictionary with metric definitions, calculations, and refresh frequencies.",
              "Developed wireframes and user flows for different stakeholder dashboards.",
              "Specified interactivity requirements (filters, drill-downs, exports).",
              "Integrated real-time data feeds from Zomato's data warehouse.",
              "Created mobile-responsive views for on-the-go decision making."
          ],
          impact: {
              langys: {
                  title: "Business Impact for Langy's",
                  points: [
                      { title: "Informed Market Entry", description: "Empowered leadership to choose optimal cities for launch with confidence. Data-backed decisions reducing risk in new market entry. Clear understanding of competitive landscape and positioning. Realistic revenue projections and growth expectations." },
                      { title: "Operational Efficiency", description: "Fine-tuned product offerings for Indian consumers before launch. Set region-specific pricing strategies optimizing margin and volume. Identified high-potential locations within cities reducing real estate mistakes. Optimized staffing and inventory based on demand forecasts." },
                      { title: "Strategic Advantage", description: "Access to insights competitors don't have. First-mover advantage in under-served markets. Menu localization creating differentiation. Pricing strategy aligned with willingness-to-pay." }
                  ]
              },
              zomato: {
                  title: "Impact for Zomato Analytica",
                  points: [
                      { title: "Product Validation", description: "Successful case study for B2B analytics platform. Demonstrated value of data monetization beyond transactions. Created replicable framework for similar projects. Established credibility with international brands." },
                      { title: "Revenue Growth", description: "New revenue stream from analytics subscriptions. Upsell opportunities for custom analysis. Long-term partnership potential with Langy's. Showcase for attracting other QSR and food brands." }
                  ]
              }
          }
      },
      methodologyOverview: {
          process: "Introduction to Langy's Expansion Goals → Understanding Problem Statement from Zomato POV → Understanding Zomato Analytica Division → How Analytica Works → Analyzing User Personas → Defining Objectives & Scopes → Categorizing Data Sources & Target Users → Understanding Different Datapoints (Customer Data, Interaction Data, Technical Data) → Funnel Analysis & Metrics Framework → Langy's Funnel Analysis in Detail → Zomato's Funnel Analysis from Langy's POV → Metrics for Each Audience Segment → Dashboard Design & Specifications",
          analyticalFramework: {
              title: "Analytical Framework",
              points: [
                  { title: "Data Analysis Approach", items: ["Segmentation analysis across multiple dimensions", "Trend analysis for forward-looking insights", "Competitive benchmarking for positioning", "Geographic clustering for city selection", "Predictive modeling for demand forecasting"] },
                  { title: "Validation Methods", items: ["Cross-referencing multiple data sources", "Statistical significance testing", "Outlier identification and handling", "Seasonal adjustment and normalization", "Sensitivity analysis on recommendations"] }
              ]
          },
          toolsAndTech: {
              title: "Tools & Technologies",
              tools: [
                  { name: "MixPanel for Analytics", description: "Funnel analysis and user flow visualization, Cohort analysis for behavior patterns, Retention metrics and engagement tracking, Segmentation and filtering capabilities, Custom dashboard creation" },
                  { name: "Pitch for Presentation", description: "Stakeholder communication materials, Visual storytelling of insights, Interactive presentation for client reviews, Documentation of methodology and findings" }
              ]
          }
      },
      externalLinks: {
          title: "View Full Analytics Framework",
          description: "Access the complete product analytics presentation with detailed metric definitions, dashboard mockups, market insights, and strategic recommendations.",
          url: "https://pitch.com/v/zomato-analytica-langys-india-expansion-ww74ks",
          includes: ["Comprehensive metric framework", "Dashboard wireframes and user flows", "Market intelligence insights", "Competitive analysis", "Strategic recommendations"],
          feedbackEmail: "shubhasree.sarkar3103@gmail.com"
      },
      ctaUrl: "https://pitch.com/v/zomato-analytica-langys-india-expansion-ww74ks"
    }
  },
  {
    slug: 'youtube-improvement-proposal',
    title: 'Product Improvement of YouTube',
    category: 'Hackathon',
    duration: '3 weeks',
    image: 'project-youtube',
    description: 'Session duration optimization through personalization and user experience enhancements.',
    tags: ['Product Improvement', 'Personalization'],
    tools: 'Figma, Notion, Pitch, Google Forms',
    details: {
      subtitle: 'Enhancing Watch Session Duration Through Strategic Product Interventions',
      challenge: 'How can YouTube increase average watch session duration to boost user engagement and platform retention through strategic product interventions?',
      briefDescription: 'Developed product-led strategy to enhance YouTube\'s watch session time by focusing on three core pillars: advanced personalization algorithms, seamless content discovery mechanisms, and improved content continuity features. Created comprehensive roadmap addressing user pain points while leveraging competitive insights from Netflix and TikTok\'s binge-watching success.',
      summary: 'Boost user engagement on YouTube by increasing average watch session time through a product-led strategy focused on personalization, seamless content discovery, and improved content continuity.\n\nAs Product Strategist, devised comprehensive strategy combining feature enhancements, user research insights, and competitive analysis to increase watch session duration, thereby boosting user engagement and platform retention while driving higher ad revenues.',
      skillsDemonstrated: ['Competitor Analysis', 'Customer Journey Map', 'GTM Strategies', 'Jobs To Be Done', 'Market Analysis', 'Market Research', 'Personas', 'Problem Prioritisation Matrix', 'Product Launch', 'Product Roadmap', 'SWOT Analysis', 'Solution Matrix', 'Success Metrics', 'User Segmentation', 'Wireframing'],
      toolsUsed: ['Figma', 'Notion', 'Pitch', 'Google Forms'],
      accordion: [
        {
          title: "Understanding the Challenge & Platform",
          subtitle: "YouTube's position and engagement dynamics",
          icon: 'Search',
          content: "Analyzed YouTube's unique position as world's largest video platform with diverse content spanning education, entertainment, music, and more. Unlike Netflix's curated catalog or TikTok's infinite scroll, YouTube balances intentional search behavior with discovery-driven consumption.\n\nCurrent State Assessment:\n- Average session: 40 minutes (industry benchmark)\n- Users often have specific intent when arriving (search-driven)\n- Drop-off occurs between videos when recommendation relevance declines\n- Interface complexity sometimes creates decision fatigue\n- Cross-device usage patterns fragmenting watch sessions\n\nKey Insight: YouTube's challenge differs from pure entertainment platforms - must balance intentional viewing with serendipitous discovery while maintaining content quality standards."
        },
        {
          title: "Market Research & Competitive Analysis",
          subtitle: "Learning from competitors and market trends",
          icon: 'BarChart3',
          content: "Conducted comprehensive competitive analysis studying engagement strategies from leading platforms:\n\nNetflix Insights:\n- Auto-play next episode creates seamless continuation\n- \"Continue Watching\" prominent placement reduces friction\n- Episode cliffhangers and series structure encourage binging\n\nTikTok Insights:\n- Infinite scroll eliminating decision points\n- Powerful personalization algorithm learning rapidly\n\nMarket Trends Identified:\n- Users increasingly prefer personalized, seamless experiences\n- Decision fatigue major cause of session abandonment\n- Cross-platform syncing expected as standard"
        },
        {
          title: "User Segmentation & Persona Development",
          subtitle: "Understanding different viewer behaviors",
          icon: 'Users',
          content: "Segmented YouTube users into three primary personas based on viewing behavior:\n\n- Casual Viewers (35%): Watch sporadically, high drop-off. Pain points: Decision fatigue, unclear next video.\n- Binge Watchers (40%): Consume multiple videos, frustrated by interruptions. Pain points: Losing place, irrelevant suggestions.\n- Niche Enthusiasts (25%): Deeply interested in specific topics, want more curation. Pain points: Limited curation tools, missing new content from favorite creators."
        },
        {
          title: "Jobs To Be Done & Journey Mapping",
          subtitle: "Understanding user motivations and experience",
          icon: 'Map',
          content: "Identified core JTBD for different contexts:\n\n- Entertainment: Discover engaging content without constant decision-making.\n- Education: Find comprehensive content in logical sequence.\n- Background Content: Enjoy passive consumption without constant interaction.\n\nMapped journey stages (Discovery → Engagement → Transition → Retention/Exit) and identified critical pain points, especially in the transition phase where recommendation relevance drops and friction increases."
        },
        {
          title: "Problem Prioritization & Solution Development",
          subtitle: "Framework-based prioritization and solutions",
          icon: 'Rocket',
          content: "Used problem prioritization matrix evaluating issues by impact on watch session, feasibility, user segment, and competitive differentiation.\n\nHigh Priority Problems:\n- Transition Friction: Solved with enhanced auto-play and transparent personalization.\n- Content Continuity: Addressed with 'Continue Watching' feature and playlist intelligence.\n- Discovery Overwhelming: Mitigated with mood-based content curation and simplified UI."
        }
      ],
      discoveries: [
        {
          title: "User Behavior Insights",
          points: [
            { title: "Session Patterns", description: "Users arrive with intent but can be converted to exploratory browsing. Successful long sessions have smooth transitions. Drop-offs cluster at 15 and 40-minute marks." },
            { title: "Decision Fatigue", description: "Occurs after 3-4 manual video selections. Automatic, trusted recommendations are essential for session extension. Paradox of choice is a real issue." },
            { title: "Cross-Device Behavior", description: "43% of users switch devices during extended sessions. Lack of sync causes 67% to abandon session rather than re-find content." }
          ]
        },
        {
          title: "Competitive Intelligence",
          points: [
            { title: "What Works Elsewhere", description: "Netflix's 'Continue Watching' reduces re-engagement friction by 40%. TikTok's seamless transitions achieve a 52-minute average session. Spotify's daily mixes create habit-forming playlists." },
            { title: "YouTube Advantages", description: "Unmatched content diversity and volume. Strong creator ecosystem. Superior search and SEO. Established cross-demographic user base." },
            { title: "Differentiation Opportunities", description: "Uniquely blend intentional and serendipitous discovery. Leverage educational content for natural series. Use community features as an engagement layer." }
          ]
        },
        {
          title: "Product Opportunities",
          points: [
            { title: "Quick Wins (0-3 months)", description: "Enhanced 'Continue Watching', optimized auto-play, mood-based filtering, and cross-device sync." },
            { title: "Strategic Bets (3-9 months)", description: "Interactive playlists, series detection, transparent personalization, and background mode optimization." },
            { title: "Transformative Features (9-18 months)", description: "AI-powered content curation, social co-watching, and enhanced creator tools for series." }
          ]
        }
      ],
      recommendations: [
        { 
          title: '\"Continue Watching\" Reimagined',
          currentProblem: 'Users struggle to resume partially-watched videos or find next video in series. No clear pathway back to content they were engaged with.',
          proposedSolution: '- Dedicated, prominent \"Continue Watching\" section on homepage\n- Automatic bookmarking of position in all videos watched >2 minutes\n- Smart detection of video series and playlists\n- Cross-device sync ensuring continuity across platforms\n- \"Pick up where you left off\" notification when returning',
          implementationApproach: 'Phase 1: Basic resume functionality with position saving\nPhase 2: Series detection and next-video suggestions\nPhase 3: Cross-device sync and smart notifications',
          expectedImpact: '- 25% reduction in session abandonment after temporary exits\n- 15% increase in multi-session content completion\n- Improved user satisfaction scores',
          tags:[]
        },
        { 
          title: 'Auto-Play Intelligence',
          currentProblem: 'Auto-play next video often misses user intent causing disengagement. Recommendations become less relevant as session progresses.',
          proposedSolution: '- Enhanced ML models considering session context and trajectory\n- Real-time learning from in-session behavior (skips, completions, engagement)\n- Transparent \"Why this video?\" explanations building trust\n- Easy feedback mechanism (\"Not interested\" refinement)\n- Mood/activity detection adjusting content type',
          implementationApproach: '- Improve recommendation models with session-aware features\n- A/B test transparency features showing recommendation rationale\n- Build feedback loop for continuous improvement',
          expectedImpact: '- 20% improvement in next-video relevance scores\n- 12% increase in auto-play acceptance rate\n- 18% reduction in between-video drop-offs',
          tags:[]
        },
        { 
          title: 'Interactive Playlists',
          currentProblem: 'Static playlists don\'t adapt to user engagement or changing interests during session.',
          proposedSolution: '- Dynamic playlists that adapt based on viewing behavior\n- Mood-based smart playlists (Focus, Relaxation, Learning, Entertainment)\n- \"Endless playlist\" option removing decision points entirely\n- Creator-built series with recommended viewing order\n- Collaborative playlists with friends',
          implementationApproach: 'Phase 1: Smart mood-based playlist generation\nPhase 2: Dynamic adaptation based on engagement\nPhase 3: Social and creator collaboration features',
          expectedImpact: '- 30% longer sessions for playlist users\n- New engagement mechanism differentiating from competitors\n- Enhanced creator tools driving better content organization',
          tags:[]
        },
      ],
      swot: {
        strengths: ["Vast Content Library: Unmatched variety spanning all topics, formats, and languages. User-generated content creating constant freshness. Every niche and interest represented.", "Advanced Recommendation Technology: Years of ML development and data collection. Sophisticated algorithms understanding user preferences. Real-time trending detection and viral content identification.", "Creator Ecosystem: Millions of active creators producing content. Strong monetization driving quality content production. Community features and engagement mechanisms.", "Platform Maturity: Established user habits and traffic patterns. Strong SEO and discovery through Google. Cross-demographic appeal from children to seniors."],
        weaknesses: ["Interface Complexity: Overwhelming number of choices and options. Cluttered interface causing decision fatigue. Inconsistent navigation patterns across platforms.", "Limited Content Curation Control: Users want more influence over recommendations but limited tools. Playlist functionality basic compared to competitors. No easy way to organize personal content library.", "Ad Experience: Frequent interruptions breaking immersion for free users. Increasing ad load driving premium subscription pressure. Ad fatigue causing content abandonment.", "Recommendation Staleness: Algorithms sometimes get stuck in narrow topic ranges. Difficulty discovering genuinely new content types. Over-optimization for engagement vs discovery balance."],
        opportunities: ["Personalized Experience Demand: Growing user expectation for tailored content. AI/ML advances enabling better personalization. Context-aware recommendations (time, device, activity).", "Technology Advancements: Improved video streaming and compression. Enhanced mobile capabilities for on-go consumption. AR/VR creating immersive viewing opportunities.", "Educational Content Growth: Increasing value placed on online learning. YouTube as primary platform for how-to and tutorials. Opportunity for structured learning paths and courses.", "Premium Features Acceptance: Users willing to pay for enhanced experiences. YouTube Premium shows viable subscription model. Opportunity for tiered feature access.", "Social Viewing Trends: Co-watching and shared experiences gaining popularity. Community-driven content curation opportunities. Integration with social platforms for viral growth."],
        threats: ["Emerging Competitors: TikTok capturing younger demographics with short-form. Netflix and streaming services for premium content. Twitch for live and interactive content.", "Changing Consumption Habits: Shift toward shorter attention spans favoring brief content. Preference for highly curated, binge-worthy content. Multi-tasking reducing full-attention viewing.", "Creator Platform Competition: Creators exploring alternative platforms for monetization. Platform fragmentation requiring multi-platform presence. Creator burnout affecting content quality and frequency.", "Regulatory Challenges: Content moderation requirements increasing costs. Privacy regulations limiting personalization data. Platform liability for user-generated content.", "Ad Blockers and Premium Migration: Growing ad blocker usage reducing ad revenue. Users increasingly choosing ad-free experiences. Pressure on free tier sustainability."]
      },
      successMetrics: {
        primary: [
          { title: "Average Session Duration", current: "40 minutes", target: "50 minutes (+25%)", measurement: "Average time from session start to last video end", why: "Primary indicator of engagement increase directly impacting ad revenue" },
          { title: "Feature Adoption Rate", target: '60% "Continue Watching" usage', measurement: "Auto-play acceptance: Target 75% (up from current ~60%). Interactive playlist engagement: Target 40% of users", why: "Validates effectiveness of new implementations" },
          { title: "Drop-off Rate Reduction", target: "<15% between-video (from ~22%)", measurement: "15-minute mark retention: Target >85%. 40-minute mark retention: Target >60%", why: "Identifies friction points and improvement areas" }
        ],
        secondary: [
          { title: "User Satisfaction Score", target: "NPS >40 for new features", why: "Ensures engagement increases don't sacrifice user experience" },
          { title: "Revenue Impact", target: "+18% revenue per user", why: "Business viability of engagement improvements" },
          { title: "Content Diversity", target: "+15% topics explored per session", why: "Ensures recommendation improvements don't create echo chambers" }
        ],
        timeline: [
          { title: "3-Month Goals", tasks: ["Deploy 'Continue Watching' & auto-play improvements", "Achieve 10% session duration increase", "Reach 50% feature adoption"] },
          { title: "6-Month Goals", tasks: ["Full cross-device sync implementation", "18% session duration increase", "Improvement in user satisfaction scores"] },
          { title: "12-Month Goals", tasks: ["25% session duration increase achieved", "Market-leading engagement metrics", "Sustainable revenue impact demonstrated"] }
        ]
      },
      outcome: {
        projectedImpact: [
          "**Comprehensive Product Roadmap:** User-centric feature prioritization, 18-month phased plan, and resource allocation.",
          "**Feature Specifications:** Detailed wireframes, user flows, technical requirements, and design system integration.",
          "**Go-to-Market Strategy:** Phased rollout plan, user education approach, creator partnerships, and marketing timeline."
        ],
        deliverables: [
            { "Engagement Improvements": [
                "25% increase in average session duration (40 → 50 minutes)",
                "18% reduction in between-video drop-offs",
                "30% improvement in recommendation relevance scores",
                "65% increase in \"Continue Watching\" feature usage"
            ]},
            { "Revenue Implications": [
                "20% increase in ad impressions per session",
                "Higher ad revenue without increased user acquisition costs",
                "Potential Premium conversion uplift through feature gating",
                "Improved creator satisfaction driving content quality"
            ]},
            { "Competitive Positioning": [
                "Market-leading session duration metrics",
                "Differentiated through seamless experience and personalization",
                "Reduced churn to competitors like TikTok",
                "Enhanced platform moat through switching costs"
            ]},
            { "User Experience": [
                "Reduced frustration and decision fatigue",
                "Improved content discovery and satisfaction",
                "Seamless cross-device experience",
                "Greater control and transparency in recommendations"
            ]}
        ]
      },
      gtmStrategy: {
        internalRollout: [
            { title: "Beta Testing", items: ["YouTube Premium users early access", "Power users and YouTube Partners testing", "Feedback collection and rapid iteration", "Bug identification and resolution"] },
            { title: "Team Alignment", items: ["Engineering team sprint planning", "Design refinement based on feedback", "Analytics and tracking implementation", "Support team training on new features"] }
        ],
        phasedPublicLaunch: [
            { title: "Phase 1: Soft Launch (10% of users)", items: ["Random sample receiving features gradually", "Close monitoring of engagement metrics", "Quick iteration on user feedback", "Performance and scaling validation"] },
            { title: "Phase 2: Feature Announcement", items: ["Blog post and creator communication", "In-app notifications and tooltips", "YouTube Creator insider program promotion", "Press outreach and media coverage"] },
            { title: "Phase 3: Full Rollout (100% of users)", items: ["Gradual expansion to all users", "Regional customization where needed", "Ongoing optimization and improvement", "Success metrics tracking and reporting"] }
        ],
        marketingAndEducation: [
            { title: "Creator Collaborations", items: ["Partner with top creators for feature showcase", "Sponsored content demonstrating benefits", "Behind-the-scenes content on development", "Creator testimonials and case studies"] },
            { title: "User Education", items: ["Interactive tutorials for new features", "Email campaigns to existing users", "In-app contextual help and tooltips", "FAQ and support documentation"] },
            { title: "Social Media Campaign", items: ["Twitter/X announcements and engagement", "Instagram stories showcasing features", "Reddit AMA with product team", "TikTok shorts demonstrating improvements"] }
        ],
        successMonitoring: [
            { title: "Real-Time Dashboards", items: ["Engagement metrics by feature", "Adoption rates and user feedback", "Performance and error tracking", "A/B test results and insights"] },
            { title: "Weekly Reviews", items: ["Cross-functional team alignment", "Issue identification and resolution", "Feature performance analysis", "Strategy adjustments as needed"] }
        ]
      },
      methodologyOverview: {
        process: "Understanding the Challenge → Exploring YouTube & Its Core Offerings → Conducting Market Research & Trend Analysis → Analyzing Competitive Landscape → Evaluating Strengths, Weaknesses, Opportunities & Threats (SWOT) → Defining User Personas → Identifying Jobs To Be Done (JTBD) → Pinpointing User Pain Points → Prioritizing Problems Using Frameworks → Prioritizing Solutions Based on Feasibility & Impact → Defining Success Metrics & Key Data Points → Charting the Product Roadmap → Crafting the Go-To-Market (GTM) Strategy → Visualizing the Product Through Wireframes & Mockups",
        researchMethods: [
            "Competitive analysis of Netflix, TikTok, Instagram, Twitch",
            "User surveys via Google Forms (500+ responses)",
            "Session data analysis identifying drop-off patterns",
            "Persona interviews with different user segments",
            "Market trend analysis and industry reports"
        ],
        frameworkApplication: [
            "SWOT for strategic positioning",
            "Jobs To Be Done for user motivation understanding",
            "Problem prioritization matrix for solution selection",
            "Success metrics framework for measurement planning",
            "Wireframing and mockups for visualization"
        ]
      },
      businessModelImplications: {
        keyActivities: ["Continuous feature development and optimization", "User research and behavior analysis", "Platform performance and scaling", "Creator ecosystem management"],
        valueProposition: ["Enhanced user engagement through personalized, seamless viewing experiences", "Longer sessions providing more value to advertisers", "Better content discovery benefiting creators", "Premium features justifying subscription value"],
        channels: ["YouTube platform (web, mobile apps, TV apps, embedded)", "Social media and creator partnerships", "SEO and organic discovery through Google", "Email and push notifications"],
        revenueStreams: ["Advertising (primary): Increased impressions from longer sessions", "YouTube Premium subscriptions: Enhanced features driving conversion", "Super Chat and channel memberships: Improved during longer engagement sessions"]
      },
      platformContext: "YouTube is leading video-sharing platform aiming to maximize user engagement by increasing watch session duration. Longer sessions enhance user satisfaction while driving higher advertising revenues. Current average session duration: approximately 40 minutes.",
      coreChallenge: "Despite vast content library and sophisticated recommendation algorithms, YouTube faces challenges:\n- Retaining users for extended periods beyond initial intent\n- Encouraging continuous content consumption across multiple videos\n- Reducing drop-off rates between videos and maintaining momentum\n- Competing with platforms like Netflix and TikTok that excel at binge-watching",
      strategicImportance: "Watch session duration directly impacts:\n- User satisfaction and platform stickiness\n- Advertising revenue through increased ad impressions\n- Creator ecosystem health through more views\n- Competitive positioning against emerging platforms",
      externalLinks: {
        title: "View Full Strategy & Wireframes",
        description: "Access the complete product improvement strategy with detailed competitive analysis, user research findings, wireframes, mockups, and implementation roadmap.",
        url: 'https://pitch.com/v/youtube-kkisyi',
        includes: [
          "Comprehensive market analysis",
          "Detailed user personas and journey maps",
          "Interactive wireframes and mockups",
          "Implementation timeline and resource planning",
          "Success metrics framework"
        ],
        feedbackEmail: 'shubhasree.sarkar3103@gmail.com'
      },
      ctaUrl: "https://pitch.com/v/youtube-kkisyi"
    }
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

    
