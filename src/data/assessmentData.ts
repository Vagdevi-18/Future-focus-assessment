import { AssessmentSection, Question, TraitCategory, CareerSuggestion, AssessmentResult } from "@/types/assessment";
import { additionalCareers } from "./additionalCareers";
import { bengaliTranslations } from "./bengaliTranslations";
export const hindiTranslations = { // <-- Exported the object
  assessmentSections: {
    mindMapTitle: "माइंड मैप",
    mindMapDescription: "आइए समझते हैं कि आप कैसे सोचते और काम करते हैं!",
    interestFinderTitle: "रुचि खोजक",
    interestFinderDescription: "कौन सी गतिविधियाँ आपको ऊर्जावान और उत्साहित महसूस कराती हैं?",
  },
  personalityQuestions: {
    p1: "मुझे नए विचारों या विषयों की खोज करना अच्छा लगता है।",
    p2: "मुझे नई संस्कृतियों या परंपराओं के बारे में सीखना अच्छा लगता है।",
    p3: "मैं यह सुनिश्चित करता हूं कि मैं अपना होमवर्क/असाइनमेंट समय पर पूरा करूं।",
    p4: "मैं अच्छी तरह से व्यवस्थित हूं और अपनी अध्ययन सामग्री/पुस्तकों को क्रम में रखता हूं।",
    p5: "मुझे सामाजिक समारोहों में ध्यान का केंद्र बनना अच्छा लगता है।",
    p6: "मैं अक्सर अपने सहपाठियों की पढ़ाई में मदद करता हूं।",
    p7: "मैं अपने अधिकांश सहपाठियों और शिक्षकों के साथ अच्छी तरह से मिलता हूं।",
    p8: "मैं अक्सर परीक्षा से पहले चिंतित महसूस करता हूं।",
    p9: "जब चीजें योजना के अनुसार या अपेक्षा के अनुसार नहीं होती हैं तो मैं आसानी से परेशान हो जाता हूं।",
    p10: "मुझे नई स्थितियों या परिवर्तनों के अनुकूल होना आसान लगता है।",
    p11: "मैं जल्दी से नई तकनीकों या डिजिटल उपकरणों को सीख सकता हूं।",
    p12: "मैं अक्सर समस्याओं के अनोखे समाधानों के बारे में सोचता हूं।",
    p13: "मैं तब भी कोशिश करता रहता हूं जब चीजें मुश्किल हो जाती हैं।",
  },
  interestQuestions: {
    i1: "मुझे अपने हाथों से चीजें बनाना अच्छा लगता है।",
    i2: "मुझे उपकरणों, मशीनों या प्रौद्योगिकी के साथ काम करना अच्छा लगता है।",
    i3: "मुझे जटिल समस्याओं और पहेलियों को हल करना अच्छा लगता है।",
    i4: "मैं इस बारे में उत्सुक हूं कि चीजें कैसे काम करती हैं और चीजें क्यों होती हैं।",
    i5: "मुझे कला, संगीत या लेखन जैसी रचनात्मक गतिविधियों में आनंद आता है।",
    i6: "मैं ऐसे कार्यों को पसंद करता हूं जो मुझे खुद को अभिव्यक्त करने की अनुमति देते हैं।",
    i7: "मुझे दूसरों की मदद करने और लोगों के साथ काम करने में आनंद आता है।",
    i8: "मैं दूसरों को चीजें समझाने में अच्छा हूं।",
    i9: "मुझे प्रभारी बनना और दूसरों का नेतृत्व करना अच्छा लगता है।",
    i10: "मुझे दूसरों को समझाने और विचारों या उत्पादों को बेचने में आनंद आता है।",
    i11: "मुझे स्पष्ट प्रक्रियाओं और नियमों का पालन करना अच्छा लगता है।",
    i12: "मुझे जानकारी व्यवस्थित करने और डेटा के साथ काम करने में आनंद आता है।",
    i13: "मुझे डिजिटल उपकरणों और प्रौद्योगिकियों के साथ काम करने में आनंद आता है।",
    i14: "मैं नए तरीकों या दृष्टिकोणों को आज़माने में सहज हूं।",
    i15: "मुझे समस्याओं के रचनात्मक समाधानों के साथ आना अच्छा लगता है।",
    i16: "मैं चुनौतियों का सामना करने पर आसानी से हार नहीं मानता।",
  },
  careerSuggestions: { // Note: Only titles and descriptions are translated here as requested initially
    dataScientistTitle: "डेटा वैज्ञानिक",
    dataScientistDescription: "संगठनों को बेहतर निर्णय लेने में मदद करने के लिए पैटर्न और अंतर्दृष्टि खोजने के लिए जटिल डेटा सेट का विश्लेषण करें।",
    aiMlEngineerTitle: "एआई/मशीन लर्निंग इंजीनियर",
    aiMlEngineerDescription: "कृत्रिम बुद्धिमत्ता प्रणालियों और मशीन लर्निंग मॉडल को डिजाइन और कार्यान्वित करें।",
    blockchainDeveloperTitle: "ब्लॉकचेन डेवलपर",
    blockchainDeveloperDescription: "विभिन्न अनुप्रयोगों के लिए ब्लॉकचेन सिस्टम और स्मार्ट अनुबंध बनाएं और बनाए रखें।",
    digitalHealthcareSpecialistTitle: "डिजिटल हेल्थकेयर विशेषज्ञ",
    digitalHealthcareSpecialistDescription: "डिजिटल स्वास्थ्य प्रौद्योगिकियों और टेलीमेडिसिन प्रणालियों को लागू और प्रबंधित करें।",
    uxUiDesignerTitle: "यूएक्स/यूआई डिजाइनर",
    uxUiDesignerDescription: "वेबसाइटों और अनुप्रयोगों के लिए उपयोगकर्ता के अनुकूल इंटरफेस और अनुभव बनाएं।",
    cybersecuritySpecialistTitle: "साइबर सुरक्षा विशेषज्ञ",
    cybersecuritySpecialistDescription: "संगठनों के कंप्यूटर सिस्टम और नेटवर्क को सुरक्षा खतरों से बचाएं।",
    digitalContentCreatorTitle: "डिजिटल सामग्री निर्माता",
    digitalContentCreatorDescription: "सोशल मीडिया, वेबसाइटों और अन्य डिजिटल प्लेटफार्मों के लिए आकर्षक सामग्री बनाएं।",
    digitalMarketerTitle: "डिजिटल विपणक",
    digitalMarketerDescription: "डिजिटल चैनलों पर विपणन अभियानों की योजना बनाएं और उन्हें क्रियान्वित करें।",
    productManagerTitle: "उत्पाद प्रबंधक",
    productManagerDescription: "व्यवसाय और उपयोगकर्ता की जरूरतों को संतुलित करते हुए, अवधारणा से लेकर लॉन्च तक उत्पाद विकास का मार्गदर्शन करें।",
    businessAnalyticsManagerTitle: "व्यवसाय विश्लेषिकी प्रबंधक",
    businessAnalyticsManagerDescription: "व्यावसायिक कार्यों को बेहतर बनाने और रणनीतिक निर्णयों का मार्गदर्शन करने के लिए डेटा विश्लेषण का उपयोग करें।",
    edTechSpecialistTitle: "एडटेक विशेषज्ञ",
    edTechSpecialistDescription: "शैक्षिक उद्देश्यों के लिए प्रौद्योगिकी समाधान विकसित और कार्यान्वित करें।",
    biotechnologyResearcherTitle: "जैव प्रौद्योगिकी शोधकर्ता",
    biotechnologyResearcherDescription: "चिकित्सा, कृषि और पर्यावरण संरक्षण में जैविक समाधान विकसित करें।",
    environmentalScientistTitle: "पर्यावरण वैज्ञानिक",
    environmentalScientistDescription: "पर्यावरणीय परिस्थितियों का अध्ययन करें और पर्यावरण की रक्षा के लिए समाधान विकसित करें।",
    renewableEnergyEngineerTitle: "नवीकरणीय ऊर्जा इंजीनियर",
    renewableEnergyEngineerDescription: "स्वच्छ, टिकाऊ ऊर्जा उत्पन्न करने वाली प्रणालियों को डिजाइन और विकसित करें।",
    roboticsEngineerTitle: "रोबोटिक्स इंजीनियर",
    roboticsEngineerDescription: "विभिन्न अनुप्रयोगों के लिए रोबोट और स्वचालित सिस्टम डिजाइन, निर्माण और रखरखाव करें।",
    projectManagerTitle: "परियोजना प्रबंधक",
    projectManagerDescription: "परियोजनाओं को शुरू से अंत तक योजना बनाएं, क्रियान्वित करें और उनकी देखरेख करें, यह सुनिश्चित करते हुए कि वे लक्ष्यों को पूरा करें।",
    supplyChainAnalystTitle: "आपूर्ति श्रृंखला विश्लेषक",
    supplyChainAnalystDescription: "दक्षता में सुधार, लागत कम करने और विश्वसनीयता सुनिश्चित करने के लिए आपूर्ति श्रृंखलाओं को अनुकूलित करें।",
    financialAnalystTitle: "वित्तीय विश्लेषक",
    financialAnalystDescription: "निवेश निर्णयों और व्यावसायिक रणनीति का मार्गदर्शन करने के लिए वित्तीय डेटा का विश्लेषण करें।",
    cloudComputingSpecialistTitle: "क्लाउड कंप्यूटिंग विशेषज्ञ",
    cloudComputingSpecialistDescription: "क्लाउड कंप्यूटिंग बुनियादी ढांचे और सेवाओं को डिजाइन, कार्यान्वित और प्रबंधित करें।",
    augmentedVrDeveloperTitle: "संवर्धित/आभासी वास्तविकता डेवलपर",
    augmentedVrDeveloperDescription: "शिक्षा, मनोरंजन और व्यावसायिक अनुप्रयोगों के लिए इमर्सिव एआर/वीआर अनुभव बनाएं।",
    quantumComputingResearcherTitle: "क्वांटम कंप्यूटिंग शोधकर्ता",
    quantumComputingResearcherDescription: "क्वांटम एल्गोरिदम और एप्लिकेशन विकसित करें जो शास्त्रीय कंप्यूटिंग क्षमताओं से परे जटिल कम्प्यूटेशनल समस्याओं को हल करते हैं।",
  },
  results: { // <-- Added results section
    yourTraits: "आपके लक्षण",
    yourTraitProfile: "आपका लक्षण प्रोफाइल",
    careerMatches: "कैरियर मैच",
    careerAdvice: "कैरियर सलाह"
  },
  traitNames: {
    MindStyles: "मानसिक शैली",
    WorkHabits: "कार्य आदतें",
    ExpressionStyle: "अभिव्यक्ति शैली",
    TeamSpirit: "टीम भावना",
    StressManagement: "तनाव प्रबंधन",
    Adaptability: "अनुकूलन क्षमता",
    TechAptitude: "तकनीकी योग्यता",
    Innovation: "नवाचार",
    Resilience: "लचीलापन",
    HandsOn: "व्यावहारिक",
    Analytical: "विश्लेषणात्मक",
    Creative: "रचनात्मक",
    Helpful: "सहायक",
    Leadership: "नेतृत्व",
    Organized: "संगठित"
  }
};


// Personality Assessment Questions
const personalityQuestions: Question[] = [
  {
    id: "p1",
    text: "I enjoy exploring new ideas or subjects.",
    questionHindi: hindiTranslations.personalityQuestions.p1,
    questionBengali: bengaliTranslations.personalityQuestions.p1,
    category: "MindStyles",
  },
  {
    id: "p2",
    text: "I like learning about new cultures or traditions.",
    questionHindi: hindiTranslations.personalityQuestions.p2,
    questionBengali: bengaliTranslations.personalityQuestions.p2,
    category: "MindStyles",
  },
  {
    id: "p3",
    text: "I make sure to complete my homework/assignments on time.",
    questionHindi: hindiTranslations.personalityQuestions.p3,
    questionBengali: bengaliTranslations.personalityQuestions.p3,
    category: "WorkHabits",
  },
  {
    id: "p4",
    text: "I am well-organized and keep my study materials/books in order.",
    questionHindi: hindiTranslations.personalityQuestions.p4,
    questionBengali: bengaliTranslations.personalityQuestions.p4,
    category: "WorkHabits",
  },
  {
    id: "p5",
    text: "I like being the centre of attention at social gatherings.",
    questionHindi: hindiTranslations.personalityQuestions.p5,
    questionBengali: bengaliTranslations.personalityQuestions.p5,
    category: "ExpressionStyle",
  },
  {
    id: "p6",
    text: "I often help my classmates with their studies.",
    questionHindi: hindiTranslations.personalityQuestions.p6,
    questionBengali: bengaliTranslations.personalityQuestions.p6,
    category: "TeamSpirit",
  },
  {
    id: "p7",
    text: "I get along well with most of my classmates and teachers.",
    questionHindi: hindiTranslations.personalityQuestions.p7,
    questionBengali: bengaliTranslations.personalityQuestions.p7,
    category: "TeamSpirit",
  },
  {
    id: "p8",
    text: "I often feel anxious before exams.",
    questionHindi: hindiTranslations.personalityQuestions.p8,
    questionBengali: bengaliTranslations.personalityQuestions.p8,
    category: "StressManagement",
  },
  {
    id: "p9",
    text: "I get upset easily when things don't go as planned or as expected.",
    questionHindi: hindiTranslations.personalityQuestions.p9,
    questionBengali: bengaliTranslations.personalityQuestions.p9,
    category: "StressManagement",
  },
  {
    id: "p10",
    text: "I find it easy to adjust to new situations or changes.",
    questionHindi: hindiTranslations.personalityQuestions.p10,
    questionBengali: bengaliTranslations.personalityQuestions.p10,
    category: "Adaptability",
  },
  {
    id: "p11",
    text: "I can quickly learn new technologies or digital tools.",
    questionHindi: hindiTranslations.personalityQuestions.p11,
    questionBengali: bengaliTranslations.personalityQuestions.p11,
    category: "TechAptitude",
  },
  {
    id: "p12",
    text: "I often think of unique solutions to problems.",
    questionHindi: hindiTranslations.personalityQuestions.p12,
    questionBengali: bengaliTranslations.personalityQuestions.p12,
    category: "Innovation",
  },
  {
    id: "p13",
    text: "I keep trying even when things get difficult.",
    questionHindi: hindiTranslations.personalityQuestions.p13,
    questionBengali: bengaliTranslations.personalityQuestions.p13,
    category: "Resilience",
  },
];

// Interests Assessment Questions
const interestQuestions: Question[] = [
  {
    id: "i1",
    text: "I enjoy building things with my hands.",
    questionHindi: hindiTranslations.interestQuestions.i1,
    questionBengali: bengaliTranslations.interestQuestions.i1,
    category: "HandsOn",
  },
  {
    id: "i2",
    text: "I like working with tools, machines, or technology.",
    questionHindi: hindiTranslations.interestQuestions.i2,
    questionBengali: bengaliTranslations.interestQuestions.i2,
    category: "HandsOn",
  },
  {
    id: "i3",
    text: "I enjoy solving complex problems and puzzles.",
    questionHindi: hindiTranslations.interestQuestions.i3,
    questionBengali: bengaliTranslations.interestQuestions.i3,
    category: "Analytical",
  },
  {
    id: "i4",
    text: "I'm curious about how things work and why things happen.",
    questionHindi: hindiTranslations.interestQuestions.i4,
    questionBengali: bengaliTranslations.interestQuestions.i4,
    category: "Analytical",
  },
  {
    id: "i5",
    text: "I enjoy creative activities like art, music, or writing.",
    questionHindi: hindiTranslations.interestQuestions.i5,
    questionBengali: bengaliTranslations.interestQuestions.i5,
    category: "Creative",
  },
  {
    id: "i6",
    text: "I prefer tasks that allow me to express myself.",
    questionHindi: hindiTranslations.interestQuestions.i6,
    questionBengali: bengaliTranslations.interestQuestions.i6,
    category: "Creative",
  },
  {
    id: "i7",
    text: "I enjoy helping others and working with people.",
    questionHindi: hindiTranslations.interestQuestions.i7,
    questionBengali: bengaliTranslations.interestQuestions.i7,
    category: "Helpful",
  },
  {
    id: "i8",
    text: "I'm good at explaining things to others.",
    questionHindi: hindiTranslations.interestQuestions.i8,
    questionBengali: bengaliTranslations.interestQuestions.i8,
    category: "Helpful",
  },
  {
    id: "i9",
    text: "I like to take charge and lead others.",
    questionHindi: hindiTranslations.interestQuestions.i9,
    questionBengali: bengaliTranslations.interestQuestions.i9,
    category: "Leadership",
  },
  {
    id: "i10",
    text: "I enjoy persuading others and selling ideas or products.",
    questionHindi: hindiTranslations.interestQuestions.i10,
    questionBengali: bengaliTranslations.interestQuestions.i10,
    category: "Leadership",
  },
  {
    id: "i11",
    text: "I like following clear procedures and rules.",
    questionHindi: hindiTranslations.interestQuestions.i11,
    questionBengali: bengaliTranslations.interestQuestions.i11,
    category: "Organized",
  },
  {
    id: "i12",
    text: "I enjoy organizing information and working with data.",
    questionHindi: hindiTranslations.interestQuestions.i12,
    questionBengali: bengaliTranslations.interestQuestions.i12,
    category: "Organized",
  },
  {
    id: "i13",
    text: "I enjoy working with digital tools and technologies.",
    questionHindi: hindiTranslations.interestQuestions.i13,
    questionBengali: bengaliTranslations.interestQuestions.i13,
    category: "TechAptitude",
  },
  {
    id: "i14",
    text: "I'm comfortable trying new methods or approaches.",
    questionHindi: hindiTranslations.interestQuestions.i14,
    questionBengali: bengaliTranslations.interestQuestions.i14,
    category: "Adaptability",
  },
  {
    id: "i15",
    text: "I like coming up with creative solutions to problems.",
    questionHindi: hindiTranslations.interestQuestions.i15,
    questionBengali: bengaliTranslations.interestQuestions.i15,
    category: "Innovation",
  },
  {
    id: "i16",
    text: "I don't give up easily when facing challenges.",
    questionHindi: hindiTranslations.interestQuestions.i16,
    questionBengali: bengaliTranslations.interestQuestions.i16,
    category: "Resilience",
  },
];

export const assessmentSections: AssessmentSection[] = [
  {
    id: 'mind-map',
    title: 'Mind Map',
    description: 'Let\'s understand how you think and work!',
    titleHindi: hindiTranslations.assessmentSections.mindMapTitle,
    descriptionHindi: hindiTranslations.assessmentSections.mindMapDescription,
    questions: personalityQuestions,
    titleBengali: bengaliTranslations.assessmentSections.mindMapTitle,
    descriptionBengali: bengaliTranslations.assessmentSections.mindMapDescription,
  },
  {
    id: "interests",
    title: "Interest Finder",
    description: "What activities make you feel energized and excited?",
    questions: interestQuestions,
    titleHindi: hindiTranslations.assessmentSections.interestFinderTitle,
    descriptionHindi: hindiTranslations.assessmentSections.interestFinderDescription,
    titleBengali: bengaliTranslations.assessmentSections.interestFinderTitle,
    descriptionBengali: bengaliTranslations.assessmentSections.interestFinderDescription,
  },
];

// Original career suggestions from the previous implementation
const originalCareers: CareerSuggestion[] = [
  {
    title: "Data Scientist",
    description: "Analyze complex data sets to find patterns and insights that help organizations make better decisions.",
    traits: ["Analytical", "TechAptitude", "WorkHabits"],
    score: 0,
    actionableSteps: [
      "Learn Python, R, and SQL",
      "Take online courses in statistics and machine learning",
      "Build a portfolio of data analysis projects",
      "Participate in data science competitions on Kaggle"
    ],
    skills: ["Statistical analysis", "Machine learning", "Data visualization", "Programming"],
    education: "Bachelor's in statistics, mathematics, computer science, or related field",
    outlook: "Projected 36% growth over the next decade",
    salary: "₹8-35 lakhs per year depending on experience and location"
  },
  {
    title: "AI/Machine Learning Engineer",
    description: "Design and implement artificial intelligence systems and machine learning models.",
    traits: ["TechAptitude", "Analytical", "Innovation"],
    score: 0,
    actionableSteps: [
      "Master programming in Python",
      "Learn machine learning frameworks like TensorFlow and PyTorch",
      "Take courses in deep learning and neural networks",
      "Contribute to open-source AI projects"
    ],
    skills: ["Programming", "Math", "Problem-solving", "Algorithm design"],
    education: "Bachelor's or Master's in computer science or related field",
    outlook: "Projected 40% growth over the next decade",
    salary: "₹10-45 lakhs per year depending on experience and company"
  },
  {
    title: "Blockchain Developer",
    description: "Create and maintain blockchain systems and smart contracts for various applications.",
    traits: ["TechAptitude", "Innovation", "WorkHabits"],
    score: 0,
    actionableSteps: [
      "Learn blockchain fundamentals and cryptography",
      "Master programming languages like Solidity and Rust",
      "Build decentralized applications (DApps)",
      "Join blockchain developer communities"
    ],
    skills: ["Smart contract development", "Cryptography", "Distributed systems", "Security"],
    education: "Computer science background with specialized blockchain certifications",
    outlook: "Growing demand as blockchain adoption increases across industries",
    salary: "₹12-40 lakhs per year"
  },
  {
    title: "Digital Healthcare Specialist",
    description: "Implement and manage digital health technologies and telemedicine systems.",
    traits: ["TechAptitude", "Helpful", "Adaptability"],
    score: 0,
    actionableSteps: [
      "Get healthcare IT certifications",
      "Learn about electronic health records systems",
      "Study telemedicine technologies",
      "Understand healthcare data privacy regulations"
    ],
    skills: ["Healthcare IT", "Patient care", "Data management", "Digital communication"],
    education: "Healthcare background with IT specialization or vice versa",
    outlook: "Rapidly growing field with telemedicine adoption",
    salary: "₹7-25 lakhs per year"
  },
  {
    title: "UX/UI Designer",
    description: "Create user-friendly interfaces and experiences for websites and applications.",
    traits: ["Creative", "TechAptitude", "Helpful"],
    score: 0,
    actionableSteps: [
      "Build a portfolio of design projects",
      "Learn design tools like Figma and Adobe XD",
      "Study user research methodologies",
      "Practice prototyping and user testing"
    ],
    skills: ["Visual design", "User research", "Prototyping", "Information architecture"],
    education: "Design degree or specialized UX/UI bootcamp",
    outlook: "Consistent demand across all digital industries",
    salary: "₹5-30 lakhs per year"
  },
  {
    title: "Cybersecurity Specialist",
    description: "Protect organizations' computer systems and networks from security threats.",
    traits: ["Analytical", "TechAptitude", "WorkHabits"],
    score: 0,
    actionableSteps: [
      "Get certified in security+ or CISSP",
      "Learn ethical hacking techniques",
      "Practice in virtual security labs",
      "Stay updated on latest security threats"
    ],
    skills: ["Network security", "Threat analysis", "Security monitoring", "Incident response"],
    education: "Computer science background with cybersecurity certifications",
    outlook: "Critical growing field with persistent skills gap",
    salary: "₹8-40 lakhs per year"
  },
  {
    title: "Digital Content Creator",
    description: "Create engaging content for social media, websites, and other digital platforms.",
    traits: ["Creative", "ExpressionStyle", "Adaptability"],
    score: 0,
    actionableSteps: [
      "Build a personal brand on social platforms",
      "Learn content creation tools for video, graphics, and audio",
      "Understand digital marketing basics",
      "Create a consistent content calendar"
    ],
    skills: ["Storytelling", "Video production", "Social media management", "Audience engagement"],
    education: "Communications, marketing, or self-taught with strong portfolio",
    outlook: "Expanding rapidly with growing creator economy",
    salary: "₹3-40 lakhs per year (highly variable based on audience and monetization)"
  },
  {
    title: "Digital Marketer",
    description: "Plan and execute marketing campaigns across digital channels.",
    traits: ["Creative", "Leadership", "Analytical"],
    score: 0,
    actionableSteps: [
      "Get Google and social media marketing certifications",
      "Learn SEO and content marketing strategies",
      "Practice data analysis for marketing performance",
      "Create sample campaigns for your portfolio"
    ],
    skills: ["SEO", "Content strategy", "Social media marketing", "Analytics"],
    education: "Marketing degree or specialized digital marketing certifications",
    outlook: "Essential role in virtually all businesses",
    salary: "₹4-25 lakhs per year"
  },
  {
    title: "Product Manager",
    description: "Guide product development from concept to launch, balancing business and user needs.",
    traits: ["Leadership", "Adaptability", "Innovation"],
    score: 0,
    actionableSteps: [
      "Learn product development methodologies like Agile",
      "Understand user research and feedback collection",
      "Practice product roadmapping and prioritization",
      "Develop technical knowledge relevant to your product area"
    ],
    skills: ["Strategic thinking", "Team leadership", "User empathy", "Communication"],
    education: "Business background with technical knowledge or vice versa",
    outlook: "Key role in tech companies and product-based businesses",
    salary: "₹10-40 lakhs per year"
  },
  {
    title: "Business Analytics Manager",
    description: "Use data analysis to improve business operations and guide strategic decisions.",
    traits: ["Analytical", "Leadership", "WorkHabits"],
    score: 0,
    actionableSteps: [
      "Master Excel and data visualization tools",
      "Learn SQL for database queries",
      "Study business intelligence platforms",
      "Practice presenting data insights to non-technical audiences"
    ],
    skills: ["Data analysis", "Business strategy", "Reporting", "Problem-solving"],
    education: "Business or analytics degree with professional experience",
    outlook: "Critical role in data-driven organizations",
    salary: "₹8-35 lakhs per year"
  },
  {
    title: "EdTech Specialist",
    description: "Develop and implement technology solutions for educational purposes.",
    traits: ["TechAptitude", "Helpful", "Innovation"],
    score: 0,
    actionableSteps: [
      "Learn about learning management systems",
      "Study instructional design principles",
      "Understand ed-tech tools and platforms",
      "Stay informed about educational psychology and teaching methods"
    ],
    skills: ["Educational technology", "Curriculum design", "Training", "Digital learning"],
    education: "Education background with tech skills or tech background with teaching interest",
    outlook: "Growing field as education continues to digitize",
    salary: "₹5-20 lakhs per year"
  },
  {
    title: "Biotechnology Researcher",
    description: "Develop biological solutions in medicine, agriculture, and environmental conservation.",
    traits: ["Analytical", "Innovation", "WorkHabits"],
    score: 0,
    actionableSteps: [
      "Focus on biology, chemistry, and computational biology",
      "Learn lab techniques and procedures",
      "Participate in research projects",
      "Follow advancements in genomics and molecular biology"
    ],
    skills: ["Lab techniques", "Data analysis", "Research methodology", "Scientific writing"],
    education: "Degree in biotechnology, molecular biology, or related field",
    outlook: "Growing field with applications in healthcare, agriculture, and beyond",
    salary: "₹4-30 lakhs per year"
  },
  {
    title: "Environmental Scientist",
    description: "Study environmental conditions and develop solutions to protect the environment.",
    traits: ["Analytical", "MindStyles", "Resilience"],
    score: 0,
    actionableSteps: [
      "Study environmental science fundamentals",
      "Learn about sustainable practices and technologies",
      "Develop field research skills",
      "Understand environmental policy and regulations"
    ],
    skills: ["Environmental analysis", "Conservation", "Sustainable planning", "Research"],
    education: "Environmental science or related degree",
    outlook: "Increasing importance with climate change and sustainability focus",
    salary: "₹5-15 lakhs per year"
  },
  {
    title: "Renewable Energy Engineer",
    description: "Design and develop systems that generate clean, sustainable energy.",
    traits: ["HandsOn", "Innovation", "TechAptitude"],
    score: 0,
    actionableSteps: [
      "Study electrical or mechanical engineering fundamentals",
      "Learn about different renewable energy technologies",
      "Understand energy storage systems",
      "Study energy efficiency principles"
    ],
    skills: ["System design", "Technical problem-solving", "Project management", "Sustainability"],
    education: "Engineering degree with renewable energy specialization",
    outlook: "High growth as countries transition to clean energy",
    salary: "₹6-25 lakhs per year"
  },
  {
    title: "Robotics Engineer",
    description: "Design, build, and maintain robots and automated systems for various applications.",
    traits: ["HandsOn", "TechAptitude", "Analytical"],
    score: 0,
    actionableSteps: [
      "Learn programming for robotics (Python, C++)",
      "Study mechanical and electrical engineering basics",
      "Practice with robotics kits and platforms",
      "Understand AI and computer vision principles"
    ],
    skills: ["Robotics programming", "Mechanical design", "System integration", "Problem-solving"],
    education: "Engineering degree with robotics focus or specialized certifications",
    outlook: "Growing field with applications across industries",
    salary: "₹7-35 lakhs per year"
  },
  {
    title: "Project Manager",
    description: "Plan, execute, and oversee projects from start to finish, ensuring they meet goals.",
    traits: ["Organized", "Leadership", "Adaptability"],
    score: 0,
    actionableSteps: [
      "Learn project management methodologies (Agile, Scrum, etc.)",
      "Get certified in project management (PMP, PRINCE2)",
      "Practice planning and scheduling techniques",
      "Develop team leadership and communication skills"
    ],
    skills: ["Planning", "Team coordination", "Risk management", "Stakeholder communication"],
    education: "Degree with project management certifications",
  },
  {
    title: "Chief Sustainability Officer",
    description: "Lead organizational sustainability initiatives, reducing environmental impact while improving business performance.",
    traits: ["Leadership", "Innovation", "WorkHabits"],
    score: 0,
    actionableSteps: [
      "Learn about environmental management systems",
      "Study corporate sustainability reporting frameworks",
      "Understand sustainable supply chain management",
      "Develop skills in stakeholder engagement"
    ],
    skills: ["Strategic planning", "Environmental knowledge", "Change management", "Reporting"],
    education: "Business or environmental science background with sustainability credentials",
    outlook: "Increasingly important C-suite role as sustainability becomes business-critical",
    salary: "₹15-60 lakhs per year"
  },
  {
    title: "Remote Work Experience Designer",
    description: "Create and implement strategies and systems that optimize remote and hybrid work environments.",
    traits: ["Adaptability", "Innovation", "Helpful"],
    score: 0,
    actionableSteps: [
      "Learn about digital collaboration tools and systems",
      "Study remote work psychology and productivity",
      "Understand virtual team building and engagement",
      "Develop skills in workspace design and ergonomics"
    ],
    skills: ["Digital workplace design", "Change management", "Process optimization", "Employee experience"],
    education: "HR, organizational psychology, or design thinking background",
    outlook: "Growing role as remote and hybrid work models become permanent",
    salary: "₹7-25 lakhs per year"
  },
  {
    title: "Bioinformatics Specialist",
    description: "Apply computational techniques to analyze and interpret biological data, especially in genomics and drug discovery.",
    traits: ["Analytical", "TechAptitude", "MindStyles"],
    score: 0,
    actionableSteps: [
      "Learn programming for biological data analysis",
      "Study genomics and molecular biology fundamentals",
      "Understand bioinformatics algorithms and databases",
      "Practice with real-world biological datasets"
    ],
    skills: ["Computational biology", "Data analysis", "Statistical methods", "Research"],
    education: "Biology background with computer science skills or vice versa",
    outlook: "Expanding field with personalized medicine and genomics advancements",
    salary: "₹7-35 lakhs per year"
  }
];

// Combine original careers with additional careers to get 100+ total
export const careerSuggestions: CareerSuggestion[] = [...originalCareers, ...additionalCareers];

// Career categories are defined later in the file

// Career matching and analysis functions are defined later in the file

export const traitDescriptionsHindi: Record<TraitCategory, string> = {
  MindStyles: "आप नए विचारों की खोज करना और विभिन्न चीजों के बारे में जानना पसंद करते हैं।",
  WorkHabits: "आप संगठित हैं और समय पर कार्य पूरा करने में अच्छे हैं।",
  TeamSpirit: "आप दूसरों के साथ अच्छी तरह से मिलते हैं और एक टीम का हिस्सा बनना पसंद करते हैं।",
  StressManagement: "आपकी शांत रहने और चुनौतीपूर्ण स्थितियों को संभालने की क्षमता।",
  ExpressionStyle: "आप सामाजिक स्थितियों में अपने आप को कैसे व्यक्त करते हैं और बातचीत करते हैं।",
  HandsOn: "आप अपने हाथों से काम करना और भौतिक चीजें बनाना पसंद करते हैं।",
  Analytical: "आप समस्याओं को हल करना और यह समझना पसंद करते हैं कि चीजें कैसे काम करती हैं।",
  Creative: "आप रचनात्मक गतिविधियों के माध्यम से खुद को व्यक्त करना पसंद करते हैं।",
  Helpful: "आप दूसरों की मदद करने और समर्थन करने में संतुष्टि पाते हैं।",
  Leadership: "आप प्रभारी बनने और दूसरों का मार्गदर्शन करने में सहज हैं।",
  Organized: "आप संरचना, स्पष्ट नियमों और व्यवस्थित जानकारी को पसंद करते हैं।",
  TechAptitude: "आपके पास प्रौद्योगिकी को समझने और उसके साथ काम करने की प्राकृतिक क्षमता है।",
  Adaptability: "आप आसानी से नई परिस्थितियों के अनुकूल हो जाते हैं और परिवर्तन को अपनाते हैं।",
  Innovation: "आप बॉक्स के बाहर सोचते हैं और रचनात्मक समाधान निकालते हैं।",
  Resilience: "आप बाधाओं से उबरते हैं और चुनौतियों के बीच दृढ़ रहते हैं।"
};

export const traitDescriptions: Record<TraitCategory, string> = {
  MindStyles: "You enjoy exploring new ideas and learning about different things.",
  WorkHabits: "You're organized and good at completing tasks on time.",
  TeamSpirit: "You get along well with others and enjoy being part of a team.",
  StressManagement: "Your ability to stay calm and handle challenging situations.",
  ExpressionStyle: "How you express yourself and interact in social situations.",
  HandsOn: "You enjoy working with your hands and building physical things.",
  Analytical: "You like solving problems and understanding how things work.",
  Creative: "You enjoy expressing yourself through creative activities.",
  Helpful: "You find satisfaction in helping and supporting others.",
  Leadership: "You're comfortable taking charge and guiding others.",
  Organized: "You prefer structure, clear rules, and organized information.",
  TechAptitude: "You have a natural ability to understand and work with technology.",
  Adaptability: "You easily adjust to new situations and embrace change.",
  Innovation: "You think outside the box and come up with creative solutions.",
  Resilience: "You bounce back from setbacks and persist through challenges."
};

export const generalCareerAdvice = [
  {
    title: "Focus on High-Value Skills",
    description: "Identify and master skills that create disproportionate value. The market rewards those who solve expensive problems - find what few can do but many need, and become exceptional at it."
  },
  {
    title: "Build Multiple Income Streams",
    description: "Never rely on a single source of income. Create additional revenue streams through side businesses, investments, or specialized services. Financial freedom comes from having options."
  },
  {
    title: "Master Communication",
    description: "Your ability to clearly convey ideas and persuade others will multiply the value of all your other skills. Articulate thoughts precisely, both in writing and speaking."
  },
  {
    title: "Own Assets, Not Liabilities",
    description: "Direct your income toward things that generate more income (assets) rather than things that cost you money over time (liabilities). Build a portfolio of income-producing investments."
  },
  {
    title: "Become T-shaped",
    description: "Develop deep expertise in one valuable area while maintaining broad knowledge across related fields. This combination makes you both specialized and adaptable."
  },
  {
    title: "Cultivate a Strong Network",
    description: "Your network expands your opportunities exponentially. Invest time in meaningful relationships with ambitious, ethical people who challenge you to grow."
  },
  {
    title: "Develop Rare Skill Combinations",
    description: "The intersection of two or more valuable skills creates a unique advantage that's hard to replicate. Combine technical knowledge with people skills, creativity with analysis, or domain expertise with business acumen."
  },
  {
    title: "Create Systems for Success",
    description: "Don't rely on motivation or willpower. Build reliable systems and habits that automatically move you toward your goals each day without requiring constant decisions."
  },
  {
    title: "Embrace Calculated Risks",
    description: "Growth happens outside your comfort zone. Take smart risks where the potential upside significantly outweighs the downside, especially earlier in your career when you have time to recover."
  }
];

export const scoringMethodology = {
  questionScoring: "Each question is scored on a 1-5 scale, with 5 representing strong agreement and 1 representing strong disagreement. This provides a nuanced measure of trait intensity rather than a binary yes/no approach.",
  
  traitCalculation: "Trait scores are calculated as the average of all answered questions within that trait category, ensuring that traits with more questions aren't overweighted. For StressManagement, scores are inverted (6 minus the score) so that higher scores represent better stress management ability.",
  
  careerMatching: "Career matches are determined by a weighted scoring algorithm that prioritizes primary traits for each career. The primary trait (first listed) accounts for 50% of the match score, while secondary traits share the remaining 50%. This approach ensures that careers requiring a strong primary trait are matched accordingly.",
  
  interpretationGuidance: "When interpreting results, counselors should focus on patterns across related traits rather than small differences between individual scores. The top three traits and corresponding career matches provide the most meaningful insights, while trait scores below 2.5 may indicate potential areas for personal development."
};

export const counselorGuidelines = [
  {
    area: "Identifying Core Strengths",
    description: "Look beyond the top three traits to identify clusters of related strengths. For example, high scores in Analytical, TechAptitude, and Innovation suggest strong technical problem-solving abilities that could be applied across multiple STEM fields. Consider how these strength clusters might translate to career families rather than specific job titles."
  },
  {
    area: "Addressing Growth Areas",
    description: "Lower scored traits represent potential areas for development, not limitations. Help students create specific action plans to develop these traits if they're important for their desired career paths. For each low-scoring trait, identify 2-3 concrete activities that would help build that capacity through practice and exposure."
  },
  {
    area: "Balancing Interests and Aptitudes",
    description: "Sometimes a student's interests (what they enjoy) may differ from their natural aptitudes (what they're good at). Help them explore careers that can balance both or find ways to incorporate interests into careers that match their strengths. Discuss the concept of 'flow state' where challenges match skills for optimal engagement and satisfaction."
  },
  {
    area: "Exploring Career Clusters",
    description: "Guide students to explore groups of related careers rather than fixating on a single job title. This broadens their options and allows for more flexible career planning. Use the O*NET Career Clusters framework to show how different careers within a cluster share underlying skills and knowledge domains, facilitating lateral movement over time."
  },
  {
    area: "Creating Development Pathways",
    description: "Help students create concrete next steps based on career matches, focusing on education, skill development, and experiential learning opportunities that align with their traits and aspirations. Map out both immediate actions (next 3-6 months) and longer-term development goals (1-3 years) to create a practical roadmap."
  },
  {
    area: "Interpreting Mixed Profiles",
    description: "Some students will show high scores across seemingly contrasting traits, such as both Creative and Analytical, or both Leadership and TeamSpirit. Help them see these combinations as unique strengths that could lead to specialized roles that bridge different domains, like creative technology or collaborative leadership positions."
  },
  {
    area: "Discussing Trait Intensity",
    description: "Very high scores (4.5+) in certain traits may indicate particular passion areas that should be central to career planning. Similarly, particularly low scores (below 2.0) might suggest areas where the student would be consistently drained if required to use these traits extensively in their daily work."
  },
  {
    area: "Contextualizing Results",
    description: "Remind students that these assessments capture a point-in-time snapshot and that traits can develop over time with intention and practice. Discuss how life experiences, education, and personal growth can shape these characteristics, and how the assessment results represent tendencies rather than fixed limitations."
  }
];

export const calculateCareerMatches = (results: AssessmentResult): CareerSuggestion[] => {
  const maxPossibleScore = 5; // Max score on our 1-5 scale
  
  // Create a normalized copy of the results (scale each trait to a 0-1 range)
  const normalizedResults: Record<string, number> = {};
  Object.entries(results).forEach(([trait, score]) => {
    normalizedResults[trait] = score / maxPossibleScore; // Normalize to 0-1 scale
  });
  
  const calculatedSuggestions = careerSuggestions.map(career => {
    let totalScore = 0;
    let maxPossibleScore = 0;
    
    // Calculate weighted trait matching
    // Primary trait (first in array) gets 60% weight
    // Secondary traits share remaining 40% equally
    const primaryTrait = career.traits[0];
    const secondaryTraits = career.traits.slice(1);
    
    // Primary trait (60% weight)
    if (normalizedResults[primaryTrait]) {
      totalScore += normalizedResults[primaryTrait] * 0.6;
      maxPossibleScore += 0.6;
    }
    
    // Secondary traits (40% weight divided equally)
    if (secondaryTraits.length > 0) {
      const secondaryWeight = 0.4 / secondaryTraits.length;
      secondaryTraits.forEach(trait => {
        if (normalizedResults[trait]) {
          totalScore += normalizedResults[trait] * secondaryWeight;
          maxPossibleScore += secondaryWeight;
        }
      });
    }
    
    // Convert to percentage and ensure we don't divide by zero
    let percentageScore = 0;
    if (maxPossibleScore > 0) {
      percentageScore = (totalScore / maxPossibleScore);
    }
    
    // Round to the nearest whole percentage
    const finalScore = Math.min(1, percentageScore); // Cap at 100%
    
    return {
      ...career,
      score: finalScore
    };
  });
  
  // Sort by score descending
  return calculatedSuggestions.sort((a, b) => b.score - a.score);
};

export const getTopTraits = (results: AssessmentResult, count: number = 3): TraitCategory[] => {
  // Filter out traits with low scores (below 2.5) as they're not significant strengths
  const significantTraits = Object.entries(results)
    .filter(([, value]) => value >= 2.5)
    .sort(([, valueA], [, valueB]) => valueB - valueA)
    .map(([trait]) => trait as TraitCategory);
  
  // If we don't have enough significant traits, fall back to the top scores regardless
  if (significantTraits.length < count) {
    return Object.entries(results)
      .sort(([, valueA], [, valueB]) => valueB - valueA)
      .map(([trait]) => trait as TraitCategory)
      .slice(0, count);
  }
  
  return significantTraits.slice(0, count);
};

export const getTotalCareerCount = (): number => {
  return careerSuggestions.length;
};

export const careerCategories = [
  {
    name: "Technology & Digital",
    description: "Careers focused on digital technologies, software development, and IT infrastructure",
    careers: careerSuggestions.filter(career => 
      career.traits.includes("TechAptitude") || 
      career.title.includes("Developer") || 
      career.title.includes("Engineer") ||
      career.title.toLowerCase().includes("tech") ||
      career.title.includes("Data") ||
      career.title.includes("Digital") ||
      career.title.includes("Cloud") ||
      career.title.includes("Cyber")
    )
  },
  {
    name: "Healthcare & Biotechnology",
    description: "Careers in medical services, healthcare administration, biotechnology, and medical research",
    careers: careerSuggestions.filter(career => 
      career.title.includes("Healthcare") ||
      career.title.includes("Medical") ||
      career.title.includes("Health") ||
      career.title.includes("Bio") ||
      career.title.includes("Clinical") ||
      career.title.includes("Pharma") ||
      career.description.toLowerCase().includes("healthcare") ||
      career.description.toLowerCase().includes("medical") ||
      career.description.toLowerCase().includes("health")
    )
  },
  {
    name: "Creative & Design",
    description: "Careers involving artistic expression, design, media production, and creative problem-solving",
    careers: careerSuggestions.filter(career => 
      career.traits.includes("Creative") ||
      career.title.includes("Design") ||
      career.title.includes("Creative") ||
      career.title.includes("Content") ||
      career.title.includes("Art") ||
      career.title.includes("Media") ||
      career.title.includes("UX") ||
      career.title.includes("UI")
    )
  },
  {
    name: "Business & Leadership",
    description: "Careers in business management, entrepreneurship, consulting, and organizational leadership",
    careers: careerSuggestions.filter(career => 
      career.traits.includes("Leadership") ||
      career.title.includes("Manager") ||
      career.title.includes("Director") ||
      career.title.includes("Officer") ||
      career.title.includes("Chief") ||
      career.title.includes("Business") ||
      career.title.includes("Executive") ||
      career.title.includes("Consultant")
    )
  },
  {
    name: "Science & Research",
    description: "Careers focused on scientific research, analysis, and application across various disciplines",
    careers: careerSuggestions.filter(career => 
      career.traits.includes("Analytical") ||
      career.title.includes("Scientist") ||
      career.title.includes("Researcher") ||
      career.title.includes("Analyst") ||
      career.title.includes("Research") ||
      career.description.toLowerCase().includes("research") ||
      career.description.toLowerCase().includes("scientific") ||
      career.description.toLowerCase().includes("laboratory")
    )
  },
  {
    name: "Environment & Sustainability",
    description: "Careers focused on environmental conservation, renewable energy, and sustainable development",
    careers: careerSuggestions.filter(career => 
      career.title.includes("Environmental") ||
      career.title.includes("Sustainable") ||
      career.title.includes("Renewable") ||
      career.title.includes("Green") ||
      career.title.includes("Conservation") ||
      career.description.toLowerCase().includes("environment") ||
      career.description.toLowerCase().includes("sustainable") ||
      career.description.toLowerCase().includes("renewable")
    )
  },
  {
    name: "Finance & Analytics",
    description: "Careers in financial services, data analysis, risk management, and investment",
    careers: careerSuggestions.filter(career => 
      career.title.includes("Financial") ||
      career.title.includes("Finance") ||
      career.title.includes("Analyst") ||
      career.title.includes("Investment") ||
      career.title.includes("Banking") ||
      career.description.toLowerCase().includes("financial") ||
      career.description.toLowerCase().includes("finance") ||
      career.traits.includes("Analytical") && 
      (career.description.toLowerCase().includes("data") || 
       career.description.toLowerCase().includes("analytics"))
    )
  },
  {
    name: "Education & Training",
    description: "Careers focused on teaching, training, coaching, and educational development",
    careers: careerSuggestions.filter(career => 
      career.title.includes("Education") ||
      career.title.includes("Teacher") ||
      career.title.includes("Trainer") ||
      career.title.includes("Coach") ||
      career.title.includes("Learning") ||
      career.title.includes("EdTech") ||
      career.traits.includes("Helpful") && 
      career.description.toLowerCase().includes("education")
    )
  }
];

export const ensureCategorization = () => {
  // Get all categorized career titles
  const categorizedTitles = new Set<string>();
  careerCategories.forEach(category => {
    category.careers.forEach(career => {
      categorizedTitles.add(career.title);
    });
  });
  
  // Find uncategorized careers
  const uncategorizedCareers = careerSuggestions.filter(
    career => !categorizedTitles.has(career.title)
  );
  
  // Add an "Other Emerging Careers" category if needed
  if (uncategorizedCareers.length > 0) {
    careerCategories.push({
      name: "Other Emerging Careers",
      description: "Other innovative and emerging career paths across various industries",
      careers: uncategorizedCareers
    });
  }
  
  return careerCategories;
};

ensureCategorization();
