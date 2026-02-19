import { TraitCategory } from "@/types/assessment";

export interface CareerSuggestion {
  title: string;
  description: string;
  /**
   * AI resistance level: Low (1) to High (5)
   * 1: Highly automatable
   * 5: Difficult to automate, requires human judgment/creativity
   */
  aiResistance: number;
}

export interface TraitCareer {
  careers: CareerSuggestion[];
  careerAdvice: string;
}

type TraitCareers = {
  [key in TraitCategory]: TraitCareer;
};

export const traitCareers: TraitCareers = {
  MindStyles: {
    careers: [
      {
        title: "Chief Innovation Officer",
        description: "Lead corporate innovation strategies and drive digital transformation initiatives",
        aiResistance: 5
      },
      {
        title: "AI Ethics Officer",
        description: "Oversee ethical AI implementation and ensure responsible AI development",
        aiResistance: 5
      },
      {
        title: "Quantum Algorithm Developer",
        description: "Develop cutting-edge quantum computing algorithms for complex problem-solving",
        aiResistance: 5
      },
      {
        title: "Space Tourism Director",
        description: "Lead commercial space travel initiatives and develop space tourism strategies",
        aiResistance: 5
      },
      {
        title: "Research Scientist (Biotech/Pharma)",
        description: "Conduct groundbreaking research in biotechnology or pharmaceutical development",
        aiResistance: 5
      },
      {
        title: "Behavioral Economist",
        description: "Study how psychological factors influence economic decisions and market trends",
        aiResistance: 5
      },
      {
        title: "Corporate Strategist",
        description: "Develop long-term growth strategies for multinational corporations",
        aiResistance: 5
      },
      {
        title: "Venture Capital Partner",
        description: "Identify and invest in high-potential startups and innovative technologies",
        aiResistance: 5
      },
      {
        title: "Management Consultant (Strategy)",
        description: "Advise top executives on critical business decisions and market opportunities",
        aiResistance: 5
      },
      {
        title: "AI Ethics Consultant",
        description: "Develop ethical frameworks for artificial intelligence implementation",
        aiResistance: 5
      },
      {
        title: "Quantum Computing Researcher",
        description: "Pioneer next-generation computing technologies at research institutions or tech firms",
        aiResistance: 5
      },
      {
        title: "Space Industry Strategist",
        description: "Develop business strategies for commercial space exploration and technology",
        aiResistance: 5
      },
      {
        title: "Neuroscience Entrepreneur",
        description: "Found or lead companies developing brain-computer interfaces or neurotechnology",
        aiResistance: 5
      },
      {
        title: "Climate Strategy Director",
        description: "Lead corporate sustainability initiatives and climate change mitigation strategies",
        aiResistance: 5
      },
      {
        title: "Pharmaceutical Research Director",
        description: "Oversee drug discovery and development programs",
        aiResistance: 5
      },
      {
        title: "Product Manager (Tech)",
        description: "Lead product development and strategy for technology companies",
        aiResistance: 5
      },
      {
        title: "Data Science Director",
        description: "Lead data science teams to derive insights and drive business decisions",
        aiResistance: 5
      },
      {
        title: "UX Research Director",
        description: "Oversee user experience research and strategy",
        aiResistance: 5
      },
      {
        title: "Business Development Director (Tech)",
        description: "Identify and develop new business opportunities in the technology sector",
        aiResistance: 5
      },
      {
        title: "Innovation Strategist",
        description: "Develop and implement innovation strategies for organizations",
        aiResistance: 5
      },
      {
        title: "Technology Transfer Director",
        description: "Facilitate the transfer of research findings to commercial applications",
        aiResistance: 5
      },
      {
        title: "Corporate Development Director",
        description: "Lead mergers, acquisitions, and strategic partnerships",
        aiResistance: 5
      },
      {
        title: "Market Research Director",
        description: "Oversee market research and competitive analysis",
        aiResistance: 5
      }
    ],
    careerAdvice: "Your curiosity and openness to new experiences make you well-suited for careers that involve learning, innovation, and adapting to change. Consider roles that allow you to explore new ideas and approaches."
  },
  WorkHabits: {
    careers: [
      {
        title: "Chief Financial Officer (CFO)",
        description: "Oversee all financial operations and strategy for major corporations",
        aiResistance: 5
      },
      {
        title: "Forensic Accounting Director",
        description: "Lead investigations into complex financial crimes and corporate fraud",
        aiResistance: 5
      },
      {
        title: "Chief Risk Officer (CRO)",
        description: "Develop and implement comprehensive risk management strategies",
        aiResistance: 5
      },
      {
        title: "Global Compliance Director",
        description: "Ensure multinational corporations comply with international regulations",
        aiResistance: 5
      },
      {
        title: "M&A Investment Banker",
        description: "Facilitate multi-million dollar corporate mergers and acquisitions",
        aiResistance: 5
      },
      {
        title: "Corporate Turnaround Specialist",
        description: "Lead struggling companies through financial restructuring and recovery",
        aiResistance: 5
      },
      {
        title: "Private Equity Partner",
        description: "Manage investment portfolios and drive value in acquired companies",
        aiResistance: 5
      },
      {
        title: "Chief Operating Officer (COO)",
        description: "Oversee daily operations and strategic initiatives of major corporations",
        aiResistance: 5
      },
      {
        title: "Management Consulting Partner",
        description: "Lead high-stakes consulting engagements for Fortune 500 companies",
        aiResistance: 5
      },
      {
        title: "Supply Chain Optimization Director",
        description: "Design and implement global supply chain strategies for efficiency",
        aiResistance: 5
      },
      {
        title: "Corporate Governance Expert",
        description: "Advise boards of directors on governance best practices and compliance",
        aiResistance: 5
      },
      {
        title: "Financial Compliance Director",
        description: "Ensure financial institutions adhere to complex regulatory requirements",
        aiResistance: 5
      },
      {
        title: "Chief Accounting Officer (CAO)",
        description: "Oversee all accounting operations and financial reporting",
        aiResistance: 5
      },
      {
        title: "Treasury Director",
        description: "Manage corporate treasury and financial risk",
        aiResistance: 5
      },
      {
        title: "Tax Director",
        description: "Lead tax planning and compliance for large organizations",
        aiResistance: 5
      },
      {
        title: "Internal Audit Director",
        description: "Oversee internal audit functions and risk management",
        aiResistance: 5
      },
      {
        title: "Financial Planning & Analysis Director",
        description: "Lead financial planning, budgeting, and analysis",
        aiResistance: 5
      },
      {
        title: "Investor Relations Director",
        description: "Manage relationships with investors and analysts",
        aiResistance: 5
      },
      {
        title: "Mergers & Acquisitions Director",
        description: "Lead M&A strategy and execution",
        aiResistance: 5
      },
      {
        title: "Corporate Development Director",
        description: "Lead strategic initiatives and business development",
        aiResistance: 5
      }
    ],
    careerAdvice: "Your strong work ethic and attention to detail make you ideal for careers that require reliability, organization, and careful planning. Look for roles where your dependability will be valued."
  },
  TeamSpirit: {
    careers: [
      {
        title: "Chief People Officer (CPO)",
        description: "Lead human resources strategy and organizational development for major corporations",
        aiResistance: 5
      },
      {
        title: "Executive Coach (C-Suite Level)",
        description: "Provide high-level leadership development for top executives and entrepreneurs",
        aiResistance: 5
      },
      {
        title: "Global Talent Acquisition Director",
        description: "Lead international recruitment strategies for Fortune 500 companies",
        aiResistance: 5
      },
      {
        title: "Organizational Psychologist",
        description: "Optimize workplace dynamics and employee performance in corporate settings",
        aiResistance: 5
      },
      {
        title: "Chief Diversity & Inclusion Officer",
        description: "Develop and implement D&I strategies for multinational organizations",
        aiResistance: 5
      },
      {
        title: "Corporate Culture Consultant",
        description: "Advise companies on building and maintaining positive workplace cultures",
        aiResistance: 5
      },
      {
        title: "Executive Search Consultant",
        description: "Recruit top-tier executives for leadership positions in major corporations",
        aiResistance: 5
      },
      {
        title: "Leadership Development Director",
        description: "Design and implement leadership training programs for high-potential employees",
        aiResistance: 5
      },
      {
        title: "Employee Relations Director",
        description: "Oversee workplace policies and mediate complex employee relations issues",
        aiResistance: 5
      },
      {
        title: "Corporate Social Responsibility (CSR) Director",
        description: "Develop and lead sustainability and social impact initiatives",
        aiResistance: 5
      },
      {
        title: "Executive Team Facilitator",
        description: "Guide C-suite teams through strategic planning and conflict resolution",
        aiResistance: 5
      },
      {
        title: "International HR Director",
        description: "Manage human resources strategy across multiple countries and cultures",
        aiResistance: 5
      },
      {
        title: "Chief Human Resources Officer (CHRO)",
        description: "Lead all aspects of human resources strategy and operations",
        aiResistance: 5
      },
      {
        title: "Talent Management Director",
        description: "Develop and implement talent management strategies",
        aiResistance: 5
      },
      {
        title: "Learning & Development Director",
        description: "Lead corporate learning and development initiatives",
        aiResistance: 5
      },
      {
        title: "Organizational Development Director",
        description: "Lead organizational development and change management",
        aiResistance: 5
      },
      {
        title: "Employee Experience Director",
        description: "Enhance employee experience and engagement",
        aiResistance: 5
      },
      {
        title: "Workforce Planning Director",
        description: "Lead strategic workforce planning and analytics",
        aiResistance: 5
      },
      {
        title: "HR Business Partner (Director Level)",
        description: "Partner with business leaders on HR strategy",
        aiResistance: 5
      },
      {
        title: "Compensation & Benefits Director",
        description: "Design and implement compensation and benefits programs",
        aiResistance: 5
      }
    ],
    careerAdvice: "Your ability to work well with others and understand different perspectives makes you excellent in people-oriented careers. Consider roles where collaboration and interpersonal skills are key."
  },
  StressManagement: {
    careers: [
      {
        title: "Trauma Surgeon (Specialist)",
        description: "Perform complex life-saving surgeries in high-stakes medical emergencies",
        aiResistance: 5
      },
      {
        title: "Crisis Management Director",
        description: "Lead corporate crisis response teams during major business disruptions",
        aiResistance: 5
      },
      {
        title: "Emergency Medicine Physician",
        description: "Provide critical care in hospital emergency departments",
        aiResistance: 5
      },
      {
        title: "Critical Care Flight Paramedic",
        description: "Deliver advanced medical care during emergency air transport",
        aiResistance: 5
      },
      {
        title: "Emergency Preparedness Director",
        description: "Develop disaster response plans for governments or large organizations",
        aiResistance: 5
      },
      {
        title: "Tactical Emergency Medical Specialist",
        description: "Provide medical support in high-risk law enforcement operations",
        aiResistance: 5
      },
      {
        title: "Corporate Security Director",
        description: "Oversee security operations and crisis response for multinational companies",
        aiResistance: 5
      },
      {
        title: "Emergency Room Director",
        description: "Lead emergency department operations in major hospitals",
        aiResistance: 5
      },
      {
        title: "Disaster Recovery Consultant",
        description: "Help organizations develop and implement business continuity plans",
        aiResistance: 5
      },
      {
        title: "High-Risk Security Consultant",
        description: "Advise on security measures for high-profile individuals and organizations",
        aiResistance: 5
      },
      {
        title: "Critical Care Surgeon",
        description: "Specialize in high-stakes surgical procedures in critical care settings",
        aiResistance: 5
      },
      {
        title: "Emergency Response Director",
        description: "Lead emergency response teams in disaster and crisis situations",
        aiResistance: 5
      },
      {
        title: "Trauma Psychologist",
        description: "Provide psychological support to individuals experiencing trauma",
        aiResistance: 5
      },
      {
        title: "Emergency Services Manager",
        description: "Oversee emergency medical services and first responder teams",
        aiResistance: 5
      },
      {
        title: "Disaster Medicine Specialist",
        description: "Provide medical care in disaster and mass casualty situations",
        aiResistance: 5
      },
      {
        title: "Crisis Communications Director",
        description: "Manage communications during organizational crises",
        aiResistance: 5
      },
      {
        title: "Emergency Management Director",
        description: "Develop and implement emergency response plans for organizations",
        aiResistance: 5
      },
      {
        title: "Critical Care Transport Specialist",
        description: "Provide medical care during critical patient transport",
        aiResistance: 5
      }
    ],
    careerAdvice: "Your ability to remain calm under pressure makes you well-suited for high-stress careers. You may thrive in environments where others might feel overwhelmed."
  },
  ExpressionStyle: {
    careers: [
      {
        title: "Chief Marketing Officer (CMO)",
        description: "Lead global marketing strategies and brand development for major corporations",
        aiResistance: 5
      },
      {
        title: "Keynote Speaker (Corporate Events)",
        description: "Deliver high-impact presentations at major industry conferences and corporate events",
        aiResistance: 5
      },
      {
        title: "Global Brand Director",
        description: "Develop and maintain brand identity across international markets",
        aiResistance: 5
      },
      {
        title: "Chief Experience Officer (CXO)",
        description: "Oversee customer experience strategy and design for major organizations",
        aiResistance: 5
      },
      {
        title: "Influencer Marketing Director",
        description: "Develop and execute high-budget influencer campaigns for global brands",
        aiResistance: 5
      },
      {
        title: "Corporate Communications VP",
        description: "Lead internal and external communications for Fortune 500 companies",
        aiResistance: 5
      },
      {
        title: "Media Spokesperson (C-Suite Level)",
        description: "Represent major corporations in high-profile media engagements",
        aiResistance: 5
      },
      {
        title: "Public Relations Agency Director",
        description: "Lead PR campaigns for high-profile clients and manage crisis communications",
        aiResistance: 5
      },
      {
        title: "Corporate Storytelling Consultant",
        description: "Help executives and organizations craft compelling narratives for stakeholders",
        aiResistance: 5
      },
      {
        title: "International Conference Producer",
        description: "Design and execute high-profile industry conferences and summits",
        aiResistance: 5
      },
      {
        title: "Executive Presentation Coach",
        description: "Train C-suite executives in public speaking and media presentation",
        aiResistance: 5
      },
      {
        title: "Brand Strategy Director",
        description: "Develop comprehensive brand strategies for global market leadership",
        aiResistance: 5
      },
      {
        title: "Chief Content Officer",
        description: "Oversee content strategy and development across all platforms",
        aiResistance: 5
      },
      {
        title: "Creative Director (Agency)",
        description: "Lead creative vision and execution for top advertising agencies",
        aiResistance: 5
      },
      {
        title: "Digital Marketing Director",
        description: "Lead digital marketing strategies and campaigns for global brands",
        aiResistance: 5
      },
      {
        title: "Social Media Director",
        description: "Develop and implement social media strategies for major organizations",
        aiResistance: 5
      },
      {
        title: "Public Affairs Director",
        description: "Manage public policy and government relations for large corporations",
        aiResistance: 5
      },
      {
        title: "Investor Relations Director",
        description: "Manage communication between companies and their investors",
        aiResistance: 5
      },
      {
        title: "Marketing Communications Director",
        description: "Oversee all marketing communications and brand messaging",
        aiResistance: 5
      },
      {
        title: "Brand Experience Director",
        description: "Design and implement immersive brand experiences",
        aiResistance: 5
      }
    ],
    careerAdvice: "Your outgoing nature and comfort with social interaction make you ideal for careers that involve networking, public speaking, and working with groups of people."
  },
  HandsOn: {
    careers: [
      {
        title: "Surgical Technician",
        description: "Assist in surgical operations and maintain sterile environments",
        aiResistance: 5
      },
      {
        title: "Robotics Technician",
        description: "Maintain and repair complex robotic systems in manufacturing",
        aiResistance: 4
      },
      {
        title: "Aerospace Engineer",
        description: "Design and test aircraft, spacecraft, and related systems",
        aiResistance: 5
      },
      {
        title: "Biomedical Equipment Technician",
        description: "Install, maintain, and repair medical equipment in healthcare facilities",
        aiResistance: 5
      },
      {
        title: "Mechanical Engineer",
        description: "Design and develop mechanical systems and products",
        aiResistance: 4
      },
      {
        title: "Construction Manager",
        description: "Plan and supervise construction projects from start to finish",
        aiResistance: 5
      },
      {
        title: "Dental Hygienist",
        description: "Provide preventive dental care and educate patients on oral health",
        aiResistance: 5
      },
      {
        title: "Industrial Designer",
        description: "Develop concepts for manufactured products",
        aiResistance: 5
      },
      {
        title: "Landscape Architect",
        description: "Design outdoor spaces and landscapes",
        aiResistance: 5
      },
      {
        title: "Nuclear Technician",
        description: "Assist physicists and engineers in nuclear research and energy production",
        aiResistance: 5
      },
      {
        title: "Occupational Therapist",
        description: "Help patients improve their ability to perform daily activities",
        aiResistance: 5
      },
      {
        title: "Physical Therapist",
        description: "Help patients improve movement and manage pain",
        aiResistance: 5
      },
      {
        title: "Radiologic Technologist",
        description: "Perform diagnostic imaging examinations",
        aiResistance: 5
      },
      {
        title: "Surgical Technologist",
        description: "Assist in surgical operations under the supervision of surgeons",
        aiResistance: 5
      },
      {
        title: "Ultrasound Technician",
        description: "Operate equipment that creates images of internal body structures",
        aiResistance: 5
      },
      {
        title: "Veterinarian",
        description: "Diagnose and treat medical conditions in animals",
        aiResistance: 5
      },
      {
        title: "Yacht Designer",
        description: "Design and oversee construction of yachts and other watercraft",
        aiResistance: 5
      },
      {
        title: "Zoo Veterinarian",
        description: "Provide medical care to animals in zoos and wildlife parks",
        aiResistance: 5
      }
    ],
    careerAdvice: "Your practical skills and hands-on approach make you well-suited for careers that involve working with tools, machinery, or physical materials."
  },
  Analytical: {
    careers: [
      {
        title: "Algorithmic Trading Strategist",
        description: "Develop and implement quantitative trading strategies for financial markets",
        aiResistance: 5
      },
      {
        title: "Quantitative Research Director",
        description: "Lead teams developing complex quantitative models for financial analysis",
        aiResistance: 5
      },
      {
        title: "Predictive Analytics Director",
        description: "Lead advanced business forecasting and predictive modeling initiatives",
        aiResistance: 5
      },
      {
        title: "Data Ethicist",
        description: "Ensure ethical use of data and AI systems in organizations",
        aiResistance: 5
      },
      {
        title: "Decision Scientist",
        description: "Apply data analysis to help organizations make better decisions",
        aiResistance: 5
      },
      {
        title: "Business Intelligence Director",
        description: "Lead data analysis to guide business strategy",
        aiResistance: 5
      },
      {
        title: "Quantitative Analyst (Quant)",
        description: "Develop complex models to make financial and business decisions",
        aiResistance: 5
      },
      {
        title: "Financial Analyst",
        description: "Analyze financial data to guide business decisions",
        aiResistance: 4
      },
      {
        title: "Data Scientist",
        description: "Analyze and interpret complex data to help organizations make better decisions",
        aiResistance: 5
      },
      {
        title: "Operations Research Analyst",
        description: "Use advanced analytical methods to help solve complex issues",
        aiResistance: 5
      },
      {
        title: "Actuary",
        description: "Analyze financial costs of risk and uncertainty",
        aiResistance: 5
      },
      {
        title: "Investment Analyst",
        description: "Research and analyze financial information to make investment recommendations",
        aiResistance: 5
      },
      {
        title: "Research Scientist",
        description: "Conduct research in various scientific fields",
        aiResistance: 5
      },
      {
        title: "Cybersecurity Analyst",
        description: "Protect computer systems and networks from cyber threats",
        aiResistance: 5
      },
      {
        title: "Data Engineer",
        description: "Design and maintain data infrastructure",
        aiResistance: 5
      },
      {
        title: "Machine Learning Engineer",
        description: "Design and implement machine learning applications",
        aiResistance: 5
      },
      {
        title: "Risk Management Specialist",
        description: "Identify and analyze potential risks to an organization",
        aiResistance: 5
      },
      {
        title: "Research Scientist",
        description: "Conduct experiments and analyze results in scientific research",
        aiResistance: 5
      }
    ],
    careerAdvice: "Your analytical mind and attention to detail make you ideal for careers that require deep thinking and problem-solving."
  },
  Creative: {
    careers: [
      {
        title: "Creative Technology Director",
        description: "Lead innovative projects at the intersection of technology and creativity",
        aiResistance: 5
      },
      {
        title: "Immersive Experience Designer",
        description: "Design next-generation AR/VR experiences and digital environments",
        aiResistance: 5
      },
      {
        title: "Digital Twin Architect",
        description: "Create and manage digital replicas of physical systems and processes",
        aiResistance: 5
      },
      {
        title: "Creative Director (Agency)",
        description: "Lead creative vision and execution for top advertising agencies",
        aiResistance: 5
      },
      {
        title: "Chief Marketing Officer (CMO)",
        description: "Lead global marketing strategies and brand development for major corporations",
        aiResistance: 5
      },
      {
        title: "Keynote Speaker (Corporate Events)",
        description: "Deliver high-impact presentations at major industry conferences and corporate events",
        aiResistance: 5
      },
      {
        title: "Global Brand Director",
        description: "Develop and maintain brand identity across international markets",
        aiResistance: 5
      },
      {
        title: "Chief Experience Officer (CXO)",
        description: "Oversee customer experience strategy and design for major organizations",
        aiResistance: 5
      },
      {
        title: "Influencer Marketing Director",
        description: "Develop and execute high-budget influencer campaigns for global brands",
        aiResistance: 5
      },
      {
        title: "Corporate Communications VP",
        description: "Lead internal and external communications for Fortune 500 companies",
        aiResistance: 5
      },
      {
        title: "Media Spokesperson (C-Suite Level)",
        description: "Represent major corporations in high-profile media engagements",
        aiResistance: 5
      },
      {
        title: "Public Relations Agency Director",
        description: "Lead PR campaigns for high-profile clients and manage crisis communications",
        aiResistance: 5
      },
      {
        title: "Corporate Storytelling Consultant",
        description: "Help executives and organizations craft compelling narratives for stakeholders",
        aiResistance: 5
      },
      {
        title: "International Conference Producer",
        description: "Design and execute high-profile industry conferences and summits",
        aiResistance: 5
      },
      {
        title: "Executive Presentation Coach",
        description: "Train C-suite executives in public speaking and media presentation",
        aiResistance: 5
      },
      {
        title: "Brand Strategy Director",
        description: "Develop comprehensive brand strategies for global market leadership",
        aiResistance: 5
      },
      {
        title: "Chief Content Officer",
        description: "Oversee content strategy and development across all platforms",
        aiResistance: 5
      },
      {
        title: "Art Director",
        description: "Oversee visual style and content for media productions",
        aiResistance: 4
      },
      {
        title: "Video Game Designer",
        description: "Create and design video games and their mechanics",
        aiResistance: 5
      },
      {
        title: "Fashion Designer",
        description: "Create original clothing, accessories, and footwear",
        aiResistance: 4
      },
      {
        title: "Industrial Designer",
        description: "Develop concepts for manufactured products",
        aiResistance: 5
      },
      {
        title: "Architect",
        description: "Design buildings and other physical structures",
        aiResistance: 5
      },
      {
        title: "User Experience (UX) Designer",
        description: "Create meaningful user experiences for digital products",
        aiResistance: 5
      },
      {
        title: "User Interface (UI) Designer",
        description: "Design the look and feel of digital interfaces",
        aiResistance: 5
      },
      {
        title: "Film Director",
        description: "Oversee the creative aspects of film production",
        aiResistance: 5
      },
      {
        title: "Music Producer",
        description: "Oversee the production of musical recordings",
        aiResistance: 4
      },
      {
        title: "Advertising Creative Director",
        description: "Lead the creative development of advertising campaigns",
        aiResistance: 5
      },
      {
        title: "Creative Technologist",
        description: "Bridge the gap between creative ideas and technical implementation",
        aiResistance: 5
      },
      {
        title: "Exhibition Designer",
        description: "Design engaging spaces for museums, galleries, and events",
        aiResistance: 5
      },
      {
        title: "Photographer",
        description: "Capture and create visual images for various purposes",
        aiResistance: 5
      },
      {
        title: "Product Designer",
        description: "Design products that solve user problems effectively",
        aiResistance: 5
      },
      {
        title: "Theatrical Producer",
        description: "Oversee the production of theatrical performances",
        aiResistance: 5
      },
      {
        title: "Creative Writer",
        description: "Develop written content for various media and platforms",
        aiResistance: 5
      }
    ],
    careerAdvice: "Your creativity and imagination make you perfect for careers that require original thinking and artistic expression."
  },
  Helpful: {
    careers: [
      {
        title: "Patient Advocate",
        description: "Assist patients in navigating healthcare systems and making informed decisions",
        aiResistance: 5
      },
      {
        title: "Career Coach",
        description: "Guide individuals in career development and job search strategies",
        aiResistance: 5
      },
      {
        title: "Nurse Practitioner",
        description: "Provide advanced nursing care and patient education",
        aiResistance: 5
      },
      {
        title: "Physical Therapist",
        description: "Help patients improve movement and manage pain",
        aiResistance: 5
      },
      {
        title: "Occupational Therapist",
        description: "Assist patients in developing skills for daily living and working",
        aiResistance: 5
      },
      {
        title: "Speech-Language Pathologist",
        description: "Assess and treat communication and swallowing disorders",
        aiResistance: 5
      },
      {
        title: "Mental Health Counselor",
        description: "Help individuals manage and overcome mental health challenges",
        aiResistance: 5
      },
      {
        title: "Genetic Counselor",
        description: "Guide individuals through genetic testing and its implications",
        aiResistance: 5
      },
      {
        title: "Rehabilitation Counselor",
        description: "Help people with disabilities live independently",
        aiResistance: 5
      },
      {
        title: "Substance Abuse Counselor",
        description: "Assist individuals in overcoming addiction",
        aiResistance: 5
      },
      {
        title: "Health Educator",
        description: "Teach people about behaviors that promote wellness",
        aiResistance: 5
      },
      {
        title: "Hospice Worker",
        description: "Provide care and support to terminally ill patients and their families",
        aiResistance: 5
      },
      {
        title: "Housing Support Specialist",
        description: "Help people find and maintain stable housing",
        aiResistance: 5
      }
    ],
    careerAdvice: "Your empathy and desire to help others make you excellent in caregiving and support roles."
  },
  Leadership: {
    careers: [
      {
        title: "Chief Metaverse Officer",
        description: "Lead metaverse strategy and virtual world development initiatives",
        aiResistance: 5
      },
      {
        title: "Digital Transformation Officer",
        description: "Lead organization-wide digital transformation initiatives",
        aiResistance: 5
      },
      {
        title: "Sustainability Strategy Director",
        description: "Develop and implement corporate sustainability and ESG strategies",
        aiResistance: 5
      },
      {
        title: "Organizational Development Consultant",
        description: "Help organizations improve effectiveness and employee satisfaction",
        aiResistance: 5
      },
      {
        title: "Nonprofit Executive Director",
        description: "Lead mission-driven organizations to achieve their social impact goals",
        aiResistance: 5
      },
      {
        title: "Chief Executive Officer (CEO)",
        description: "Provide overall direction and leadership for the organization",
        aiResistance: 5
      },
      {
        title: "Management Consultant",
        description: "Advise organizations on strategy, operations, and management",
        aiResistance: 5
      },
      {
        title: "Human Resources Director",
        description: "Oversee all aspects of an organization's HR functions",
        aiResistance: 5
      },
      {
        title: "School Principal",
        description: "Lead educational institutions and shape academic programs",
        aiResistance: 5
      },
      {
        title: "Hospital Administrator",
        description: "Manage healthcare facilities and coordinate medical services",
        aiResistance: 5
      },
      {
        title: "Political Campaign Manager",
        description: "Lead political campaigns and election strategies",
        aiResistance: 5
      },
      {
        title: "Military Officer",
        description: "Lead and manage military operations and personnel",
        aiResistance: 5
      },
      {
        title: "Sales Director",
        description: "Lead sales teams and develop business growth strategies",
        aiResistance: 5
      },
      {
        title: "Operations Manager",
        description: "Oversee daily operations of an organization",
        aiResistance: 5
      },
      {
        title: "University President",
        description: "Lead academic institutions and shape educational policies",
        aiResistance: 5
      },
      {
        title: "Sports Team Manager",
        description: "Lead and coordinate professional sports teams",
        aiResistance: 5
      },
      {
        title: "Startup Founder",
        description: "Launch and grow innovative business ventures",
        aiResistance: 5
      },
      {
        title: "Community Organizer",
        description: "Mobilize communities around social or political causes",
        aiResistance: 5
      },
      {
        title: "Religious Leader",
        description: "Guide and lead faith-based communities",
        aiResistance: 5
      },
      {
        title: "Diplomat",
        description: "Represent and protect a nation's interests abroad",
        aiResistance: 5
      },
      {
        title: "Event Planner",
        description: "Coordinate and manage large-scale events and conferences",
        aiResistance: 5
      },
      {
        title: "Public Policy Director",
        description: "Develop and advocate for policy initiatives",
        aiResistance: 5
      }
    ],
    careerAdvice: "Your leadership skills and vision make you ideal for guiding teams and organizations to success."
  },
  Organized: {
    careers: [
      {
        title: "Project Manager",
        description: "Plan and oversee projects to ensure they are completed on time and within budget",
        aiResistance: 5
      },
      {
        title: "Operations Manager",
        description: "Oversee daily business operations and improve efficiency",
        aiResistance: 5
      },
      {
        title: "Compliance Officer",
        description: "Ensure organizational operations comply with regulations",
        aiResistance: 5
      },
      {
        title: "Facilities Manager",
        description: "Coordinate and oversee maintenance of buildings and grounds",
        aiResistance: 5
      },
      {
        title: "Inventory Manager",
        description: "Oversee inventory levels and ordering processes",
        aiResistance: 5
      },
      {
        title: "Records Manager",
        description: "Develop and maintain record management systems",
        aiResistance: 5
      },
      {
        title: "Quality Assurance Manager",
        description: "Develop and implement quality control processes",
        aiResistance: 5
      }
    ],
    careerAdvice: "Your organizational skills make you excellent at creating order and efficiency in any environment."
  },
  TechAptitude: {
    careers: [
      {
        title: "AI Safety Researcher",
        description: "Research and develop safety measures for advanced AI systems",
        aiResistance: 5
      },
      {
        title: "Blockchain Security Architect",
        description: "Design and implement secure blockchain solutions for enterprises",
        aiResistance: 5
      },
      {
        title: "Cloud FinOps Director",
        description: "Optimize cloud spending and financial operations at scale",
        aiResistance: 5
      },
      {
        title: "AI Trainer",
        description: "Train and fine-tune AI models to improve their performance",
        aiResistance: 5
      },
      {
        title: "Cybersecurity Specialist",
        description: "Protect systems and networks from digital attacks",
        aiResistance: 5
      },
      {
        title: "Software Developer",
        description: "Design, develop, and maintain software applications",
        aiResistance: 5
      },
      {
        title: "Data Scientist",
        description: "Analyze complex data to extract insights and inform decisions",
        aiResistance: 5
      },
      {
        title: "Cloud Solutions Architect",
        description: "Design and implement cloud computing solutions",
        aiResistance: 5
      },
      {
        title: "DevOps Engineer",
        description: "Bridge development and operations for efficient software delivery",
        aiResistance: 5
      },
      {
        title: "Blockchain Developer",
        description: "Develop and implement blockchain-based solutions",
        aiResistance: 5
      },
      {
        title: "Machine Learning Engineer",
        description: "Design and implement machine learning systems",
        aiResistance: 5
      },
      {
        title: "Data Engineer",
        description: "Design and build systems for data collection and analysis",
        aiResistance: 5
      },
      {
        title: "Information Security Analyst",
        description: "Protect organizations from cyber threats",
        aiResistance: 5
      },
      {
        title: "Robotics Engineer",
        description: "Design and build robotic systems",
        aiResistance: 5
      },
      {
        title: "IoT Solutions Architect",
        description: "Design and implement Internet of Things systems",
        aiResistance: 5
      }
    ],
    careerAdvice: "Your technical skills and comfort with technology make you well-suited for careers in the digital world."
  },
  Adaptability: {
    careers: [
      {
        title: "Change Management Consultant",
        description: "Guide organizations through transitions and transformations",
        aiResistance: 5
      },
      {
        title: "Management Consultant",
        description: "Help organizations solve complex problems and improve performance",
        aiResistance: 5
      },
      {
        title: "Emergency Management Director",
        description: "Prepare for and respond to natural disasters and emergencies",
        aiResistance: 5
      },
      {
        title: "Foreign Service Officer",
        description: "Represent and promote national interests abroad",
        aiResistance: 5
      },
      {
        title: "Human Resources Specialist",
        description: "Manage workforce planning and employee relations",
        aiResistance: 5
      },
      {
        title: "International Aid Worker",
        description: "Provide assistance in developing countries or disaster areas",
        aiResistance: 5
      },
      {
        title: "Field Researcher",
        description: "Conduct research in various locations and conditions",
        aiResistance: 5
      }
    ],
    careerAdvice: "Your flexibility and ability to adapt make you valuable in dynamic, ever-changing environments."
  },
  Innovation: {
    careers: [
      {
        title: "Futurist",
        description: "Research and predict trends and developments across industries",
        aiResistance: 5
      },
      {
        title: "Chief Innovation Officer",
        description: "Lead innovation strategy and initiatives in organizations",
        aiResistance: 5
      },
      {
        title: "Product Manager (Tech)",
        description: "Guide the development of innovative technology products",
        aiResistance: 5
      },
      {
        title: "Research Scientist",
        description: "Conduct experiments and research to advance scientific knowledge",
        aiResistance: 5
      },
      {
        title: "Biomedical Engineer",
        description: "Develop innovative medical technologies and devices",
        aiResistance: 5
      },
      {
        title: "Sustainability Consultant",
        description: "Develop innovative solutions for environmental challenges",
        aiResistance: 5
      },
      {
        title: "Artificial Intelligence Specialist",
        description: "Develop cutting-edge AI solutions and applications",
        aiResistance: 5
      },
      {
        title: "Robotics Engineer",
        description: "Design and build advanced robotic systems",
        aiResistance: 5
      },
      {
        title: "Materials Scientist",
        description: "Research and develop new materials with unique properties",
        aiResistance: 5
      },
      {
        title: "Space Systems Engineer",
        description: "Design and develop space exploration technologies",
        aiResistance: 5
      },
      {
        title: "Renewable Energy Engineer",
        description: "Develop innovative sustainable energy solutions",
        aiResistance: 5
      }
    ],
    careerAdvice: "Your innovative thinking helps you create new solutions and approaches to complex challenges."
  },
  Resilience: {
    careers: [
      {
        title: "Crisis Management Director",
        description: "Lead organizational response to major crises and business disruptions",
        aiResistance: 5
      },
      {
        title: "Business Continuity Executive",
        description: "Ensure business operations continue during major disruptions",
        aiResistance: 5
      },
      {
        title: "Risk Management Director",
        description: "Develop and implement enterprise risk management strategies",
        aiResistance: 5
      },
      {
        title: "Emergency Room Physician",
        description: "Provide critical care in high-pressure medical situations",
        aiResistance: 5
      },
      {
        title: "Trauma Surgeon",
        description: "Perform life-saving surgeries in emergency situations",
        aiResistance: 5
      },
      {
        title: "Oncologist",
        description: "Diagnose and treat cancer patients with compassion",
        aiResistance: 5
      },
      {
        title: "Forensic Psychologist",
        description: "Work with criminal cases and trauma survivors",
        aiResistance: 5
      },
      {
        title: "Humanitarian Aid Worker",
        description: "Provide assistance in conflict zones and disaster areas",
        aiResistance: 5
      },
      {
        title: "Search and Rescue Worker",
        description: "Locate and assist people in emergency situations",
        aiResistance: 5
      }
    ],
    careerAdvice: "Your resilience and perseverance make you strong in the face of challenges and adversity."
  }
};

/**
 * Gets career suggestions for a specific trait
 * @param trait The trait to get career suggestions for
 * @returns Array of career suggestions
 */
export function getTraitCareers(trait: TraitCategory) {
  // Return careers sorted by AI resistance (highest first)
  const careers = [...(traitCareers[trait]?.careers || [])];
  return careers.sort((a, b) => b.aiResistance - a.aiResistance);
}

/**
 * Gets career advice for a specific trait
 * @param trait The trait to get career advice for
 * @returns Career advice string
 */
export function getTraitCareerAdvice(trait: TraitCategory) {
  return traitCareers[trait]?.careerAdvice || "";
}
