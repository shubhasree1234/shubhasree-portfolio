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
        { title: 'Target User Segmentation', subtitle: 'Identifying and categorizing key user personas', icon: 'Users', content: "Identified three primary user segments:\n\nThe Solo Hustler - Freelancers and consultants scaling their personal brand on LinkedIn\n\nThe Scrappy Founder - Micro SME leaders looking to drive inbound leads without large marketing budgets\n\nThe Content Newbie - Creators experimenting with LinkedIn influence who lack content strategy expertise\n\nEach persona mapped across pain points, goals, content habits, and pricing sensitivity to inform GTM tactics." },
        { title: 'Consumer Journey Mapping', subtitle: 'End-to-end user experience and friction points', icon: 'Map', content: "Mapped complete user journey across five stages: Discovery → Trial → Engagement → Conversion → Referral\n\nIdentified critical pain points:\n- Friction at first content generation experience causing drop-offs\n- Limited post-trial conversion indicating unclear value proposition\n- Lack of perceived differentiation from competitors\n- No clear upgrade path or pricing flexibility\n\nThese insights drove product roadmap and pricing strategy recommendations." },
        { title: 'GTM Strategy Development', subtitle: 'Comprehensive go-to-market playbook', icon: 'Rocket', content: "Developed multi-faceted GTM strategy including:\n\nProduct Roadmap:\n- Introduction of \"Creator Starter Plan\" at ₹299/month for low-commitment entry\n- A/B testing of onboarding nudges based on persona behavior\n- Launch of LinkedIn Creator Challenge to drive viral content and engagement\n\nPricing Strategy:\n- Shifted from flat ₹7,500/year pricing to tiered model\n- Solo Starter: ₹299/month for freelancers\n- Pro+ SME Access: ₹7,500/year for businesses\n- Added monthly billing option for frictionless entry\n\nMarketing Strategy:\n- Creator-led webinars showcasing platform capabilities\n- Referral rewards program with community badges\n- LinkedIn growth loop leveraging viral carousel templates\n\nSales Strategy:\n- Education-first approach versus direct selling\n- Targeted re-engagement for trial drop-offs\n- Email flows segmented by persona behavior patterns" },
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
        { title: "Problem Prioritization & Insights", subtitle: "Synthesizing research into actionable insights", icon: 'Rocket', content: "Bucketed identified problems into four key themes:\n\nSpeech-to-Text Accuracy\n- Accents and technical jargon poorly recognized\n- Background noise causing transcription errors\n- Multiple speakers creating confusion\n\nContextual Relevance\n- AI generates everything, not what matters\n- Lack of intelligent filtering and summarization\n- Missing ability to highlight action items automatically\n\nCognitive Load Reduction\n- Too much information to process post-meeting\n- Unclear organization making retrieval difficult\n- No smart categorization or tagging\n\nSeamless Post-Meeting Workflows\n- Poor integration with existing tools (Notion, Slack, etc.)\n- Manual export and organization required\n- Lack of searchability and cross-referencing\n\nPrioritization Framework:\n- Used Impact vs Effort matrix for quick wins identification\n- Applied RICE framework (Reach, Impact, Confidence, Effort) for strategic prioritization\n- Created compelling narrative: “From note overload → to focus-first meetings → to intelligent, contextualized summaries”" }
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

    