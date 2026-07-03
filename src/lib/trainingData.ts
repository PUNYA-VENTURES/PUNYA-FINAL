/* Training Data for Pillar and Course Management */

// Import training images
import employeeEngagementImg from '../assets/Training section Image/Employee Engagement.png';
import employeeWellbeingResilienceImg from '../assets/Training section Image/Employee Weelbeing.png';
import communicationEffectivenessImg from '../assets/Training section Image/Communication & Interpersonal Effectiveness.png';
import softSkillsExcellenceImg from '../assets/Training section Image/soft skills & professional excellence.png';
import coachingMentoringImg from '../assets/Training section Image/coaching & mentoring.png';
import leadershipDevelopmentImg from '../assets/Training section Image/Leadership & Development.png';
import outdoorExperientialImg from '../assets/Training section Image/outdoor & experiential learning.png';
import teamBuildingBondingImg from '../assets/Training section Image/team building and team bonding.png';
import employeeMotivationOwnershipImg from '../assets/Training section Image/Employee motivation and ownership.jpg';
import cultureBuildingImg from '../assets/Training section Image/culture building.jpg';
import recognitionAppreciationImg from '../assets/Training section Image/recognition and appreciation.jpg';
import employeeExperienceImg from '../assets/Training section Image/employee expereince.jpg';
import collaborationTrustBuildingImg from '../assets/Training section Image/collaboration and trust building.png';
import stressManagementResilienceImg from '../assets/Training section Image/stress management and ressilience.jpg';
import mindfulnessMentalWellnessImg from '../assets/Training section Image/mindfullness and mental welness.jpg';
import yogaBreathingTechniquesImg from '../assets/Training section Image/yoga and breathing techniques.jpg';
import meditationProgramsImg from '../assets/Training section Image/meditation programs.png';
import workLifeIntegrationImg from '../assets/Training section Image/worklife integration.png';
import workplaceWellnessInitiativesImg from '../assets/Training section Image/workplace wellness initiatives.jpg';
import thriveAtWorkImg from '../assets/Training section Image/Thrive at work.png';
import resilientWorkforceProgramImg from '../assets/Training section Image/resilient workforce program.png';
import mentalFitnessForPeakPerformanceImg from '../assets/Training section Image/mental fitness for peak performance.png';
import mindfulnessAtWorkImg from '../assets/Training section Image/Mindfulness at work.png';
import corporateMentalHealthEmotionalWellbeingImg from '../assets/Training section Image/Corporate Mental Health & Emotional Wellbeing.png';
import managerAsWellbeingChampionImg from '../assets/Training section Image/Manager as wellbeing champion.png';
import workplaceYogaMeditationBreathworkImg from '../assets/Training section Image/Workplace Yoga, Meditation & Breathwork.png';
import mindfulLeadershipImg from '../assets/Training section Image/mindful leadership.png';
import psychologicalSafetyTrustImg from '../assets/Training section Image/physcological safety and trust.png';
import flourishingTeamsImg from '../assets/Training section Image/Flourishing Teams.png';
import communicationExcellenceImg from '../assets/Training section Image/communication excellence.png';
import presentationPublicSpeakingImg from '../assets/Training section Image/presentation and public speaking.png';
import interpersonalSkillsImg from '../assets/Training section Image/interpersonal skills.png';
import conflictResolutionImg from '../assets/Training section Image/conflict resolution.png';
import influencingSkillsImg from '../assets/Training section Image/influencing skills.jpg';
import customerCommunicationImg from '../assets/Training section Image/customer communication.png';
import emotionalIntelligenceImg from '../assets/Training section Image/emotional intellegence.png';
import professionalEffectivenessImg from '../assets/Training section Image/proffessional effectiveness.png';
import businessEtiquetteImg from '../assets/Training section Image/business etiguette.png';
import problemSolvingDecisionMakingImg from '../assets/Training section Image/problem solving and decision making.png';
import adaptabilityAgilityImg from '../assets/Training section Image/adaptablity and agility.png';
import workplaceExcellenceImg from '../assets/Training section Image/workplace excellence.png';
import executiveCoachingImg from '../assets/Training section Image/Executive coaching.jpg';
import leadershipCoachingImg from '../assets/Training section Image/Leadership coaching.png';
import performanceCoachingImg from '../assets/Training section Image/Performance coaching.png';
import careerCoachingImg from '../assets/Training section Image/career coaching.png';
import mentoringProgramsImg from '../assets/Training section Image/mentoring program.png';
import teamCoachingImg from '../assets/Training section Image/Team coaching.png';
import emergingLeadersProgramImg from '../assets/Training section Image/Leadership Retreat.png';
import firstTimeManagerDevelopmentImg from '../assets/Training section Image/First Time Manager development.png';
import strategicLeadershipImg from '../assets/Training section Image/Strategic Leadership.png';
import leadershipCommunicationImg from '../assets/Training section Image/Leadership Communication.png';
import peopleLeadershipImg from '../assets/Training section Image/People Leadership.png';
import changeLeadershipImg from '../assets/Training section Image/Change Leadership.jpg';
import adventureBasedLearningImg from '../assets/Training section Image/Adventure based learning.png';
import teamChallengesImg from '../assets/Training section Image/Team Challenges.png';
import experientialWorkshopsImg from '../assets/Training section Image/Experiential Learning Labs.png';
import outdoorLeadershipLabsImg from '../assets/Training section Image/outdoor & experiential learning.png';
import problemSolvingExpeditionsImg from '../assets/Training section Image/problem solving and decision making.png';
import collaborativeLearningActivitiesImg from '../assets/Training section Image/Organizational Development Interventions.png';

export type DeliveryMode = "In-Person" | "Virtual" | "Hybrid" | "Blended";
export type SkillLevel = "Beginner" | "Intermediate" | "Advanced" | "All Levels";

export interface Course {
  id: string;
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  duration: string;
  deliveryMode: DeliveryMode;
  skillLevel: SkillLevel;
  programFormat?: string;
  certificate: boolean;
  pillarSlug: string;
  pillarTitle: string;
  imageUrl: string;
  featured?: boolean;
  corporateCustomization?: string;
  overview: string;
  type?: "signature";
  categories?: string[];
  benefits: string[];
  modules: {
    number: number;
    title: string;
    description: string;
  }[];
  idealFor: string[];
  price?: number;
  contactForPricing?: boolean;
  signature?: boolean;
}

export interface Pillar {
  id: string;
  slug: string;
  title: string;
  blurb: string;
  longDescription: string;
  imageUrl?: string;
  courses: string[]; // course slugs
}

const courseImageMap: Record<string, string> = {
  "employee-engagement": employeeEngagementImg,
  "employee-wellbeing-resilience": employeeWellbeingResilienceImg,
  "communication-effectiveness": communicationEffectivenessImg,
  "soft-skills-excellence": softSkillsExcellenceImg,
  "coaching-mentoring": coachingMentoringImg,
  "leadership-development": leadershipDevelopmentImg,
  "outdoor-experiential": outdoorExperientialImg,
  "team-building-bonding": teamBuildingBondingImg,
  "employee-motivation-ownership": employeeMotivationOwnershipImg,
  "culture-building": cultureBuildingImg,
  "recognition-appreciation": recognitionAppreciationImg,
  "employee-experience": employeeExperienceImg,
  "collaboration-trust-building": collaborationTrustBuildingImg,
  "stress-management-resilience": stressManagementResilienceImg,
  "mindfulness-mental-wellness": mindfulnessMentalWellnessImg,
  "yoga-breathing-techniques": yogaBreathingTechniquesImg,
  "meditation-programs": meditationProgramsImg,
  "work-life-integration": workLifeIntegrationImg,
  "workplace-wellness-initiatives": workplaceWellnessInitiativesImg,
  "thrive-at-work": thriveAtWorkImg,
  "resilient-workforce-program": resilientWorkforceProgramImg,
  "mental-fitness-for-peak-performance": mentalFitnessForPeakPerformanceImg,
  "mindfulness-at-work": mindfulnessAtWorkImg,
  "corporate-mental-health-emotional-wellbeing": corporateMentalHealthEmotionalWellbeingImg,
  "manager-as-wellbeing-champion": managerAsWellbeingChampionImg,
  "workplace-yoga-meditation-breathwork": workplaceYogaMeditationBreathworkImg,
  "mindful-leadership": mindfulLeadershipImg,
  "psychological-safety-trust": psychologicalSafetyTrustImg,
  "flourishing-teams": flourishingTeamsImg,
  "communication-excellence": communicationExcellenceImg,
  "presentation-public-speaking": presentationPublicSpeakingImg,
  "interpersonal-skills": interpersonalSkillsImg,
  "conflict-resolution": conflictResolutionImg,
  "influencing-skills": influencingSkillsImg,
  "customer-communication": customerCommunicationImg,
  "emotional-intelligence": emotionalIntelligenceImg,
  "professional-effectiveness": professionalEffectivenessImg,
  "business-etiquette": businessEtiquetteImg,
  "problem-solving-decision-making": problemSolvingDecisionMakingImg,
  "adaptability-agility": adaptabilityAgilityImg,
  "workplace-excellence": workplaceExcellenceImg,
  "executive-coaching": executiveCoachingImg,
  "leadership-coaching": leadershipCoachingImg,
  "performance-coaching": performanceCoachingImg,
  "career-coaching": careerCoachingImg,
  "mentoring-programs": mentoringProgramsImg,
  "team-coaching": teamCoachingImg,
  "emerging-leaders-program": emergingLeadersProgramImg,
  "first-time-manager-development": firstTimeManagerDevelopmentImg,
  "strategic-leadership": strategicLeadershipImg,
  "leadership-communication": leadershipCommunicationImg,
  "people-leadership": peopleLeadershipImg,
  "change-leadership": changeLeadershipImg,
  "adventure-based-learning": adventureBasedLearningImg,
  "team-challenges": teamChallengesImg,
  "experiential-workshops": experientialWorkshopsImg,
  "outdoor-leadership-labs": outdoorLeadershipLabsImg,
  "problem-solving-expeditions": problemSolvingExpeditionsImg,
  "collaborative-learning-activities": collaborativeLearningActivitiesImg,
};

const trainingData = {
  pillars: [
    {
      id: "1",
      slug: "employee-engagement",
      title: "Employee Engagement",
      blurb: "Creating connected, motivated and purpose-driven workplaces.",
      longDescription:
        "Build thriving workplaces where employees feel valued, connected, and empowered to contribute their best. Our employee engagement programs strengthen collaboration, foster psychological safety, and create cultures where people want to stay, grow, and excel.",
      imageUrl: employeeEngagementImg,
      courses: [
        "team-building-bonding",
        "employee-motivation-ownership",
        "culture-building",
        "recognition-appreciation",
        "employee-experience",
        "collaboration-trust-building",
        "flourishing-teams",
        "thrive-at-work",
      ],
    },
    {
      id: "2",
      slug: "employee-wellbeing-resilience",
      title: "Employee Wellbeing & Resilience",
      blurb: "Building resilience, balance and sustained energy at work.",
      longDescription:
        "Nurture resilient, balanced, and energized teams through holistic wellbeing practices. Our programs build mental fitness, restore energy, and protect focus—so people can perform sustainably without burning out.",
      imageUrl: courseImageMap["employee-wellbeing-resilience"],
      courses: [
        "stress-management-resilience",
        "mindfulness-mental-wellness",
        "yoga-breathing-techniques",
        "meditation-programs",
        "work-life-integration",
        "workplace-wellness-initiatives",
        "resilient-workforce-program",
        "mental-fitness-for-peak-performance",
        "mindfulness-at-work",
        "corporate-mental-health-emotional-wellbeing",
        "workplace-yoga-meditation-breathwork",
      ],
    },
    {
      id: "3",
      slug: "communication-effectiveness",
      title: "Communication & Interpersonal Effectiveness",
      blurb: "Sharpening clarity, influence and connection across teams.",
      longDescription:
        "Master the conversations that move people, ideas, and decisions forward. Build executive presence, navigate difficult discussions, and tell stories that resonate across cultures and contexts.",
      imageUrl: courseImageMap["communication-effectiveness"],
      courses: [
        "communication-excellence",
        "presentation-public-speaking",
        "interpersonal-skills",
        "conflict-resolution",
        "influencing-skills",
        "customer-communication",
        "psychological-safety-trust",
      ],
    },
    {
      id: "4",
      slug: "soft-skills-excellence",
      title: "Soft Skills & Professional Excellence",
      blurb: "Strengthening professional presence, agility and collaborative effectiveness.",
      longDescription:
        "Develop the refined fundamentals of modern professional life. From personal branding to critical thinking, equip yourself with the quiet skills that compound into sustained professional excellence.",
      imageUrl: courseImageMap["soft-skills-excellence"],
      courses: [
        "emotional-intelligence",
        "professional-effectiveness",
        "business-etiquette",
        "problem-solving-decision-making",
        "adaptability-agility",
        "workplace-excellence",
      ],
    },
    {
      id: "5",
      slug: "coaching-mentoring",
      title: "Coaching & Mentoring",
      blurb: "Structured coaching journeys to grow individuals and teams.",
      longDescription:
        "Unlock the potential in leaders and teams through confidential, structured, and transformative one to one journeys. Build a culture of growth through coaching and mentoring.",
      imageUrl: courseImageMap["coaching-mentoring"],
      courses: [
        "executive-coaching",
        "leadership-coaching",
        "performance-coaching",
        "career-coaching",
        "mentoring-programs",
        "team-coaching",
      ],
    },
    {
      id: "6",
      slug: "leadership-development",
      title: "Leadership Development",
      blurb: "Developing confident leaders for every level of the organisation.",
      longDescription:
        "Develop considered programs for first-time, mid, and senior leaders. Master the leap from doer to decision-maker and lead with strategic thinking and executive presence.",
      imageUrl: courseImageMap["leadership-development"],
      courses: [
        "emerging-leaders-program",
        "first-time-manager-development",
        "strategic-leadership",
        "leadership-communication",
        "people-leadership",
        "change-leadership",
        "manager-as-wellbeing-champion",
        "mindful-leadership",
      ],
    },
    {
      id: "7",
      slug: "outdoor-experiential",
      title: "Outdoor & Experiential Learning",
      blurb: "Immersive outdoor experiences that activate trust, teamwork and learning.",
      longDescription:
        "Transform teams through immersive offsites in nature. Make decisions under real constraints, away from the desk, and turn shared challenge into shared belief.",
      imageUrl: courseImageMap["outdoor-experiential"],
      courses: [
        "adventure-based-learning",
        "team-challenges",
        "experiential-workshops",
        "outdoor-leadership-labs",
        "problem-solving-expeditions",
        "collaborative-learning-activities",
      ],
    },
  ] as Pillar[],

  courses: [
    // Employee Engagement Courses
    {
      id: "c1",
      slug: "team-building-bonding",
      title: "Team Building & Team Bonding",
      description: "Strong teams are the foundation of organizational success. This program is designed to strengthen collaboration, trust, and interpersonal connections among team members through engaging and experiential learning activities.",
      longDescription:
        "Strong teams are the foundation of organizational success. This program is designed to strengthen collaboration, trust, and interpersonal connections among team members through engaging and experiential learning activities. Participants develop stronger working relationships, improve communication, and learn how to work together more effectively toward shared goals. Through a blend of structured workshops, team challenges, and interactive experiences, the program fosters a culture of collaboration, engagement, and collective success.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "All Levels" as SkillLevel,
      certificate: true,
      pillarSlug: "employee-engagement",
      pillarTitle: "Employee Engagement",
      overview:
        "Strong teams are the foundation of organizational success. This program is designed to strengthen collaboration, trust, and interpersonal connections among team members through engaging and experiential learning activities. Participants develop stronger working relationships, improve communication, and learn how to work together more effectively toward shared goals. Through a blend of structured workshops, team challenges, and interactive experiences, the program fosters a culture of collaboration, engagement, and collective success.",
      benefits: [
        "Stronger teamwork and collaboration",
        "Improved trust and workplace relationships",
        "Enhanced communication and interpersonal skills",
        "Greater employee engagement and team cohesion",
        "Better cross-functional collaboration",
        "Increased team effectiveness and performance",
      ],
      modules: [
        {
          number: 1,
          title: "Team Building Workshops",
          description: "Participants engage in structured activities designed to strengthen teamwork, communication, and collaboration. These workshops help teams understand group dynamics, leverage individual strengths, and work more effectively toward common objectives.",
        },
        {
          number: 2,
          title: "Team Bonding Activities",
          description: "Strong relationships are essential for high-performing ok teams. Through interactive bonding exercises, participants build trust, improve workplace connections, and create a more positive and supportive team environment.",
        },
        {
          number: 3,
          title: "Collaborative Challenges",
          description: "Teams participate in problem-solving and group-based challenges that encourage cooperation and collective thinking. These activities help participants develop teamwork skills while improving communication and decision-making under pressure.",
        },
        {
          number: 4,
          title: "Trust Building Exercises",
          description: "Trust is the foundation of effective teamwork and collaboration. Participants engage in activities that strengthen mutual respect, reliability, and confidence in one another, helping create stronger and more cohesive teams.",
        },
        {
          number: 5,
          title: "Indoor Team Engagement Programs",
          description: "These interactive indoor activities are designed to increase participation, engagement, and team interaction. Participants develop stronger communication and collaboration skills in a fun and structured learning environment.",
        },
        {
          number: 6,
          title: "Outdoor Team Development Programs",
          description: "Experiential outdoor activities provide opportunities for participants to step outside their comfort zones and work together in dynamic situations. These programs focus on leadership, teamwork, problem-solving, and relationship building.",
        },
        {
          number: 7,
          title: "Cross-Functional Collaboration Activities",
          description: "Effective collaboration across departments is essential for organizational success. Participants learn how to break down silos, improve communication across teams, and build stronger partnerships that support shared business goals.",
        },
      ],
      idealFor: [
        "Individual Contributors",
        "Team Leaders & Managers",
        "Senior Leaders",
        "Cross-Functional Teams",
        "HR & People Professionals",
      ],
      corporateCustomization:
        "Available based on team size, organizational objectives, and preferred activity format.",
      imageUrl: courseImageMap["team-building-bonding"],
      featured: true,
    },
    {
      id: "c2",
      slug: "employee-motivation-ownership",
      title: "Employee Motivation & Ownership",
      description: "Employee motivation is driven by purpose, accountability, and a sense of ownership.",
      longDescription:
        "Employee motivation is driven by purpose, accountability, and a sense of ownership. This program helps participants develop the mindset and skills needed to stay engaged, take initiative, and contribute meaningfully to organizational success through interactive discussions, practical activities, and real-world workplace applications.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "Intermediate" as SkillLevel,
      certificate: true,
      pillarSlug: "employee-engagement",
      pillarTitle: "Employee Engagement",
      overview:
        "Employee motivation is driven by purpose, accountability, and a sense of ownership. This program helps participants develop the mindset and skills needed to stay engaged, take initiative, and contribute meaningfully to organizational success through interactive discussions, practical activities, and real-world workplace applications.",
      benefits: [
        "Increased accountability and ownership of responsibilities",
        "Greater motivation and engagement at work",
        "Improved initiative and proactive problem-solving",
        "Stronger resilience and adaptability",
        "Enhanced workplace collaboration and positivity",
        "Better alignment between individual and organizational goals",
      ],
      modules: [
        {
          number: 1,
          title: "Personal Accountability",
          description: "Understanding the importance of taking responsibility for actions, decisions, and outcomes. Participants learn practical ways to improve reliability, meet commitments, and consistently deliver results.",
        },
        {
          number: 2,
          title: "Ownership Mindset",
          description: "Developing the habit of taking initiative and thinking beyond assigned responsibilities. Participants learn how to proactively solve problems and contribute greater value to the organization.",
        },
        {
          number: 3,
          title: "Purpose-Driven Performance",
          description: "Exploring the connection between personal values and organizational goals. Participants learn how to stay motivated, focused, and engaged through meaningful work.",
        },
        {
          number: 4,
          title: "Growth Mindset",
          description: "Building the ability to embrace challenges, learn from feedback, and turn setbacks into opportunities for improvement. Participants develop habits that support continuous learning and resilience.",
        },
        {
          number: 5,
          title: "Employee Empowerment",
          description: "Understanding the role of confidence, autonomy, and decision-making in workplace success. Participants learn how to take ownership of their growth and contribute more effectively.",
        },
        {
          number: 6,
          title: "Positive Workplace Attitude",
          description: "Cultivating a solution-focused mindset that enhances collaboration, productivity, and workplace relationships. Participants learn strategies to maintain positivity during challenges and change.",
        },
      ],
      idealFor: [
        "Individual Contributors",
        "Team Leaders & Managers",
        "Senior Leaders",
      ],
      corporateCustomization:
        "Available based on team size, organizational objectives, and preferred activity format.",
      imageUrl: courseImageMap["employee-motivation-ownership"],
    },
    {
      id: "c3",
      slug: "culture-building",
      title: "Culture Building",
      description: "This program helps employees understand and contribute to a positive, inclusive, and values-driven work environment through practical learning experiences, discussions, and activities that strengthen alignment, respect, connection, and shared purpose.",
      longDescription:
        "This program helps employees understand and contribute to a positive, inclusive, and values-driven work environment through practical learning experiences, discussions, and activities that strengthen alignment, respect, connection, and shared purpose.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "Intermediate" as SkillLevel,
      certificate: true,
      pillarSlug: "employee-engagement",
      pillarTitle: "Employee Engagement",
      overview:
        "This program helps employees understand and contribute to a positive, inclusive, and values-driven work environment through practical learning experiences, discussions, and activities that strengthen alignment, respect, connection, and shared purpose.",
      benefits: [
        "Stronger alignment with organizational values",
        "Improved workplace respect and collaboration",
        "Greater awareness of diversity and inclusion",
        "Enhanced employee engagement and belonging",
        "Stronger team relationships and trust",
        "Positive contribution to organizational culture",
      ],
      modules: [
        {
          number: 1,
          title: "Organizational Values Workshops",
          description: "Helping employees understand the organization's core values and how they influence daily decisions, behaviors, and workplace interactions.",
        },
        {
          number: 2,
          title: "Culture Alignment Programs",
          description: "Focusing on aligning employee behaviors and attitudes with organizational goals, expectations, and the desired workplace culture.",
        },
        {
          number: 3,
          title: "Workplace Respect Initiatives",
          description: "Promoting respectful communication, professionalism, and positive workplace relationships that support collaboration and trust.",
        },
        {
          number: 4,
          title: "Diversity & Inclusion Awareness",
          description: "Building awareness of diverse perspectives and inclusive behaviors that create a welcoming and equitable workplace for everyone.",
        },
        {
          number: 5,
          title: "Belonging & Connection Programs",
          description: "Strengthening employee engagement by fostering meaningful connections, teamwork, and a stronger sense of belonging.",
        },
        {
          number: 6,
          title: "Culture Transformation Programs",
          description: "Supporting employees in adapting to cultural changes and reinforcing behaviors that contribute to a positive organizational environment.",
        },
      ],
      idealFor: [
        "Individual Contributors",
        "Team Leaders & Managers",
        "HR & People Professionals",
      ],
      corporateCustomization:
        "Available based on team size, organizational objectives, and preferred activity format.",
      imageUrl: courseImageMap["culture-building"],
    },
    {
      id: "c4",
      slug: "recognition-appreciation",
      title: "Recognition & Appreciation",
      description: "Recognition and appreciation play a vital role in creating an engaged, motivated, and high-performing workforce.",
      longDescription:
        "Recognition and appreciation play a vital role in creating an engaged, motivated, and high-performing workforce. This program helps organizations build a culture where employees feel valued for their contributions through meaningful recognition practices, appreciation initiatives, and employee-centric experiences.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "All Levels" as SkillLevel,
      certificate: true,
      pillarSlug: "employee-engagement",
      pillarTitle: "Employee Engagement",
      overview:
        "Recognition and appreciation play a vital role in creating an engaged, motivated, and high-performing workforce. This program helps organizations build a culture where employees feel valued for their contributions through meaningful recognition practices, appreciation initiatives, and employee-centric experiences.",
      benefits: [
        "Stronger culture of recognition and appreciation",
        "Increased employee motivation and engagement",
        "Improved workplace morale and positivity",
        "Enhanced team relationships and collaboration",
        "Greater employee satisfaction and retention",
        "Better alignment between recognition and performance",
      ],
      modules: [
        {
          number: 1,
          title: "Recognition Culture Programs",
          description: "Creating a workplace culture where achievements, efforts, and positive contributions are consistently acknowledged and celebrated.",
        },
        {
          number: 2,
          title: "Peer Recognition Initiatives",
          description: "Encouraging employees to recognize and appreciate the efforts of their colleagues, fostering stronger relationships and team spirit.",
        },
        {
          number: 3,
          title: "Appreciation Practices",
          description: "Exploring simple and effective ways to express gratitude and appreciation that enhance employee motivation and workplace positivity.",
        },
        {
          number: 4,
          title: "Celebrating Success",
          description: "Learning how to recognize individual, team, and organizational achievements in ways that reinforce engagement and performance.",
        },
        {
          number: 5,
          title: "Employee Reward Frameworks",
          description: "Understanding structured approaches to rewarding employee contributions while ensuring fairness, consistency, and alignment with organizational goals.",
        },
        {
          number: 6,
          title: "Employee Experience Programs",
          description: "Focusing on creating positive workplace experiences that make employees feel valued, supported, and connected to the organization.",
        },
      ],
      idealFor: [
        "Team Leaders & Managers",
        "Senior Leaders",
        "HR & People Professionals",
      ],
      corporateCustomization:
        "Available based on team size, organizational objectives, and preferred activity format.",
      imageUrl: courseImageMap["recognition-appreciation"],
    },
    {
      id: "c5",
      slug: "employee-experience",
      title: "Employee Experience",
      description: "Employee experience plays a key role in attracting, engaging, and retaining talent.",
      longDescription:
        "Employee experience plays a key role in attracting, engaging, and retaining talent. This program helps organizations create meaningful experiences across the employee journey through practical strategies that enhance engagement, strengthen culture, and improve overall workplace satisfaction.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "Intermediate" as SkillLevel,
      certificate: true,
      pillarSlug: "employee-engagement",
      pillarTitle: "Employee Engagement",
      overview:
        "Employee experience plays a key role in attracting, engaging, and retaining talent. This program helps organizations create meaningful experiences across the employee journey through practical strategies that enhance engagement, strengthen culture, and improve overall workplace satisfaction.",
      benefits: [
        "Improved employee engagement and workplace satisfaction",
        "Stronger employee retention and reduced turnover",
        "Enhanced employee lifecycle experiences",
        "Better understanding of employee needs and expectations",
        "Stronger employer brand and organizational reputation",
        "More positive and employee-centric workplace culture",
      ],
      modules: [
        {
          number: 1,
          title: "Engagement Surveys",
          description: "Learn how to gather and analyze employee feedback through effective engagement surveys. Participants explore ways to convert insights into meaningful workplace improvements.",
        },
        {
          number: 2,
          title: "Workplace Experience Design",
          description: "Understand the factors that influence employees' day-to-day workplace experiences. Participants learn how to create environments and processes that support engagement and productivity.",
        },
        {
          number: 3,
          title: "Employee Lifecycle Programs",
          description: "Explore strategies for enhancing employee experiences at every stage of the employee journey. Participants learn how to strengthen onboarding, development, retention, and transition processes.",
        },
        {
          number: 4,
          title: "Workplace Happiness Initiatives",
          description: "Discover practical approaches to improving employee well-being, motivation, and workplace satisfaction. Participants learn how to foster a positive and supportive work environment.",
        },
        {
          number: 5,
          title: "Retention Strategies",
          description: "Learn effective techniques for improving employee retention and reducing turnover. Participants explore key drivers of employee loyalty and long-term commitment.",
        },
        {
          number: 6,
          title: "Employer Branding Workshops",
          description: "Understand how employer branding influences talent attraction and retention. Participants learn how to showcase organizational culture, values, and employee value propositions effectively.",
        },
      ],
      idealFor: [
        "Team Leaders & Managers",
        "Senior Leaders",
        "HR & People Professionals",
      ],
      corporateCustomization:
        "Available based on team size, organizational objectives, and preferred activity format.",
      imageUrl: courseImageMap["employee-experience"],
    },
    {
      id: "c6",
      slug: "collaboration-trust-building",
      title: "Collaboration & Trust Building",
      description: "Strong collaboration and trust are the foundation of high-performing teams.",
      longDescription:
        "Strong collaboration and trust are the foundation of high-performing teams. This program helps participants build stronger workplace relationships, improve teamwork, and foster a culture of trust through practical activities, discussions, and collaborative learning experiences.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "All Levels" as SkillLevel,
      certificate: true,
      pillarSlug: "employee-engagement",
      pillarTitle: "Employee Engagement",
      overview:
        "Strong collaboration and trust are the foundation of high-performing teams. This program helps participants build stronger workplace relationships, improve teamwork, and foster a culture of trust through practical activities, discussions, and collaborative learning experiences.",
      benefits: [
        "Stronger trust and workplace relationships",
        "Improved collaboration across teams and departments",
        "Enhanced communication and teamwork",
        "Greater psychological safety and employee confidence",
        "Better cross-functional alignment",
        "Increased team effectiveness and productivity",
      ],
      modules: [
        {
          number: 1,
          title: "High-Trust Team Development",
          description: "Learn the foundations of trust and its impact on communication, collaboration, and team performance. Participants explore strategies for building credibility, reliability, and mutual respect.",
        },
        {
          number: 2,
          title: "Relationship Building",
          description: "Develop stronger professional relationships through effective communication and meaningful workplace interactions. Participants learn techniques to enhance connection, cooperation, and teamwork.",
        },
        {
          number: 3,
          title: "Cross-Functional Alignment",
          description: "Understand how teams and departments can work together toward shared goals. Participants learn strategies to improve coordination, collaboration, and organizational alignment.",
        },
        {
          number: 4,
          title: "Psychological Safety",
          description: "Explore ways to create an environment where employees feel comfortable sharing ideas, asking questions, and contributing openly. Participants learn practices that support inclusion, trust, and innovation.",
        },
        {
          number: 5,
          title: "Workplace Harmony",
          description: "Learn how to build positive workplace relationships and handle differences constructively. Participants gain practical approaches for fostering a respectful and supportive work culture.",
        },
        {
          number: 6,
          title: "Team Effectiveness",
          description: "Discover the key elements of high-performing teams. Participants learn how to strengthen accountability, leverage team strengths, and achieve better collective outcomes.",
        },
      ],
      idealFor: [
        "Individual Contributors",
        "Team Leaders & Managers",
        "Senior Leaders",
        "Cross-Functional Teams",
      ],
      corporateCustomization:
        "Available based on team size, organizational objectives, and preferred activity format.",
      imageUrl: courseImageMap["collaboration-trust-building"],
    },

    // Employee Wellbeing & Resilience Courses
    {
      id: "c7",
      slug: "stress-management-resilience",
      title: "Stress Management & Resilience",
      description:
        "In today's fast-paced work environment, employees often face increasing pressure, change, and workplace challenges. This program helps participants develop practical strategies to manage stress effectively, build emotional resilience, maintain well-being, and adapt confidently to changing situations while sustaining productivity and performance.",
      longDescription:
        "In today's fast-paced work environment, employees often face increasing pressure, change, and workplace challenges. This program helps participants develop practical strategies to manage stress effectively, build emotional resilience, maintain well-being, and adapt confidently to changing situations while sustaining productivity and performance.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "All Levels" as SkillLevel,
      certificate: true,
      pillarSlug: "employee-wellbeing-resilience",
      pillarTitle: "Employee Wellbeing & Resilience",
      overview:
        "In today's fast-paced work environment, employees often face increasing pressure, change, and workplace challenges.",
      benefits: [
        "Improved ability to manage workplace stress",
        "Increased resilience during challenges and change",
        "Better emotional well-being and self-awareness",
        "Reduced risk of burnout and fatigue",
        "Enhanced adaptability and problem-solving skills",
        "Greater overall workplace engagement and productivity",
      ],
      modules: [
        {
          number: 1,
          title: "Workplace Stress Management",
          description:
            "Understanding common workplace stressors and learning practical techniques to manage pressure, maintain focus, and improve overall well-being.",
        },
        {
          number: 2,
          title: "Burnout Prevention",
          description:
            "Recognizing the signs of burnout and exploring proactive strategies to maintain energy, motivation, and a healthy work-life balance.",
        },
        {
          number: 3,
          title: "Emotional Resilience",
          description:
            "Building the ability to handle challenges, setbacks, and workplace pressures with confidence, composure, and a positive outlook.",
        },
        {
          number: 4,
          title: "Adaptability",
          description:
            "Developing the flexibility to embrace change, adjust to new situations, and remain effective in dynamic work environments.",
        },
        {
          number: 5,
          title: "Positive Mental Habits",
          description:
            "Cultivating constructive thinking patterns and daily habits that support emotional well-being, productivity, and personal growth.",
        },
        {
          number: 6,
          title: "Coping Strategies",
          description:
            "Learning healthy coping mechanisms to manage stress, overcome challenges, and maintain mental and emotional balance.",
        },
      ],
      idealFor: [
        "Individual Contributors",
        "Team Leaders & Managers",
        "Senior Leaders",
        "HR & People Professionals",
      ],
      corporateCustomization:
        "Available based on team size, organizational objectives, learning outcomes, and preferred activity format.",
      imageUrl: courseImageMap["stress-management-resilience"],
    },
    {
      id: "c8",
      slug: "mindfulness-mental-wellness",
      title: "Mindfulness & Mental Wellness",
      description:
        "Employee well-being is essential for sustained performance, engagement, and workplace satisfaction. This program helps participants develop mindfulness practices, strengthen mental fitness, improve focus, and cultivate positive habits that support emotional well-being, resilience, and overall workplace effectiveness.",
      longDescription:
        "Employee well-being is essential for sustained performance, engagement, and workplace satisfaction. This program helps participants develop mindfulness practices, strengthen mental fitness, improve focus, and cultivate positive habits that support emotional well-being, resilience, and overall workplace effectiveness.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "All Levels" as SkillLevel,
      certificate: true,
      pillarSlug: "employee-wellbeing-resilience",
      pillarTitle: "Employee Wellbeing & Resilience",
      overview:
        "Employee well-being is essential for sustained performance, engagement, and workplace satisfaction.",
      benefits: [
        "Improved focus and concentration",
        "Enhanced emotional awareness and self-management",
        "Better stress management and mental well-being",
        "Increased resilience and emotional balance",
        "Stronger positive thinking and workplace attitude",
        "Greater overall engagement and productivity",
      ],
      modules: [
        {
          number: 1,
          title: "Mindfulness at Work",
          description:
            "Learning practical mindfulness techniques to stay present, manage distractions, reduce stress, and improve workplace focus and productivity.",
        },
        {
          number: 2,
          title: "Mental Fitness Programs",
          description:
            "Developing habits and practices that strengthen mental agility, emotional balance, and overall psychological well-being.",
        },
        {
          number: 3,
          title: "Focus Enhancement",
          description:
            "Exploring strategies to improve concentration, attention management, and productivity in increasingly demanding work environments.",
        },
        {
          number: 4,
          title: "Emotional Awareness",
          description:
            "Building greater understanding of emotions and learning how to respond effectively to workplace situations and interpersonal interactions.",
        },
        {
          number: 5,
          title: "Positive Psychology",
          description:
            "Understanding the principles of positive psychology and how optimism, strengths, and positive behaviors contribute to personal and professional success.",
        },
        {
          number: 6,
          title: "Mental Wellbeing Workshops",
          description:
            "Exploring practical approaches to maintaining mental wellness, managing challenges, and creating healthy habits that support long-term well-being.",
        },
      ],
      idealFor: [
        "Individual Contributors",
        "Team Leaders & Managers",
        "Senior Leaders",
        "HR & People Professionals",
      ],
      corporateCustomization:
        "Available based on team size, organizational objectives, learning outcomes, and preferred activity format.",
      imageUrl: courseImageMap["mindfulness-mental-wellness"],
    },
    {
      id: "c9",
      slug: "yoga-breathing-techniques",
      title: "Yoga & Breathing Techniques",
      description:
        "This program introduces participants to simple yoga practices, breathing techniques, relaxation methods, and movement exercises that help reduce stress, improve posture, boost energy levels, and support overall health and wellness in the workplace.",
      longDescription:
        "This program introduces participants to simple yoga practices, breathing techniques, relaxation methods, and movement exercises that help reduce stress, improve posture, boost energy levels, and support overall health and wellness in the workplace.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "All Levels" as SkillLevel,
      certificate: true,
      pillarSlug: "employee-wellbeing-resilience",
      pillarTitle: "Employee Wellbeing & Resilience",
      overview:
        "This program introduces participants to simple yoga practices, breathing techniques, relaxation methods, and movement exercises that help reduce stress, improve posture, boost energy levels, and support overall health and wellness in the workplace.",
      benefits: [
        "Improved physical comfort and flexibility",
        "Better posture and reduced workplace strain",
        "Enhanced focus and concentration",
        "Reduced stress and mental fatigue",
        "Increased energy and productivity",
        "Improved overall health and well-being",
      ],
      modules: [
        {
          number: 1,
          title: "Office Yoga",
          description:
            "Learning simple yoga practices that can be performed in the workplace to improve flexibility, reduce tension, and enhance overall well-being.",
        },
        {
          number: 2,
          title: "Desk Stretches",
          description:
            "Exploring easy stretching exercises designed to relieve muscle stiffness, reduce discomfort from prolonged sitting, and promote better movement throughout the day.",
        },
        {
          number: 3,
          title: "Posture Improvement",
          description:
            "Understanding the importance of proper posture and learning techniques to prevent strain, improve comfort, and support long-term physical health.",
        },
        {
          number: 4,
          title: "Breathing Techniques",
          description:
            "Practicing effective breathing exercises that help reduce stress, improve focus, increase relaxation, and enhance energy levels.",
        },
        {
          number: 5,
          title: "Relaxation Practices",
          description:
            "Learning practical relaxation methods that support mental calmness, emotional balance, and recovery from workplace stress.",
        },
        {
          number: 6,
          title: "Energy Management",
          description:
            "Developing healthy habits and routines to maintain consistent energy, improve productivity, and prevent fatigue during the workday.",
        },
      ],
      idealFor: [
        "Individual Contributors",
        "Team Leaders & Managers",
        "Senior Leaders",
        "HR & People Professionals",
      ],
      corporateCustomization:
        "Available based on team size, organizational objectives, learning outcomes, and preferred activity format.",
      imageUrl: courseImageMap["yoga-breathing-techniques"],
    },
    {
      id: "c10",
      slug: "meditation-programs",
      title: "Meditation Programs",
      description:
        "Meditation is a powerful practice that supports mental clarity, emotional balance, and overall well-being. This program introduces participants to practical meditation techniques that help reduce stress, improve focus, enhance self-awareness, and create a greater sense of calm and balance",
      longDescription:
        "Meditation is a powerful practice that supports mental clarity, emotional balance, and overall well-being. This program introduces participants to practical meditation techniques that help reduce stress, improve focus, enhance self-awareness, and create a greater sense of calm and balance",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "All Levels" as SkillLevel,
      certificate: true,
      pillarSlug: "employee-wellbeing-resilience",
      pillarTitle: "Employee Wellbeing & Resilience",
      overview:
        "Meditation is a powerful practice that supports mental clarity, emotional balance, and overall well-being. This program introduces participants to practical meditation techniques that help reduce stress, improve focus, enhance self-awareness, and create a greater sense of calm and balance",

      benefits: [
        "Improved focus and concentration",
        "Reduced stress and mental fatigue",
        "Enhanced emotional balance and self-awareness",
        "Greater mental clarity and decision-making ability",
        "Increased workplace productivity and engagement",
        "Improved overall well-being and resilience",
      ],
      modules: [
        {
          number: 1,
          title: "Guided Meditation",
          description:
            "Experiencing structured meditation sessions led by facilitators to promote relaxation, mindfulness, and mental clarity.",
        },
        {
          number: 2,
          title: "Workplace Meditation",
          description:
            "Learning simple meditation practices that can be incorporated into the workday to reduce stress and improve focus.",
        },
        {
          number: 3,
          title: "Breath & Mind Programs",
          description:
            "Exploring the connection between breathing and mental well-being through techniques that support calmness, concentration, and emotional balance.",
        },
        {
          number: 4,
          title: "Mental Clarity Sessions",
          description:
            "Developing practices that help clear mental distractions, improve decision-making, and enhance overall cognitive performance.",
        },
        {
          number: 5,
          title: "Focus Development",
          description:
            "Learning meditation-based techniques to strengthen attention, concentration, and productivity in demanding work environments.",
        },
        {
          number: 6,
          title: "Inner Wellbeing Practices",
          description:
            "Cultivating self-awareness, emotional balance, and inner calm through regular mindfulness and meditation practices.",
        },
      ],
      idealFor: [
        "Individual Contributors",
        "Team Leaders & Managers",
        "Senior Leaders",
        "HR & People Professionals",
      ],
      corporateCustomization:
        "Available based on team size, organizational objectives, learning outcomes, and preferred activity format.",
      imageUrl: courseImageMap["meditation-programs"],
    },
    {
      id: "c11",
      slug: "work-life-integration",
      title: "Work-Life Integration",
      description:
        "Achieving long-term success and well-being requires balancing professional responsibilities with personal priorities. This program helps participants develop practical strategies to manage energy, build healthy habits, enhance workplace happiness, and maintain sustainable performance while creating a more fulfilling and balanced lifestyle.",
      longDescription:
        "Achieving long-term success and well-being requires balancing professional responsibilities with personal priorities. This program helps participants develop practical strategies to manage energy, build healthy habits, enhance workplace happiness, and maintain sustainable performance while creating a more fulfilling and balanced lifestyle.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "All Levels" as SkillLevel,
      certificate: true,
      pillarSlug: "employee-wellbeing-resilience",
      pillarTitle: "Employee Wellbeing & Resilience",
      overview:
        "Achieving long-term success and well-being requires balancing professional responsibilities with personal priorities.",
      benefits: [
        "Improved work-life balance and well-being",
        "Better energy management and productivity",
        "Stronger healthy habits and routines",
        "Increased workplace satisfaction and engagement",
        "Reduced stress and risk of burnout",
        "Enhanced long-term performance and resilience",
      ],
      modules: [
        {
          number: 1,
          title: "Managing Personal Energy",
          description:
            "Understanding how physical, mental, and emotional energy impact performance and learning strategies to maintain energy throughout the day.",
        },
        {
          number: 2,
          title: "Life Balance",
          description:
            "Exploring practical approaches to balancing work responsibilities, personal commitments, and individual well-being without compromising productivity.",
        },
        {
          number: 3,
          title: "Wellness Habits",
          description:
            "Developing healthy daily routines and habits that support overall physical, mental, and emotional wellness.",
        },
        {
          number: 4,
          title: "Workplace Happiness",
          description:
            "Understanding the factors that contribute to workplace satisfaction and learning ways to create a more positive and fulfilling work experience.",
        },
        {
          number: 5,
          title: "Sustainable Performance",
          description:
            "Building practices that support consistent productivity, resilience, and long-term success without leading to stress or burnout.",
        },
        {
          number: 6,
          title: "Healthy Lifestyle Practices",
          description:
            "Learning lifestyle choices that promote better health, increased energy, improved focus, and overall well-being.",
        },
      ],
      idealFor: [
        "Individual Contributors",
        "Team Leaders & Managers",
        "Senior Leaders",
        "HR & People Professionals",
      ],
      corporateCustomization:
        "Available based on team size, organizational objectives, learning outcomes, and preferred activity format.",
      imageUrl: courseImageMap["work-life-integration"],
    },
    {
      id: "c12",
      slug: "workplace-wellness-initiatives",
      title: "Workplace Wellness Initiatives",
      description:
        "A healthy workforce is essential for sustained productivity, engagement, and organizational success. This program helps organizations promote employee well-being through wellness initiatives that encourage healthy habits, increase health awareness, support emotional well-being, and foster a culture where wellness becomes an integral part of the workplace.",
      longDescription:
        "A healthy workforce is essential for sustained productivity, engagement, and organizational success. This program helps organizations promote employee well-being through wellness initiatives that encourage healthy habits, increase health awareness, support emotional well-being, and foster a culture where wellness becomes an integral part of the workplace.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "All Levels" as SkillLevel,
      certificate: true,
      pillarSlug: "employee-wellbeing-resilience",
      pillarTitle: "Employee Wellbeing & Resilience",
      overview:
        "A healthy workforce is essential for sustained productivity, engagement, and organizational success.",
      benefits: [
        "Increased awareness of health and well-being practices",
        "Improved employee participation in wellness initiatives",
        "Enhanced emotional and mental well-being",
        "Reduced workplace stress and burnout risks",
        "Stronger culture of health and wellness",
        "Greater employee engagement and overall productivity",
      ],
      modules: [
        {
          number: 1,
          title: "Wellness Campaigns",
          description:
            "Designing and implementing wellness-focused initiatives that encourage healthy behaviors and increase employee participation in well-being activities.",
        },
        {
          number: 2,
          title: "Health Awareness Programs",
          description:
            "Building awareness about physical, mental, and emotional health through educational sessions, discussions, and workplace wellness activities.",
        },
        {
          number: 3,
          title: "Preventive Wellbeing",
          description:
            "Understanding the importance of proactive health and wellness practices that help prevent stress, burnout, and lifestyle-related challenges.",
        },
        {
          number: 4,
          title: "Emotional Health",
          description:
            "Exploring strategies to support emotional well-being, manage workplace pressures, and maintain positive mental health.",
        },
        {
          number: 5,
          title: "Wellness Assessments",
          description:
            "Using wellness assessments and self-evaluation tools to help employees understand their well-being needs and identify improvement opportunities.",
        },
        {
          number: 6,
          title: "Wellbeing Culture Programs",
          description:
            "Creating a workplace environment that promotes wellness, encourages healthy choices, and supports employee well-being at every level.",
        },
      ],
      idealFor: [
        "Team Leaders & Managers",
        "Senior Leaders",
        "HR & People Professionals",
      ],
      corporateCustomization:
        "Available based on team size, organizational objectives, learning outcomes, and preferred activity format.",
      imageUrl: courseImageMap["workplace-wellness-initiatives"],
    },
    {
      id: "c43",
      slug: "thrive-at-work",
      title: "Thrive @ Work",
      description:
        "Thrive @ Work is Punya Ventures' signature workplace wellbeing program designed to help organizations create healthier, happier, and more engaged workplaces.",
      longDescription:
        "Thrive @ Work is Punya Ventures' signature workplace wellbeing program designed to help organizations create healthier, happier, and more engaged workplaces. The program combines employee wellbeing, workplace happiness, resilience, engagement, and positive employee experience practices to support both individual and organizational success. Through interactive learning, practical tools, and engaging activities, participants develop habits and mindsets that enhance wellbeing, productivity, and overall workplace satisfaction.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "All Levels" as SkillLevel,
      certificate: true,
      pillarSlug: "employee-engagement",
      pillarTitle: "Employee Engagement",
      overview:
        "Thrive @ Work is Punya Ventures' signature workplace wellbeing program designed to help organizations create healthier, happier, and more engaged workplaces. The program combines employee wellbeing, workplace happiness, resilience, engagement, and positive employee experience practices to support both individual and organizational success. Through interactive learning, practical tools, and engaging activities, participants develop habits and mindsets that enhance wellbeing, productivity, and overall workplace satisfaction.",
      benefits: [
        "Improved employee wellbeing and workplace satisfaction",
        "Higher engagement and motivation levels",
        "Reduced stress and burnout",
        "Enhanced resilience and adaptability",
        "Stronger workplace relationships and culture",
        "More positive employee experiences and organizational outcomes",
      ],
      modules: [
        {
          number: 1,
          title: "Employee Wellbeing",
          description:
            "Promoting physical, mental, and emotional wellbeing through practical strategies that help employees maintain energy, balance, and overall wellness.",
        },
        {
          number: 2,
          title: "Employee Engagement",
          description:
            "Helping employees build stronger connections with their work, teams, and organizational goals to improve motivation and commitment.",
        },
        {
          number: 3,
          title: "Workplace Happiness",
          description:
            "Creating a positive work environment that encourages collaboration, recognition, belonging, and job satisfaction.",
        },
        {
          number: 4,
          title: "Positive Employee Experience",
          description:
            "Understanding the factors that shape employee experiences and learning how to create meaningful workplace interactions throughout the employee journey.",
        },
        {
          number: 5,
          title: "Stress Management & Resilience",
          description:
            "Developing practical techniques to manage workplace pressures, adapt to challenges, and maintain wellbeing during periods of change.",
        },
        {
          number: 6,
          title: "Work-Life Integration",
          description:
            "Supporting employees in creating a sustainable balance between professional responsibilities and personal wellbeing.",
        },
      ],
      idealFor: [
        "Individual Contributors",
        "Team Leaders & Managers",
        "Senior Leaders",
        "HR & People Professionals",
      ],
      corporateCustomization:
        "Available based on team size, organizational objectives, learning outcomes, and preferred activity format.",
      imageUrl: courseImageMap["thrive-at-work"],
      type: "signature",
      signature: true,
      price: 4999,
    },
    {
      id: "c44",
      slug: "resilient-workforce-program",
      title: "Resilient Workforce Program",
      description:
        "The Resilient Workforce Program is designed to help employees develop the mindset, skills, and strategies needed to thrive in today's fast-changing work environment.",
      longDescription:
        "The Resilient Workforce Program is designed to help employees develop the mindset, skills, and strategies needed to thrive in today's fast-changing work environment. The program focuses on managing stress, preventing burnout, adapting to change, and building personal resilience. Through practical tools, self-reflection, and interactive learning experiences, participants learn how to maintain wellbeing, sustain performance, and confidently navigate workplace challenges and uncertainty.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "Intermediate" as SkillLevel,
      certificate: true,
      pillarSlug: "employee-wellbeing-resilience",
      pillarTitle: "Employee Wellbeing & Resilience",
      overview:
        "The Resilient Workforce Program is designed to help employees develop the mindset, skills, and strategies needed to thrive in today's fast-changing work environment. The program focuses on managing stress, preventing burnout, adapting to change, and building personal resilience. Through practical tools, self-reflection, and interactive learning experiences, participants learn how to maintain wellbeing, sustain performance, and confidently navigate workplace challenges and uncertainty.",
      benefits: [
        "Improved stress management and emotional wellbeing",
        "Reduced risk of burnout and workplace fatigue",
        "Greater resilience and adaptability during change",
        "Increased confidence in handling uncertainty",
        "Enhanced focus, productivity, and wellbeing",
        "Stronger ability to sustain performance under pressure",
      ],
      modules: [
        {
          number: 1,
          title: "Stress Management",
          description:
            "Learn practical techniques to identify stress triggers, manage pressure effectively, and maintain emotional wellbeing in demanding work environments.",
        },
        {
          number: 2,
          title: "Burnout Prevention",
          description:
            "Understand the early signs of burnout and develop healthy habits that support long-term wellbeing, productivity, and work-life balance.",
        },
        {
          number: 3,
          title: "Building Resilience",
          description:
            "Develop the ability to adapt, recover, and grow from challenges while maintaining confidence and performance during difficult situations.",
        },
        {
          number: 4,
          title: "Navigating Uncertainty",
          description:
            "Learn strategies for managing change, embracing ambiguity, and remaining focused and productive during periods of uncertainty.",
        },
        {
          number: 5,
          title: "Emotional Wellbeing",
          description:
            "Strengthen emotional awareness and develop coping strategies that support mental wellbeing, positivity, and workplace effectiveness.",
        },
        {
          number: 6,
          title: "Sustainable Performance",
          description:
            "Explore techniques for maintaining energy, motivation, and productivity while supporting long-term personal and professional success.",
        },
      ],
      idealFor: [
        "Individual Contributors",
        "Team Leaders & Managers",
        "Senior Leaders",
        "HR & People Professionals",
      ],
      corporateCustomization:
        "Available based on team size, organizational objectives, learning outcomes, and preferred activity format.",
      imageUrl: courseImageMap["resilient-workforce-program"],
      type: "signature",
      signature: true,
      price: 4999,
    },
    {
      id: "c45",
      slug: "mental-fitness-for-peak-performance",
      title: "Mental Fitness for Peak Performance",
      description:
        "Mental Fitness for Peak Performance is designed to help professionals strengthen their focus, resilience, emotional wellbeing, and productivity in today's demanding work environment.",
      longDescription:
        "Mental Fitness for Peak Performance is designed to help professionals strengthen their focus, resilience, emotional wellbeing, and productivity in today's demanding work environment. The program equips participants with practical strategies to manage distractions, maintain energy, improve mental agility, and perform at their best consistently. Through interactive learning, self-awareness exercises, and evidence-based techniques, participants develop habits that support sustained performance, wellbeing, and long-term success.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "Advanced" as SkillLevel,
      certificate: true,
      pillarSlug: "employee-wellbeing-resilience",
      pillarTitle: "Employee Wellbeing & Resilience",
      overview:
        "Mental Fitness for Peak Performance is designed to help professionals strengthen their focus, resilience, emotional wellbeing, and productivity in today's demanding work environment. The program equips participants with practical strategies to manage distractions, maintain energy, improve mental agility, and perform at their best consistently. Through interactive learning, self-awareness exercises, and evidence-based techniques, participants develop habits that support sustained performance, wellbeing, and long-term success.",
      benefits: [
        "Improved focus and concentration",
        "Enhanced productivity and performance",
        "Better energy and stress management",
        "Increased resilience and adaptability",
        "Stronger emotional wellbeing",
        "Sustainable high-performance habits",
      ],
      modules: [
        {
          number: 1,
          title: "Focus & Concentration",
          description:
            "Learn techniques to improve attention, reduce distractions, and enhance the ability to stay focused on high-priority tasks.",
        },
        {
          number: 2,
          title: "Energy Management",
          description:
            "Understand how to manage physical and mental energy effectively to maintain productivity, motivation, and performance throughout the workday.",
        },
        {
          number: 3,
          title: "Productivity Optimization",
          description:
            "Explore practical methods for improving efficiency, prioritization, and time management while maintaining quality and effectiveness.",
        },
        {
          number: 4,
          title: "Emotional Wellbeing",
          description:
            "Develop greater emotional awareness and learn strategies to manage stress, maintain positivity, and support overall mental wellbeing.",
        },
        {
          number: 5,
          title: "Mental Resilience",
          description:
            "Build the ability to adapt to challenges, recover from setbacks, and maintain confidence and performance during demanding situations.",
        },
        {
          number: 6,
          title: "Sustainable High Performance",
          description:
            "Learn how to balance achievement with wellbeing by developing habits that support long-term productivity, engagement, and personal success.",
        },
      ],
      idealFor: [
        "Individual Contributors",
        "Team Leaders & Managers",
        "Senior Leaders",
        "HR & People Professionals",
      ],
      corporateCustomization:
        "Available based on team size, organizational objectives, learning outcomes, and preferred activity format.",
      imageUrl: courseImageMap["mental-fitness-for-peak-performance"],
      type: "signature",
      signature: true,
      price: 4999,
    },
    {
      id: "c46",
      slug: "mindfulness-at-work",
      title: "Mindfulness @ Work",
      description:
        "Mindfulness @ Work is designed to help employees cultivate greater focus, self-awareness, emotional balance, and resilience in the workplace.",
      longDescription:
        "Mindfulness @ Work is designed to help employees cultivate greater focus, self-awareness, emotional balance, and resilience in the workplace. In today's fast-paced work environment, mindfulness enables individuals to manage stress, improve concentration, and respond more effectively to challenges. Through practical exercises, guided practices, and everyday workplace applications, participants learn simple techniques that enhance wellbeing, productivity, and overall workplace effectiveness.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "All Levels" as SkillLevel,
      certificate: true,
      pillarSlug: "employee-wellbeing-resilience",
      pillarTitle: "Employee Wellbeing & Resilience",
      overview:
        "Mindfulness @ Work is designed to help employees cultivate greater focus, self-awareness, emotional balance, and resilience in the workplace. In today's fast-paced work environment, mindfulness enables individuals to manage stress, improve concentration, and respond more effectively to challenges. Through practical exercises, guided practices, and everyday workplace applications, participants learn simple techniques that enhance wellbeing, productivity, and overall workplace effectiveness.",
      benefits: [
        "Improved focus and concentration",
        "Enhanced emotional balance and self-awareness",
        "Reduced stress and mental fatigue",
        "Better decision-making and workplace effectiveness",
        "Increased resilience and adaptability",
        "Greater overall wellbeing and productivity",
      ],
      modules: [
        {
          number: 1,
          title: "Foundations of Mindfulness",
          description:
            "Understand the principles of mindfulness and how present-moment awareness can improve focus, wellbeing, and workplace performance.",
        },
        {
          number: 2,
          title: "Focus & Attention Management",
          description:
            "Learn practical techniques to improve concentration, reduce distractions, and maintain attention on important tasks and priorities.",
        },
        {
          number: 3,
          title: "Emotional Balance",
          description:
            "Develop greater awareness of emotions and learn strategies to respond thoughtfully rather than react impulsively during workplace situations.",
        },
        {
          number: 4,
          title: "Self-Awareness",
          description:
            "Build a deeper understanding of personal thoughts, behaviors, and habits to improve decision-making, communication, and professional growth.",
        },
        {
          number: 5,
          title: "Stress Reduction Practices",
          description:
            "Explore mindfulness-based techniques that help reduce stress, increase calmness, and support overall mental wellbeing.",
        },
        {
          number: 6,
          title: "Mindfulness in Everyday Work",
          description:
            "Learn how to integrate mindfulness practices into meetings, communication, decision-making, and daily work routines for sustainable impact.",
        },
      ],
      idealFor: [
        "Individual Contributors",
        "Team Leaders & Managers",
        "Senior Leaders",
        "HR & People Professionals",
      ],
      corporateCustomization:
        "Available based on team size, organizational objectives, learning outcomes, and preferred activity format.",
      imageUrl: courseImageMap["mindfulness-at-work"],
      type: "signature",
      signature: true,
      price: 4999,
    },
    {
      id: "c47",
      slug: "corporate-mental-health-emotional-wellbeing",
      title: "Corporate Mental Health & Emotional Wellbeing",
      description:
        "Corporate Mental Health & Emotional Wellbeing is designed to help organizations create supportive, healthy, and psychologically safe workplaces where employees can thrive.",
      longDescription:
        "Corporate Mental Health & Emotional Wellbeing is designed to help organizations create supportive, healthy, and psychologically safe workplaces where employees can thrive. The program focuses on increasing mental health awareness, strengthening emotional wellbeing, managing workplace stress, and reducing stigma around mental health conversations. Through practical tools, interactive discussions, and workplace-focused strategies, participants learn how to support their wellbeing while contributing to a more positive and resilient workplace culture.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "Intermediate" as SkillLevel,
      certificate: true,
      pillarSlug: "employee-wellbeing-resilience",
      pillarTitle: "Employee Wellbeing & Resilience",
      overview:
        "Corporate Mental Health & Emotional Wellbeing is designed to help organizations create supportive, healthy, and psychologically safe workplaces where employees can thrive. The program focuses on increasing mental health awareness, strengthening emotional wellbeing, managing workplace stress, and reducing stigma around mental health conversations. Through practical tools, interactive discussions, and workplace-focused strategies, participants learn how to support their wellbeing while contributing to a more positive and resilient workplace culture.",
      benefits: [
        "Increased mental health awareness and understanding",
        "Improved emotional wellbeing and self-awareness",
        "Better stress management and resilience",
        "Reduced stigma around mental health conversations",
        "Enhanced psychological safety and workplace support",
        "Healthier and more positive workplace culture",
      ],
      modules: [
        {
          number: 1,
          title: "Mental Health Awareness",
          description:
            "Build awareness and understanding of mental health in the workplace while learning to recognize common challenges and their impact on wellbeing and performance.",
        },
        {
          number: 2,
          title: "Emotional Wellbeing",
          description:
            "Develop strategies to improve emotional health, strengthen self-awareness, and maintain a positive mindset during workplace challenges.",
        },
        {
          number: 3,
          title: "Stress Management",
          description:
            "Learn practical techniques for managing workplace pressures, reducing stress, and maintaining balance in demanding environments.",
        },
        {
          number: 4,
          title: "Building Resilience",
          description:
            "Strengthen the ability to adapt to change, overcome setbacks, and navigate uncertainty while maintaining wellbeing and performance.",
        },
        {
          number: 5,
          title: "Psychological Safety",
          description:
            "Explore ways to create supportive workplace environments where employees feel comfortable expressing concerns, sharing ideas, and seeking support when needed.",
        },
        {
          number: 6,
          title: "Creating Healthy Workplace Cultures",
          description:
            "Learn how organizations can foster wellbeing, inclusion, empathy, and positive workplace behaviors that support long-term employee success.",
        },
      ],
      idealFor: [
        "Individual Contributors",
        "Team Leaders & Managers",
        "Senior Leaders",
        "HR & People Professionals",
      ],
      corporateCustomization:
        "Available based on team size, organizational objectives, learning outcomes, and preferred activity format.",
      imageUrl: courseImageMap["corporate-mental-health-emotional-wellbeing"],
      type: "signature",
      signature: true,
      price: 4999,
    },
    {
      id: "c48",
      slug: "manager-as-wellbeing-champion",
      title: "Manager as Wellbeing Champion",
      description:
        "Manager as Wellbeing Champion is designed to help managers create healthier, more supportive, and high-performing teams by placing employee wellbeing at the center of leadership.",
      longDescription:
        "Manager as Wellbeing Champion is designed to help managers create healthier, more supportive, and high-performing teams by placing employee wellbeing at the center of leadership. The program equips managers with the skills to recognize wellbeing challenges, foster psychological safety, lead with empathy, and support team resilience. Through practical tools, workplace scenarios, and leadership strategies, participants learn how to promote wellbeing while maintaining engagement, productivity, and performance.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "Intermediate" as SkillLevel,
      certificate: true,
      pillarSlug: "leadership-development",
      pillarTitle: "Leadership Development",
      overview:
        "Manager as Wellbeing Champion is designed to help managers create healthier, more supportive, and high-performing teams by placing employee wellbeing at the center of leadership. The program equips managers with the skills to recognize wellbeing challenges, foster psychological safety, lead with empathy, and support team resilience. Through practical tools, workplace scenarios, and leadership strategies, participants learn how to promote wellbeing while maintaining engagement, productivity, and performance.",
      benefits: [
        "Increased awareness of employee wellbeing needs",
        "Stronger empathy and people leadership skills",
        "Improved ability to identify and address wellbeing concerns",
        "Enhanced psychological safety and team trust",
        "Greater team resilience and adaptability",
        "Healthier, more engaged, and high-performing teams",
      ],
      modules: [
        {
          number: 1,
          title: "Understanding Employee Wellbeing",
          description:
            "Explore the key factors that influence employee wellbeing and understand the manager's role in creating a healthy and supportive work environment.",
        },
        {
          number: 2,
          title: "Empathetic Leadership",
          description:
            "Develop the ability to lead with empathy, build trust, and respond effectively to the needs and concerns of team members.",
        },
        {
          number: 3,
          title: "Recognizing Wellbeing Challenges",
          description:
            "Learn how to identify early signs of stress, burnout, disengagement, and emotional strain while providing appropriate support and guidance.",
        },
        {
          number: 4,
          title: "Psychological Safety",
          description:
            "Create team environments where employees feel comfortable speaking up, sharing concerns, seeking support, and contributing openly.",
        },
        {
          number: 5,
          title: "Building Team Resilience",
          description:
            "Develop strategies that help teams adapt to challenges, manage change effectively, and maintain wellbeing during periods of uncertainty.",
        },
        {
          number: 6,
          title: "Wellbeing-Focused Team Management",
          description:
            "Learn practical approaches for balancing performance expectations with employee wellbeing, engagement, and sustainable productivity.",
        },
      ],
      idealFor: [
        "Team Leaders & Managers",
        "Senior Leaders",
        "HR & People Professionals",
      ],
      corporateCustomization:
        "Available based on team size, organizational objectives, learning outcomes, and preferred activity format.",
      imageUrl: courseImageMap["manager-as-wellbeing-champion"],
      type: "signature",
      signature: true,
      price: 4999,
    },
    {
      id: "c49",
      slug: "workplace-yoga-meditation-breathwork",
      title: "Workplace Yoga, Meditation & Breathwork",
      description:
        "Workplace Yoga, Meditation & Breathwork is designed to help employees improve overall wellbeing, reduce stress, and enhance focus through simple yet effective wellness practices.",
      longDescription:
        "Workplace Yoga, Meditation & Breathwork is designed to help employees improve overall wellbeing, reduce stress, and enhance focus through simple yet effective wellness practices. The program combines guided yoga, breathing exercises, meditation, and relaxation techniques that can be easily incorporated into daily routines. Participants learn practical methods to improve physical health, mental clarity, emotional balance, and workplace productivity while supporting a healthier and more positive work environment.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "All Levels" as SkillLevel,
      certificate: true,
      pillarSlug: "employee-wellbeing-resilience",
      pillarTitle: "Employee Wellbeing & Resilience",
      overview:
        "Workplace Yoga, Meditation & Breathwork is designed to help employees improve overall wellbeing, reduce stress, and enhance focus through simple yet effective wellness practices. The program combines guided yoga, breathing exercises, meditation, and relaxation techniques that can be easily incorporated into daily routines. Participants learn practical methods to improve physical health, mental clarity, emotional balance, and workplace productivity while supporting a healthier and more positive work environment.",
      benefits: [
        "Reduced stress and workplace fatigue",
        "Improved physical and mental wellbeing",
        "Enhanced focus, clarity, and concentration",
        "Better emotional balance and resilience",
        "Increased energy and productivity",
        "Sustainable wellbeing practices for everyday life",
      ],
      modules: [
        {
          number: 1,
          title: "Workplace Yoga",
          description:
            "Learn simple yoga practices that improve flexibility, posture, mobility, and overall physical wellbeing while reducing the effects of prolonged sitting and workplace stress.",
        },
        {
          number: 2,
          title: "Meditation Practices",
          description:
            "Explore guided meditation techniques that enhance mindfulness, focus, self-awareness, and emotional balance in everyday work situations.",
        },
        {
          number: 3,
          title: "Breathwork Techniques",
          description:
            "Develop breathing practices that help manage stress, increase energy, improve concentration, and promote a sense of calm and control.",
        },
        {
          number: 4,
          title: "Relaxation Strategies",
          description:
            "Learn practical relaxation methods that reduce tension, support recovery, and improve overall mental and emotional wellbeing.",
        },
        {
          number: 5,
          title: "Mind-Body Awareness",
          description:
            "Build greater awareness of the connection between physical health, emotions, and mental wellbeing to support healthier lifestyle habits.",
        },
        {
          number: 6,
          title: "Sustainable Wellbeing Habits",
          description:
            "Discover simple daily practices that promote long-term wellness, resilience, and work-life balance both inside and outside the workplace.",
        },
      ],
      idealFor: [
        "Individual Contributors",
        "Team Leaders & Managers",
        "Senior Leaders",
        "HR & People Professionals",
      ],
      corporateCustomization:
        "Available based on team size, organizational objectives, learning outcomes, and preferred activity format.",
      imageUrl: courseImageMap["workplace-yoga-meditation-breathwork"],
      type: "signature",
      signature: true,
      price: 4999,
    },
    {
      id: "c50",
      slug: "mindful-leadership",
      title: "Mindful Leadership",
      description:
        "Mindful Leadership is designed to help leaders lead with greater self-awareness, empathy, resilience, and emotional intelligence.",
      longDescription:
        "Mindful Leadership is designed to help leaders lead with greater self-awareness, empathy, resilience, and emotional intelligence. In today's dynamic workplace, effective leadership requires more than achieving results—it requires building trust, fostering psychological safety, and supporting team wellbeing. Through practical frameworks, reflective exercises, and real-world leadership applications, participants learn how to lead with authenticity, strengthen relationships, and create positive, high-performing team environments.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "Advanced" as SkillLevel,
      certificate: true,
      pillarSlug: "leadership-development",
      pillarTitle: "Leadership Development",
      overview:
        "Mindful Leadership is designed to help leaders lead with greater self-awareness, empathy, resilience, and emotional intelligence. In today's dynamic workplace, effective leadership requires more than achieving results—it requires building trust, fostering psychological safety, and supporting team wellbeing. Through practical frameworks, reflective exercises, and real-world leadership applications, participants learn how to lead with authenticity, strengthen relationships, and create positive, high-performing team environments.",
      benefits: [
        "Enhanced emotional intelligence and self-awareness",
        "Stronger empathy and people leadership capabilities",
        "Improved team trust and psychological safety",
        "Greater resilience during change and uncertainty",
        "More effective communication and relationship building",
        "Healthier, more engaged, and high-performing teams",
      ],
      modules: [
        {
          number: 1,
          title: "Emotional Intelligence",
          description:
            "Develop greater self-awareness and emotional regulation to make better decisions, build stronger relationships, and lead more effectively.",
        },
        {
          number: 2,
          title: "Empathetic Leadership",
          description:
            "Learn how to understand and respond to the needs, perspectives, and experiences of team members while fostering trust and inclusion.",
        },
        {
          number: 3,
          title: "Psychological Safety",
          description:
            "Explore strategies for creating team environments where individuals feel comfortable sharing ideas, asking questions, and taking initiative without fear of judgment.",
        },
        {
          number: 4,
          title: "Resilient Leadership",
          description:
            "Build the ability to remain calm, adaptable, and effective during periods of uncertainty, change, and workplace challenges.",
        },
        {
          number: 5,
          title: "Mindful Communication",
          description:
            "Develop active listening, presence, and thoughtful communication skills that strengthen collaboration and leadership impact.",
        },
        {
          number: 6,
          title: "Wellbeing-Centered Leadership",
          description:
            "Learn how leaders can support employee wellbeing, engagement, and sustainable performance while maintaining healthy workplace cultures.",
        },
      ],
      idealFor: [
        "Team Leaders & Managers",
        "Senior Leaders",
        "HR & People Professionals",
      ],
      corporateCustomization:
        "Available based on team size, organizational objectives, learning outcomes, and preferred activity format.",
      imageUrl: courseImageMap["mindful-leadership"],
      type: "signature",
      signature: true,
      price: 4999,
    },
    {
      id: "c51",
      slug: "psychological-safety-trust",
      title: "Psychological Safety & Trust",
      description:
        "Psychological Safety & Trust is designed to help organizations build workplace cultures where employees feel valued, respected, and confident in sharing ideas, asking questions, and taking initiative.",
      longDescription:
        "Psychological Safety & Trust is designed to help organizations build workplace cultures where employees feel valued, respected, and confident in sharing ideas, asking questions, and taking initiative. The program focuses on strengthening trust, fostering open communication, encouraging collaboration, and creating an environment that supports learning and innovation. Through practical discussions, interactive activities, and real-world workplace scenarios, participants learn how to contribute to a culture where individuals and teams can thrive.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "Intermediate" as SkillLevel,
      certificate: true,
      pillarSlug: "communication-effectiveness",
      pillarTitle: "Communication & Interpersonal Effectiveness",
      overview:
        "Psychological Safety & Trust is designed to help organizations build workplace cultures where employees feel valued, respected, and confident in sharing ideas, asking questions, and taking initiative. The program focuses on strengthening trust, fostering open communication, encouraging collaboration, and creating an environment that supports learning and innovation. Through practical discussions, interactive activities, and real-world workplace scenarios, participants learn how to contribute to a culture where individuals and teams can thrive.",
      benefits: [
        "Stronger trust and workplace relationships",
        "Increased employee engagement and participation",
        "Improved communication and collaboration",
        "Greater innovation and idea sharing",
        "Enhanced team effectiveness and inclusion",
        "A culture that supports learning, growth, and performance",
      ],
      modules: [
        {
          number: 1,
          title: "Understanding Psychological Safety",
          description:
            "Explore the concept of psychological safety and its impact on employee engagement, innovation, collaboration, and team performance.",
        },
        {
          number: 2,
          title: "Building Trust",
          description:
            "Learn how trust is established and maintained through credibility, reliability, transparency, and consistent workplace behaviors.",
        },
        {
          number: 3,
          title: "Open Communication",
          description:
            "Develop communication practices that encourage honest conversations, active listening, constructive feedback, and mutual respect.",
        },
        {
          number: 4,
          title: "Inclusive Collaboration",
          description:
            "Discover how diverse perspectives and inclusive participation contribute to stronger decision-making, creativity, and team success.",
        },
        {
          number: 5,
          title: "Learning from Mistakes",
          description:
            "Build a growth-oriented culture where mistakes are viewed as opportunities for learning, improvement, and continuous development.",
        },
        {
          number: 6,
          title: "Creating High-Trust Teams",
          description:
            "Learn practical strategies for fostering trust, accountability, belonging, and psychological safety within teams and across the organization.",
        },
      ],
      idealFor: [
        "Individual Contributors",
        "Team Leaders & Managers",
        "Senior Leaders",
        "Cross-Functional Teams",
        "HR & People Professionals",
      ],
      corporateCustomization:
        "Available based on team size, organizational objectives, learning outcomes, and preferred activity format.",
      imageUrl: courseImageMap["psychological-safety-trust"],
      type: "signature",
      signature: true,
      price: 4999,
    },
    {
      id: "c52",
      slug: "flourishing-teams",
      title: "Flourishing Teams",
      description:
        "Combining wellbeing, engagement, communication, collaboration, and team effectiveness to build high-performing teams.",
      longDescription:
        "Combining wellbeing, engagement, communication, collaboration, and team effectiveness to build high-performing teams.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "All Levels" as SkillLevel,
      certificate: true,
      pillarSlug: "employee-engagement",
      pillarTitle: "Employee Engagement",
      overview:
        "Combining wellbeing, engagement, communication, collaboration, and team effectiveness to build high-performing teams.",
      benefits: [],
      modules: [],
      idealFor: [],
      corporateCustomization:
        "Available based on team size, organizational objectives, learning outcomes, and preferred activity format.",
      imageUrl: courseImageMap["flourishing-teams"],
      type: "signature",
      signature: true,
      price: 4999,
    },

    // Communication & Interpersonal Effectiveness Courses
    {
      id: "c13",
      slug: "communication-excellence",
      title: "Communication Excellence",
      description:
        "Effective communication is essential for professional success and workplace collaboration. This program helps participants develop the skills to communicate clearly, confidently, and professionally across various workplace situations through practical exercises, discussions, and real-world applications.",
      longDescription:
        "Effective communication is essential for professional success and workplace collaboration. This program helps participants develop the skills to communicate clearly, confidently, and professionally across various workplace situations through practical exercises, discussions, and real-world applications.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "All Levels" as SkillLevel,
      certificate: true,
      pillarSlug: "communication-effectiveness",
      pillarTitle: "Communication & Interpersonal Effectiveness",
      overview:
        "Effective communication is essential for professional success and workplace collaboration. This program helps participants develop the skills to communicate clearly, confidently, and professionally across various workplace situations through practical exercises, discussions, and real-world applications.",
      benefits: [
        "Improved verbal and written communication skills",
        "Greater confidence in workplace interactions",
        "Enhanced professional email and business communication",
        "Stronger virtual communication and meeting effectiveness",
        "Improved stakeholder and executive interactions",
        "Better collaboration and relationship building",
      ],
      modules: [
        {
          number: 1,
          title: "Business Communication",
          description:
            "Learn the fundamentals of clear and professional workplace communication. Participants explore techniques to improve clarity, effectiveness, and everyday interactions.",
        },
        {
          number: 2,
          title: "Professional Email Writing",
          description:
            "Develop the skills to write concise, professional, and impactful emails. Participants learn best practices for structure, tone, and message effectiveness.",
        },
        {
          number: 3,
          title: "Verbal Communication",
          description:
            "Enhance speaking and interpersonal communication skills for workplace success. Participants learn how to express ideas confidently and communicate with greater impact.",
        },
        {
          number: 4,
          title: "Non-Verbal Communication",
          description:
            "Understand how body language, facial expressions, gestures, and tone influence communication. Participants learn how to use non-verbal cues to build trust and strengthen interactions.",
        },
        {
          number: 5,
          title: "Virtual Communication",
          description:
            "Explore best practices for communicating effectively in virtual and hybrid workplaces. Participants learn techniques for engaging audiences and managing digital communication successfully.",
        },
        {
          number: 6,
          title: "Executive Communication",
          description:
            "Develop the ability to communicate confidently with senior leaders and stakeholders. Participants learn how to present ideas strategically and influence with professionalism and credibility.",
        },
      ],
      idealFor: ["Individual Contributors", "Team Leaders & Managers"],
      corporateCustomization:
        "Available based on team size, organizational objectives, learning outcomes, and preferred activity format.",
      imageUrl: courseImageMap["communication-excellence"],
    },
    {
      id: "c14",
      slug: "presentation-public-speaking",
      title: "Presentation & Public Speaking",
      description:
        "The ability to present ideas clearly and confidently is essential for professional success. This program helps participants develop impactful presentation and public speaking skills through practical exercises, real-world scenarios, and interactive learning experiences that enhance confidence, credibility, and audience engagement.",
      longDescription:
        "The ability to present ideas clearly and confidently is essential for professional success. This program helps participants develop impactful presentation and public speaking skills through practical exercises, real-world scenarios, and interactive learning experiences that enhance confidence, credibility, and audience engagement.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "All Levels" as SkillLevel,
      certificate: true,
      pillarSlug: "communication-effectiveness",
      pillarTitle: "Communication & Interpersonal Effectiveness",
      overview:
        "The ability to present ideas clearly and confidently is essential for professional success. This program helps participants develop impactful presentation and public speaking skills through practical exercises, real-world scenarios, and interactive learning experiences that enhance confidence, credibility, and audience engagement.",
      benefits: [
        "Increased confidence in public speaking and presentations",
        "Improved presentation structure and delivery",
        "Enhanced storytelling and audience engagement skills",
        "Greater executive presence and communication impact",
        "Better handling of questions and challenging situations",
        "Stronger influence and professional credibility",
      ],
      modules: [
        {
          number: 1,
          title: "Presentation Design",
          description:
            "Learn how to create professional and audience-focused presentations. Participants explore techniques for organizing content, designing effective slides, and delivering clear messages.",
        },
        {
          number: 2,
          title: "Storytelling",
          description:
            "Discover how storytelling can make presentations more engaging and memorable. Participants learn how to structure narratives and communicate ideas with greater impact.",
        },
        {
          number: 3,
          title: "Public Speaking",
          description:
            "Build confidence and effectiveness when speaking in front of groups. Participants learn techniques to improve delivery, manage nervousness, and speak with confidence.",
        },
        {
          number: 4,
          title: "Executive Presentations",
          description:
            "Develop the skills needed to present ideas effectively to senior leaders and stakeholders. Participants learn how to communicate strategically and influence decision-making.",
        },
        {
          number: 5,
          title: "Audience Engagement",
          description:
            "Learn how to capture attention, maintain interest, and encourage participation during presentations. Participants explore techniques for creating engaging presentation experiences.",
        },
        {
          number: 6,
          title: "Handling Questions",
          description:
            "Develop the ability to respond confidently and professionally to questions and feedback. Participants learn strategies for managing challenging situations and maintaining credibility.",
        },
      ],
      idealFor: ["Individual Contributors", "Team Leaders & Managers"],
      corporateCustomization:
        "Available based on team size, organizational objectives, learning outcomes, and preferred activity format.",
      imageUrl: courseImageMap["presentation-public-speaking"],
    },
    {
      id: "c15",
      slug: "interpersonal-skills",
      title: "Interpersonal Skills",
      description:
        "Strong interpersonal skills are essential for effective communication, collaboration, and professional success. This program helps participants build meaningful workplace relationships, enhance communication, develop empathy, and strengthen their ability to work effectively with colleagues, clients, and stakeholders across diverse environments.",
      longDescription:
        "Strong interpersonal skills are essential for effective communication, collaboration, and professional success. This program helps participants build meaningful workplace relationships, enhance communication, develop empathy, and strengthen their ability to work effectively with colleagues, clients, and stakeholders across diverse environments.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "All Levels" as SkillLevel,
      certificate: true,
      pillarSlug: "communication-effectiveness",
      pillarTitle: "Communication & Interpersonal Effectiveness",
      overview:
        "Strong interpersonal skills are essential for effective communication, collaboration, and professional success. This program helps participants build meaningful workplace relationships, enhance communication, develop empathy, and strengthen their ability to work effectively with colleagues, clients, and stakeholders across diverse environments.",
      benefits: [
        "Improved workplace communication and collaboration",
        "Stronger professional relationships and networking skills",
        "Enhanced listening and empathy abilities",
        "Increased trust and credibility with colleagues and stakeholders",
        "Better conflict prevention and relationship management",
        "Greater effectiveness in team and stakeholder interactions",
      ],
      modules: [
        {
          number: 1,
          title: "Relationship Management",
          description:
            "Learning how to build, maintain, and strengthen professional relationships that support collaboration, trust, and workplace success.",
        },
        {
          number: 2,
          title: "Building Rapport",
          description:
            "Developing techniques to establish positive connections, create mutual understanding, and foster productive interactions with others.",
        },
        {
          number: 3,
          title: "Active Listening",
          description:
            "Enhancing the ability to listen attentively, understand perspectives, and respond effectively to improve communication and reduce misunderstandings.",
        },
        {
          number: 4,
          title: "Empathy Development",
          description:
            "Building awareness of others' thoughts, feelings, and experiences to improve collaboration, communication, and workplace relationships.",
        },
        {
          number: 5,
          title: "Trust Building",
          description:
            "Understanding the key elements of trust and learning behaviors that promote credibility, reliability, and stronger professional relationships.",
        },
        {
          number: 6,
          title: "Stakeholder Management",
          description:
            "Developing skills to effectively engage, communicate, and build positive relationships with internal and external stakeholders.",
        },
      ],
      idealFor: ["Individual Contributors", "Cross-Functional Teams"],
      corporateCustomization:
        "Available based on team size, organizational objectives, learning outcomes, and preferred activity format.",
      imageUrl: courseImageMap["interpersonal-skills"],
    },
    {
      id: "c16",
      slug: "conflict-resolution",
      title: "Conflict Resolution",
      description:
        "Workplace conflicts are a natural part of any organization, but when managed effectively, they can strengthen relationships and improve collaboration. This program helps participants develop the skills to address disagreements constructively, communicate effectively, and build positive solutions that support workplace harmony.",
      longDescription:
        "Workplace conflicts are a natural part of any organization, but when managed effectively, they can strengthen relationships and improve collaboration. This program helps participants develop the skills to address disagreements constructively, communicate effectively, and build positive solutions that support workplace harmony.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "All Levels" as SkillLevel,
      certificate: true,
      pillarSlug: "communication-effectiveness",
      pillarTitle: "Communication & Interpersonal Effectiveness",
      overview:
        "Workplace conflicts are a natural part of any organization, but when managed effectively, they can strengthen relationships and improve collaboration. This program helps participants develop the skills to address disagreements constructively, communicate effectively, and build positive solutions that support workplace harmony.",
      benefits: [
        "Improved conflict management and resolution skills",
        "Greater confidence in handling difficult conversations",
        "Stronger negotiation and influencing abilities",
        "Enhanced collaboration and problem-solving",
        "Reduced workplace tensions and misunderstandings",
        "More positive and productive workplace relationships",
      ],
      modules: [
        {
          number: 1,
          title: "Understanding Conflict",
          description:
            "Explore the common causes and types of workplace conflict. Participants learn to identify conflict triggers, understand different perspectives, and respond more effectively to challenging situations.",
        },
        {
          number: 2,
          title: "Difficult Conversations",
          description:
            "Develop the confidence and communication skills needed to address sensitive issues professionally. Participants learn techniques for handling difficult discussions while maintaining positive relationships.",
        },
        {
          number: 3,
          title: "Negotiation Skills",
          description:
            "Learn the fundamentals of effective negotiation and achieving mutually beneficial outcomes. Participants explore strategies for resolving disagreements and influencing discussions constructively.",
        },
        {
          number: 4,
          title: "Collaborative Problem Solving",
          description:
            "Discover how teams can work together to identify challenges and develop practical solutions. Participants learn structured approaches that encourage cooperation and shared ownership.",
        },
        {
          number: 5,
          title: "Win-Win Solutions",
          description:
            "Understand how to create outcomes that benefit all parties involved. Participants learn techniques for finding common ground and building sustainable resolutions.",
        },
        {
          number: 6,
          title: "Workplace Harmony",
          description:
            "Learn how to foster positive workplace relationships and a culture of respect and collaboration. Participants gain practical strategies for reducing tensions and strengthening team cohesion.",
        },
      ],
      idealFor: [
        "Individual Contributors",
        "Team Leaders & Managers",
        "Cross-Functional Teams",
        "HR & People Professionals",
      ],
      corporateCustomization:
        "Available based on team size, organizational objectives, learning outcomes, and preferred activity format.",
      imageUrl: courseImageMap["conflict-resolution"],
    },
    {
      id: "c17",
      slug: "influencing-skills",
      title: "Influencing Skills",
      description:
        "The ability to influence others effectively is a critical skill for professionals at all levels. This program helps participants develop the confidence, communication techniques, and relationship-building skills needed to gain support, inspire action, and create positive outcomes without relying solely on formal authority.",
      longDescription:
        "The ability to influence others effectively is a critical skill for professionals at all levels. This program helps participants develop the confidence, communication techniques, and relationship-building skills needed to gain support, inspire action, and create positive outcomes without relying solely on formal authority.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "All Levels" as SkillLevel,
      certificate: true,
      pillarSlug: "communication-effectiveness",
      pillarTitle: "Communication & Interpersonal Effectiveness",
      overview:
        "The ability to influence others effectively is a critical skill for professionals at all levels. This program helps participants develop the confidence, communication techniques, and relationship-building skills needed to gain support, inspire action, and create positive outcomes without relying solely on formal authority.",
      benefits: [
        "Improved ability to influence and persuade effectively",
        "Greater confidence in professional interactions",
        "Enhanced stakeholder engagement and alignment",
        "Stronger executive presence and communication impact",
        "Increased credibility and professional trust",
        "Better collaboration and relationship management",
      ],
      modules: [
        {
          number: 1,
          title: "Persuasion Techniques",
          description:
            "Learning practical methods to communicate ideas effectively, gain buy-in, and encourage positive action through ethical persuasion.",
        },
        {
          number: 2,
          title: "Influencing Without Authority",
          description:
            "Developing strategies to influence decisions, build support, and drive results even when formal authority is limited.",
        },
        {
          number: 3,
          title: "Stakeholder Influence",
          description:
            "Understanding how to engage stakeholders, address their concerns, and build alignment around shared objectives.",
        },
        {
          number: 4,
          title: "Executive Presence",
          description:
            "Building confidence, professionalism, and communication skills that enhance credibility and impact in professional interactions.",
        },
        {
          number: 5,
          title: "Relationship Influence",
          description:
            "Strengthening professional relationships that support collaboration, trust, and long-term influence.",
        },
        {
          number: 6,
          title: "Credibility Building",
          description:
            "Developing behaviors that establish trust, reliability, and expertise, creating a strong foundation for influence.",
        },
      ],
      idealFor: [
        "Team Leaders & Managers",
        "Senior Leaders",
        "HR & People Professionals",
      ],
      corporateCustomization:
        "Available based on team size, organizational objectives, learning outcomes, and preferred activity format.",
      imageUrl: courseImageMap["influencing-skills"],
    },
    {
      id: "c18",
      slug: "customer-communication",
      title: "Customer Communication",
      description:
        "Effective customer communication is essential for building trust, strengthening relationships, and delivering exceptional service experiences. This program helps participants develop the communication skills needed to interact confidently with customers, manage expectations, handle challenging situations, and create positive customer experiences that support long-term business success.",
      longDescription:
        "Effective customer communication is essential for building trust, strengthening relationships, and delivering exceptional service experiences. This program helps participants develop the communication skills needed to interact confidently with customers, manage expectations, handle challenging situations, and create positive customer experiences that support long-term business success.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "All Levels" as SkillLevel,
      certificate: true,
      pillarSlug: "communication-effectiveness",
      pillarTitle: "Communication & Interpersonal Effectiveness",
      overview:
        "Effective customer communication is essential for building trust, strengthening relationships, and delivering exceptional service experiences. This program helps participants develop the communication skills needed to interact confidently with customers, manage expectations, handle challenging situations, and create positive customer experiences that support long-term business success.",
      benefits: [
        "Improved customer communication and service skills",
        "Stronger client relationships and customer trust",
        "Enhanced ability to handle challenging conversations",
        "Increased customer satisfaction and loyalty",
        "Greater confidence in professional interactions",
        "Improved customer experience and service excellence",
      ],
      modules: [
        {
          number: 1,
          title: "Customer Conversations",
          description:
            "Learning how to communicate clearly, professionally, and confidently with customers to understand needs and provide effective support.",
        },
        {
          number: 2,
          title: "Client Relationship Management",
          description:
            "Developing strategies to build and maintain strong client relationships based on trust, responsiveness, and consistent communication.",
        },
        {
          number: 3,
          title: "Service Communication",
          description:
            "Enhancing communication techniques that improve customer service quality, customer satisfaction, and overall service delivery.",
        },
        {
          number: 4,
          title: "Handling Escalations",
          description:
            "Learning practical approaches to managing difficult conversations, resolving concerns, and handling escalations professionally and effectively.",
        },
        {
          number: 5,
          title: "Customer Delight",
          description:
            "Understanding how to exceed customer expectations through proactive communication, responsiveness, and positive service experiences.",
        },
        {
          number: 6,
          title: "Professional Interaction",
          description:
            "Building professional communication habits that create credibility, strengthen relationships, and represent the organization positively.",
        },
      ],
      idealFor: ["Individual Contributors"],
      corporateCustomization:
        "Available based on team size, organizational objectives, learning outcomes, and preferred activity format.",
      imageUrl: courseImageMap["customer-communication"],
    },

    // Soft Skills & Professional Excellence Courses
    {
      id: "c19",
      slug: "emotional-intelligence",
      title: "Emotional Intelligence",
      description:
        "Emotional intelligence is essential for building strong relationships, managing workplace challenges, and enhancing professional effectiveness.",
      longDescription:
        "Emotional intelligence is essential for building strong relationships, managing workplace challenges, and enhancing professional effectiveness. This program helps participants develop self-awareness, emotional control, and interpersonal skills to navigate workplace situations with confidence and resilience.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Hybrid" as DeliveryMode,
      skillLevel: "Intermediate" as SkillLevel,
      certificate: true,
      pillarSlug: "soft-skills-excellence",
      pillarTitle: "Soft Skills & Professional Excellence",
      overview:
        "Emotional intelligence is essential for building strong relationships, managing workplace challenges, and enhancing professional effectiveness. This program helps participants develop self-awareness, emotional control, and interpersonal skills to navigate workplace situations with confidence and resilience.",
      benefits: [
        "Increased self-awareness and emotional intelligence",
        "Improved emotional control and self-management",
        "Stronger interpersonal and relationship-building skills",
        "Enhanced empathy and workplace collaboration",
        "Greater resilience in challenging situations",
        "More effective communication and conflict management",
      ],
      modules: [
        {
          number: 1,
          title: "Self-Awareness",
          description:
            "Develop a deeper understanding of personal emotions, behaviors, strengths, and growth areas. Participants learn how self-awareness improves decision-making and workplace effectiveness.",
        },
        {
          number: 2,
          title: "Self-Regulation",
          description:
            "Learn techniques for managing emotions and reactions in challenging situations. Participants explore strategies for maintaining composure, professionalism, and emotional balance.",
        },
        {
          number: 3,
          title: "Empathy",
          description:
            "Understand the importance of recognizing and valuing the perspectives of others. Participants learn how empathy strengthens relationships, communication, and collaboration.",
        },
        {
          number: 4,
          title: "Relationship Management",
          description:
            "Develop the skills needed to build and maintain positive professional relationships. Participants learn techniques for effective communication, collaboration, and conflict management.",
        },
        {
          number: 5,
          title: "Emotional Control",
          description:
            "Explore methods for managing stress, frustration, and emotional triggers in the workplace. Participants gain practical tools to respond thoughtfully and professionally.",
        },
        {
          number: 6,
          title: "Workplace Resilience",
          description:
            "Learn how to adapt to change, overcome setbacks, and maintain a positive mindset during challenges. Participants develop resilience strategies that support long-term success.",
        },
      ],
      idealFor: [
        "Individual Contributors",
        "Team Leaders & Managers",
        "HR & People Professionals",
      ],
      corporateCustomization:
        "Available based on team size, organizational objectives, and preferred activity format.",
      price: 4999,
      imageUrl: courseImageMap["emotional-intelligence"],
    },
    {
      id: "c20",
      slug: "professional-effectiveness",
      title: "Professional Effectiveness",
      description:
        "Professional effectiveness is the ability to manage time, priorities, and responsibilities efficiently while consistently delivering high-quality results.",
      longDescription:
        "Professional effectiveness is the ability to manage time, priorities, and responsibilities efficiently while consistently delivering high-quality results. This program equips participants with practical tools and techniques to improve productivity, strengthen accountability, enhance focus, and achieve personal and professional goals more effectively.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Virtual" as DeliveryMode,
      skillLevel: "All Levels" as SkillLevel,
      certificate: true,
      pillarSlug: "soft-skills-excellence",
      pillarTitle: "Soft Skills & Professional Excellence",
      overview:
        "Professional effectiveness is the ability to manage time, priorities, and responsibilities efficiently while consistently delivering high-quality results. This program equips participants with practical tools and techniques to improve productivity, strengthen accountability, enhance focus, and achieve personal and professional goals more effectively.",
      benefits: [
        "Improved time management and productivity",
        "Stronger goal-setting and planning skills",
        "Enhanced ability to prioritize effectively",
        "Increased personal accountability and ownership",
        "Better focus and concentration at work",
        "Greater overall professional effectiveness and performance",
      ],
      modules: [
        {
          number: 1,
          title: "Time Management",
          description:
            "Learning techniques to organize tasks, manage schedules effectively, and make better use of available time to improve performance.",
        },
        {
          number: 2,
          title: "Productivity Enhancement",
          description:
            "Exploring practical strategies to increase efficiency, eliminate distractions, and achieve more with available resources and time.",
        },
        {
          number: 3,
          title: "Goal Setting",
          description:
            "Developing the ability to set clear, achievable, and measurable goals that align with personal and organizational objectives.",
        },
        {
          number: 4,
          title: "Prioritization",
          description:
            "Understanding how to identify high-impact tasks, manage competing demands, and focus on activities that deliver the greatest value.",
        },
        {
          number: 5,
          title: "Personal Accountability",
          description:
            "Building responsibility for actions, commitments, and outcomes while developing a proactive and ownership-driven approach to work.",
        },
        {
          number: 6,
          title: "Focus Management",
          description:
            "Learning methods to improve concentration, reduce distractions, and maintain attention on important tasks and objectives.",
        },
      ],
      idealFor: ["Individual Contributors"],
      corporateCustomization:
        "Available based on team size, organizational objectives, learning outcomes, and preferred activity format.",
      price: 4999,
      imageUrl: courseImageMap["professional-effectiveness"],
    },
    {
      id: "c21",
      slug: "business-etiquette",
      title: "Business Etiquette",
      description:
        "This program helps participants develop the professional behaviors, communication styles, and workplace etiquette expected in modern business environments, enabling them to represent themselves and their organizations with confidence and professionalism.",
      longDescription:
        "This program helps participants develop the professional behaviors, communication styles, and workplace etiquette expected in modern business environments, enabling them to represent themselves and their organizations with confidence and professionalism.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "In-Person" as DeliveryMode,
      skillLevel: "All Levels" as SkillLevel,
      certificate: true,
      pillarSlug: "soft-skills-excellence",
      pillarTitle: "Soft Skills & Professional Excellence",
      overview:
        "This program helps participants develop the professional behaviors, communication styles, and workplace etiquette expected in modern business environments, enabling them to represent themselves and their organizations with confidence and professionalism.",
      benefits: [
        "Improved professional image and workplace credibility",
        "Enhanced confidence in business interactions",
        "Stronger workplace relationships and communication",
        "Better understanding of corporate etiquette standards",
        "Increased executive presence and professionalism",
        "Greater ability to represent the organization effectively",
      ],
      modules: [
        {
          number: 1,
          title: "Corporate Etiquette",
          description:
            "Understanding the standards of professional behavior, communication, and workplace interactions expected in corporate environments.",
        },
        {
          number: 2,
          title: "Workplace Behaviour",
          description:
            "Developing positive workplace habits that promote professionalism, respect, collaboration, and organizational success.",
        },
        {
          number: 3,
          title: "Professional Conduct",
          description:
            "Learning how to demonstrate integrity, accountability, and professionalism in daily interactions and business situations.",
        },
        {
          number: 4,
          title: "Executive Presence",
          description:
            "Building confidence, communication skills, and professional demeanor that enhance credibility and influence in the workplace.",
        },
        {
          number: 5,
          title: "Personal Branding",
          description:
            "Understanding how to create and maintain a positive professional image that reflects individual strengths and values.",
        },
        {
          number: 6,
          title: "Business Dining Etiquette",
          description:
            "Learning professional dining practices and social etiquette to confidently represent oneself and the organization during business events and meetings.",
        },
      ],
      idealFor: ["Individual Contributors"],
      corporateCustomization:
        "Available based on team size, organizational objectives, learning outcomes, and preferred activity format.",
      price: 4999,
      imageUrl: courseImageMap["business-etiquette"],
    },
    {
      id: "c22",
      slug: "problem-solving-decision-making",
      title: "Problem Solving & Decision Making",
      description:
        "Effective problem-solving and decision-making are essential for overcoming workplace challenges and achieving business goals.",
      longDescription:
        "Effective problem-solving and decision-making are essential for overcoming workplace challenges and achieving business goals. This program helps participants develop structured approaches to analyzing situations, evaluating options, and making informed decisions through practical exercises, case studies, and real-world applications.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Hybrid" as DeliveryMode,
      skillLevel: "Intermediate" as SkillLevel,
      certificate: true,
      pillarSlug: "soft-skills-excellence",
      pillarTitle: "Soft Skills & Professional Excellence",
      overview:
        "Effective problem-solving and decision-making are essential for overcoming workplace challenges and achieving business goals. This program helps participants develop structured approaches to analyzing situations, evaluating options, and making informed decisions through practical exercises, case studies, and real-world applications.",
      benefits: [
        "Improved critical thinking and analytical skills",
        "More effective problem-solving approaches",
        "Increased confidence in decision-making",
        "Enhanced creativity and innovation",
        "Better strategic planning and business thinking",
        "Stronger risk evaluation and management capabilities",
      ],
      modules: [
        {
          number: 1,
          title: "Critical Thinking",
          description:
            "Develop the ability to analyze information objectively and evaluate situations from multiple perspectives. Participants learn techniques for making sound judgments and informed decisions.",
        },
        {
          number: 2,
          title: "Root Cause Analysis",
          description:
            "Learn how to identify the underlying causes of problems rather than focusing on symptoms. Participants explore structured methods for diagnosing issues and developing effective solutions.",
        },
        {
          number: 3,
          title: "Decision Frameworks",
          description:
            "Understand practical tools and frameworks that support effective decision-making. Participants learn how to evaluate alternatives and choose the best course of action.",
        },
        {
          number: 4,
          title: "Creative Thinking",
          description:
            "Discover techniques for generating innovative ideas and approaching challenges from new perspectives. Participants learn how to improve creativity and problem-solving effectiveness.",
        },
        {
          number: 5,
          title: "Strategic Thinking",
          description:
            "Develop the ability to consider long-term implications and opportunities when making decisions. Participants learn how to align actions with organizational goals and future growth.",
        },
        {
          number: 6,
          title: "Risk Assessment",
          description:
            "Learn how to identify, evaluate, and manage potential risks associated with decisions. Participants gain practical tools for balancing opportunities with potential challenges.",
        },
      ],
      idealFor: [
        "Individual Contributors",
        "Team Leaders & Managers",
      ],
      corporateCustomization:
        "Available based on team size, organizational objectives, and preferred activity format.",
      price: 4999,
      imageUrl: courseImageMap["problem-solving-decision-making"],
    },
    {
      id: "c23",
      slug: "adaptability-agility",
      title: "Adaptability & Agility",
      description:
        "In today's rapidly changing business environment, adaptability is essential for success.",
      longDescription:
        "In today's rapidly changing business environment, adaptability is essential for success. This program helps participants develop the mindset, resilience, and skills needed to embrace change, respond to new challenges, and thrive in evolving workplace conditions.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Hybrid" as DeliveryMode,
      skillLevel: "All Levels" as SkillLevel,
      certificate: true,
      pillarSlug: "soft-skills-excellence",
      pillarTitle: "Soft Skills & Professional Excellence",
      overview:
        "In today's rapidly changing business environment, adaptability is essential for success. This program helps participants develop the mindset, resilience, and skills needed to embrace change, respond to new challenges, and thrive in evolving workplace conditions.",
      benefits: [
        "Increased adaptability and resilience during change",
        "Stronger growth and learning mindset",
        "Improved workplace agility and flexibility",
        "Enhanced innovation and creative thinking",
        "Greater confidence in navigating uncertainty",
        "Improved future readiness and continuous learning capabilities",
      ],
      modules: [
        {
          number: 1,
          title: "Managing Change",
          description:
            "Learn how to navigate workplace changes with confidence and resilience. Participants explore strategies for adapting to new situations, overcoming resistance, and maintaining productivity.",
        },
        {
          number: 2,
          title: "Growth Mindset",
          description:
            "Develop a mindset that views challenges as opportunities for learning and improvement. Participants learn how to embrace feedback, overcome setbacks, and continuously grow.",
        },
        {
          number: 3,
          title: "Workplace Agility",
          description:
            "Understand how to respond effectively to changing priorities and business demands. Participants learn techniques for staying flexible, proactive, and solution-focused.",
        },
        {
          number: 4,
          title: "Innovation Mindset",
          description:
            "Learn how to approach challenges creatively and identify opportunities for improvement. Participants develop habits that encourage innovation and forward-thinking.",
        },
        {
          number: 5,
          title: "Learning Agility",
          description:
            "Build the ability to quickly acquire new knowledge and adapt to unfamiliar situations. Participants learn how continuous learning supports personal and professional growth.",
        },
        {
          number: 6,
          title: "Future Readiness",
          description:
            "Explore the skills and mindsets needed to succeed in an evolving workplace. Participants learn how to prepare for future challenges and remain relevant in a dynamic business environment.",
        },
      ],
      idealFor: [
        "Individual Contributors",
        "Team Leaders & Managers",
        "HR & People Professionals",
      ],
      corporateCustomization:
        "Available based on team size, organizational objectives, learning outcomes, and preferred activity format.",
      price: 4999,
      imageUrl: courseImageMap["adaptability-agility"],
    },
    {
      id: "c24",
      slug: "workplace-excellence",
      title: "Workplace Excellence",
      description:
        "Workplace excellence is achieved when individuals consistently demonstrate accountability, professionalism, discipline, and a commitment to high performance.",
      longDescription:
        "Workplace excellence is achieved when individuals consistently demonstrate accountability, professionalism, discipline, and a commitment to high performance. This program helps participants develop the mindset, behaviors, and habits required to take ownership of their work, maintain professional standards, and contribute effectively to organizational success.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Hybrid" as DeliveryMode,
      skillLevel: "Intermediate" as SkillLevel,
      certificate: true,
      pillarSlug: "soft-skills-excellence",
      pillarTitle: "Soft Skills & Professional Excellence",
      overview:
        "Workplace excellence is achieved when individuals consistently demonstrate accountability, professionalism, discipline, and a commitment to high performance. This program helps participants develop the mindset, behaviors, and habits required to take ownership of their work, maintain professional standards, and contribute effectively to organizational success.",
      benefits: [
        "Increased ownership and accountability at work",
        "Enhanced professionalism and workplace discipline",
        "Improved productivity and performance standards",
        "Stronger commitment to quality and excellence",
        "Better decision-making and professional maturity",
        "Greater contribution to organizational success",
      ],
      modules: [
        {
          number: 1,
          title: "Ownership Culture",
          description:
            "Understanding the importance of taking responsibility for actions, decisions, and outcomes while contributing proactively to organizational goals.",
        },
        {
          number: 2,
          title: "Professional Maturity",
          description:
            "Developing the ability to handle workplace challenges with professionalism, emotional intelligence, and sound judgment.",
        },
        {
          number: 3,
          title: "Accountability",
          description:
            "Building a strong sense of responsibility for commitments, performance, and delivering quality results consistently.",
        },
        {
          number: 4,
          title: "Workplace Discipline",
          description:
            "Learning habits and practices that promote reliability, consistency, punctuality, and professional conduct in the workplace.",
        },
        {
          number: 5,
          title: "High Performance Habits",
          description:
            "Exploring behaviors and routines that improve productivity, efficiency, and long-term professional success.",
        },
        {
          number: 6,
          title: "Excellence Mindset",
          description:
            "Cultivating a continuous improvement mindset focused on quality, learning, growth, and achieving outstanding results.",
        },
      ],
      idealFor: ["Individual Contributors"],
      corporateCustomization:
        "Available based on team size, organizational objectives, learning outcomes, and preferred activity format.",
      price: 4999,
      imageUrl: courseImageMap["workplace-excellence"],
    },

    // Coaching & Mentoring Courses
    {
      id: "c25",
      slug: "executive-coaching",
      title: "Executive Coaching",
      description:
        "Effective leadership requires strategic thinking, influence, confidence, and the ability to navigate complex challenges.",
      longDescription:
        "Effective leadership requires strategic thinking, influence, confidence, and the ability to navigate complex challenges. This program helps leaders strengthen their leadership capabilities, enhance executive presence, and drive meaningful business impact through practical frameworks, coaching, and real-world applications.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Hybrid" as DeliveryMode,
      skillLevel: "Advanced" as SkillLevel,
      certificate: true,
      pillarSlug: "coaching-mentoring",
      pillarTitle: "Coaching & Mentoring",
      overview:
        "Effective leadership requires strategic thinking, influence, confidence, and the ability to navigate complex challenges. This program helps leaders strengthen their leadership capabilities, enhance executive presence, and drive meaningful business impact through practical frameworks, coaching, and real-world applications.",
      benefits: [
        "Enhanced strategic leadership capabilities",
        "Stronger executive presence and credibility",
        "Improved influence and stakeholder engagement",
        "Greater confidence in decision-making",
        "Better leadership during change and transformation",
        "Increased organizational impact and leadership effectiveness",
      ],
      modules: [
        {
          number: 1,
          title: "Strategic Leadership",
          description:
            "Develop the ability to think beyond daily operations and focus on long-term organizational success. Participants learn how to align decisions and actions with strategic business goals.",
        },
        {
          number: 2,
          title: "Executive Presence",
          description:
            "Build the confidence, credibility, and professional presence needed to lead effectively. Participants explore techniques for enhancing communication, influence, and leadership impact.",
        },
        {
          number: 3,
          title: "Business Influence",
          description:
            "Learn how to influence decisions, gain stakeholder support, and drive positive outcomes. Participants develop skills to communicate persuasively and build organizational alignment.",
        },
        {
          number: 4,
          title: "Change Leadership",
          description:
            "Understand how to lead teams through change and transformation. Participants learn strategies for managing resistance, fostering engagement, and driving successful change initiatives.",
        },
        {
          number: 5,
          title: "Decision Making",
          description:
            "Strengthen the ability to make informed and effective decisions in complex situations. Participants explore practical frameworks for balancing priorities, risks, and opportunities.",
        },
        {
          number: 6,
          title: "Stakeholder Management",
          description:
            "Learn how to build and maintain productive relationships with key stakeholders. Participants develop strategies for managing expectations, improving collaboration, and creating long-term value.",
        },
      ],
      idealFor: ["Senior Leaders"],
      corporateCustomization:
        "Available based on team size, organizational objectives, and preferred activity format.",
      price: 4999,
      imageUrl: courseImageMap["executive-coaching"],
    },
    {
      id: "c26",
      slug: "leadership-coaching",
      title: "Leadership Coaching",
      description:
        "Effective leadership involves guiding, developing, and empowering people to achieve their full potential.",
      longDescription:
        "Effective leadership involves guiding, developing, and empowering people to achieve their full potential. This program helps leaders build essential coaching and leadership skills to improve team performance, manage challenges effectively, foster employee growth, and create a positive and high-performing work environment.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Hybrid" as DeliveryMode,
      skillLevel: "Intermediate" as SkillLevel,
      certificate: true,
      pillarSlug: "coaching-mentoring",
      pillarTitle: "Coaching & Mentoring",
      overview:
        "Effective leadership involves guiding, developing, and empowering people to achieve their full potential. This program helps leaders build essential coaching and leadership skills to improve team performance, manage challenges effectively, foster employee growth, and create a positive and high-performing work environment.",
      benefits: [
        "Improved leadership and coaching effectiveness",
        "Stronger team performance and engagement",
        "Enhanced delegation and accountability skills",
        "Better conflict resolution and relationship management",
        "Increased employee development and retention",
        "Greater confidence in performance and coaching conversations",
      ],
      modules: [
        {
          number: 1,
          title: "Team Leadership",
          description:
            "Developing the skills needed to lead teams effectively, inspire collaboration, and drive performance toward shared goals.",
        },
        {
          number: 2,
          title: "Delegation",
          description:
            "Learning how to assign responsibilities appropriately, empower team members, and ensure accountability while maximizing team effectiveness.",
        },
        {
          number: 3,
          title: "Performance Conversations",
          description:
            "Building confidence in conducting constructive performance discussions that provide feedback, support growth, and improve results.",
        },
        {
          number: 4,
          title: "Conflict Management",
          description:
            "Understanding practical approaches to resolving workplace conflicts professionally while maintaining positive working relationships.",
        },
        {
          number: 5,
          title: "Employee Development",
          description:
            "Learning strategies to support employee growth, enhance capabilities, and create opportunities for continuous learning and improvement.",
        },
        {
          number: 6,
          title: "Coaching Skills",
          description:
            "Developing coaching techniques that help employees build confidence, solve problems, improve performance, and achieve their potential.",
        },
      ],
      idealFor: ["Team Leaders & Managers", "Senior Leaders"],
      corporateCustomization:
        "Available based on team size, organizational objectives, and preferred activity format.",
      price: 4999,
      imageUrl: courseImageMap["leadership-coaching"],
    },
    {
      id: "c27",
      slug: "performance-coaching",
      title: "Performance Coaching",
      description:
        "Performance coaching focuses on helping individuals unlock their potential, improve effectiveness, and achieve meaningful results.",
      longDescription:
        "Performance coaching focuses on helping individuals unlock their potential, improve effectiveness, and achieve meaningful results. This program equips participants with practical tools and coaching techniques to enhance productivity, overcome workplace challenges, strengthen accountability, and support continuous personal and professional growth.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Virtual" as DeliveryMode,
      skillLevel: "Intermediate" as SkillLevel,
      certificate: true,
      pillarSlug: "coaching-mentoring",
      pillarTitle: "Coaching & Mentoring",
      overview:
        "Performance coaching focuses on helping individuals unlock their potential, improve effectiveness, and achieve meaningful results. This program equips participants with practical tools and coaching techniques to enhance productivity, overcome workplace challenges, strengthen accountability, and support continuous personal and professional growth.",
      benefits: [
        "Improved goal-setting and achievement capabilities",
        "Enhanced productivity and work performance",
        "Greater confidence in handling workplace challenges",
        "Increased personal effectiveness and self-management",
        "Stronger accountability and ownership mindset",
        "Better career growth and development planning",
      ],
      modules: [
        {
          number: 1,
          title: "Goal Achievement",
          description:
            "Learning how to set clear objectives, create actionable plans, and stay focused on achieving desired outcomes.",
        },
        {
          number: 2,
          title: "Productivity Improvement",
          description:
            "Exploring techniques to improve efficiency, manage time effectively, and maximize performance in daily work activities.",
        },
        {
          number: 3,
          title: "Workplace Challenges",
          description:
            "Developing problem-solving approaches and strategies to navigate workplace obstacles and maintain performance under pressure.",
        },
        {
          number: 4,
          title: "Personal Effectiveness",
          description:
            "Building habits and skills that improve decision-making, communication, organization, and overall workplace effectiveness.",
        },
        {
          number: 5,
          title: "Accountability",
          description:
            "Strengthening responsibility for actions, commitments, and results while fostering a proactive approach to performance improvement.",
        },
        {
          number: 6,
          title: "Career Development",
          description:
            "Understanding how continuous learning, skill enhancement, and career planning contribute to long-term professional success.",
        },
      ],
      idealFor: ["Individual Contributors", "Team Leaders & Managers"],
      corporateCustomization:
        "Available based on team size, organizational objectives, and preferred activity format.",
      price: 4999,
      imageUrl: courseImageMap["performance-coaching"],
    },
    {
      id: "c28",
      slug: "career-coaching",
      title: "Career Coaching",
      description:
        "Career growth requires clarity, continuous learning, and the confidence to navigate professional opportunities and transitions.",
      longDescription:
        "Career growth requires clarity, continuous learning, and the confidence to navigate professional opportunities and transitions. This program helps individuals define career goals, strengthen leadership potential, and create actionable plans for long-term success through coaching, self-assessment, and practical development strategies.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Virtual" as DeliveryMode,
      skillLevel: "All Levels" as SkillLevel,
      certificate: true,
      pillarSlug: "coaching-mentoring",
      pillarTitle: "Coaching & Mentoring",
      overview:
        "Career growth requires clarity, continuous learning, and the confidence to navigate professional opportunities and transitions. This program helps individuals define career goals, strengthen leadership potential, and create actionable plans for long-term success through coaching, self-assessment, and practical development strategies.",
      benefits: [
        "Greater clarity on career goals and development plans",
        "Enhanced leadership readiness and professional confidence",
        "Stronger personal brand and professional presence",
        "Improved ability to navigate role transitions",
        "Increased focus on continuous learning and growth",
        "Accelerated career progression and long-term success",
      ],
      modules: [
        {
          number: 1,
          title: "Career Planning",
          description:
            "Learn how to define career goals, identify growth opportunities, and create a roadmap for professional success. Participants explore strategies for aligning strengths and aspirations with long-term objectives.",
        },
        {
          number: 2,
          title: "Leadership Readiness",
          description:
            "Develop the skills, mindset, and confidence needed for greater responsibilities and leadership roles. Participants learn how to prepare for future career advancement.",
        },
        {
          number: 3,
          title: "Professional Growth",
          description:
            "Explore strategies for continuous learning, skill development, and career progression. Participants identify opportunities to enhance their effectiveness and expand their capabilities.",
        },
        {
          number: 4,
          title: "Personal Branding",
          description:
            "Understand how to build and communicate a strong professional identity. Participants learn techniques for improving visibility, credibility, and professional reputation.",
        },
        {
          number: 5,
          title: "Role Transition Support",
          description:
            "Learn how to navigate promotions, new responsibilities, and career transitions successfully. Participants develop strategies for adapting quickly and performing effectively in new roles.",
        },
        {
          number: 6,
          title: "Career Acceleration",
          description:
            "Discover practical approaches for advancing professional growth and achieving career goals. Participants learn how to leverage opportunities, build valuable relationships, and position themselves for success.",
        },
      ],
      idealFor: ["Individual Contributors", "Team Leaders & Managers"],
      corporateCustomization:
        "Available based on team size, organizational objectives, and preferred activity format.",
      price: 4999,
      imageUrl: courseImageMap["career-coaching"],
    },
    {
      id: "c29",
      slug: "mentoring-programs",
      title: "Mentoring Programs",
      description:
        "Mentoring is a powerful approach to developing talent, sharing knowledge, and preparing individuals for future growth opportunities.",
      longDescription:
        "Mentoring is a powerful approach to developing talent, sharing knowledge, and preparing individuals for future growth opportunities. This program helps participants build meaningful mentoring relationships that support leadership development, career progression, knowledge transfer, and long-term organizational success.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "In-Person" as DeliveryMode,
      skillLevel: "All Levels" as SkillLevel,
      certificate: true,
      pillarSlug: "coaching-mentoring",
      pillarTitle: "Coaching & Mentoring",
      overview:
        "Mentoring is a powerful approach to developing talent, sharing knowledge, and preparing individuals for future growth opportunities. This program helps participants build meaningful mentoring relationships that support leadership development, career progression, knowledge transfer, and long-term organizational success.",
      benefits: [
        "Enhanced leadership and career development",
        "Stronger knowledge sharing and collaboration",
        "Improved employee engagement and retention",
        "Increased readiness for future leadership roles",
        "Better succession planning and talent development",
        "Stronger mentoring and coaching culture within the organization",
      ],
      modules: [
        {
          number: 1,
          title: "Emerging Leaders Mentoring",
          description:
            "Supporting future leaders through guidance, skill development, and practical insights that prepare them for leadership responsibilities.",
        },
        {
          number: 2,
          title: "Women Leadership Mentoring",
          description:
            "Empowering women professionals through mentorship focused on leadership growth, confidence building, career advancement, and professional development.",
        },
        {
          number: 3,
          title: "High-Potential Mentoring",
          description:
            "Providing targeted development and guidance for high-performing employees identified for future leadership and critical organizational roles.",
        },
        {
          number: 4,
          title: "Group Mentoring",
          description:
            "Facilitating collaborative mentoring experiences where participants learn from mentors and peers through shared discussions and experiences.",
        },
        {
          number: 5,
          title: "Reverse Mentoring",
          description:
            "Encouraging mutual learning by enabling junior employees to share fresh perspectives, digital insights, and new ways of thinking with senior leaders.",
        },
        {
          number: 6,
          title: "Succession Mentoring",
          description:
            "Supporting leadership continuity by facilitating knowledge transfer and preparing future leaders for key organizational positions.",
        },
      ],
      idealFor: ["Team Leaders & Managers", "Senior Leaders", "HR & People Professionals"],
      corporateCustomization:
        "Available based on team size, organizational objectives, and preferred activity format.",
      price: 4999,
      imageUrl: courseImageMap["mentoring-programs"],
    },
    {
      id: "c30",
      slug: "team-coaching",
      title: "Team Coaching",
      description:
        "High-performing teams are built on trust, accountability, collaboration, and shared goals.",
      longDescription:
        "High-performing teams are built on trust, accountability, collaboration, and shared goals. This program helps teams strengthen relationships, improve communication, and enhance overall effectiveness through practical discussions, coaching, and workplace-focused learning experiences.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "In-Person" as DeliveryMode,
      skillLevel: "Intermediate" as SkillLevel,
      certificate: true,
      pillarSlug: "coaching-mentoring",
      pillarTitle: "Coaching & Mentoring",
      overview:
        "High-performing teams are built on trust, accountability, collaboration, and shared goals. This program helps teams strengthen relationships, improve communication, and enhance overall effectiveness through practical discussions, coaching, and workplace-focused learning experiences.",
      benefits: [
        "Improved team communication and collaboration",
        "Stronger accountability and ownership within teams",
        "Better alignment around goals and priorities",
        "Enhanced conflict resolution and problem-solving skills",
        "Increased trust, cohesion, and team engagement",
        "Higher team effectiveness and overall performance",
      ],
      modules: [
        {
          number: 1,
          title: "Team Dynamics",
          description:
            "Understand how individual behaviors, communication styles, and group interactions influence team performance. Participants learn strategies for building stronger cohesion and collaboration.",
        },
        {
          number: 2,
          title: "Team Accountability",
          description:
            "Learn how personal ownership and collective responsibility contribute to team success. Participants develop habits that strengthen accountability and improve results.",
        },
        {
          number: 3,
          title: "Collaboration Effectiveness",
          description:
            "Explore techniques for improving communication, coordination, and teamwork. Participants learn how to overcome barriers and create more effective collaboration.",
        },
        {
          number: 4,
          title: "Shared Goals",
          description:
            "Understand how to align individual contributions with team and organizational objectives. Participants learn strategies for creating clarity, commitment, and collective focus.",
        },
        {
          number: 5,
          title: "Conflict Resolution",
          description:
            "Learn practical approaches for addressing workplace disagreements constructively. Participants develop skills to improve communication and find mutually beneficial solutions.",
        },
        {
          number: 6,
          title: "Team Alignment",
          description:
            "Explore strategies for improving coordination, clarifying expectations, and strengthening team focus. Participants learn how to create greater alignment and shared direction.",
        },
      ],
      idealFor: ["Team Leaders & Managers", "Cross-Functional Teams"],
      corporateCustomization:
        "Available based on team size, organizational objectives, and preferred activity format.",
      price: 4999,
      imageUrl: courseImageMap["team-coaching"],
    },

    // Leadership Development Courses
    {
      id: "c31",
      slug: "emerging-leaders-program",
      title: "Emerging Leaders Program",
      description:
        "The Emerging Leaders Program is designed to prepare high-potential employees and future leaders for greater responsibilities within the organization.",
      longDescription:
        "The Emerging Leaders Program is designed to prepare high-potential employees and future leaders for greater responsibilities within the organization. The program focuses on building essential leadership capabilities, strengthening professional confidence, and developing the mindset and skills needed to lead teams, influence others, and drive organizational success.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "Beginner" as SkillLevel,
      certificate: true,
      pillarSlug: "leadership-development",
      pillarTitle: "Leadership Development",
      overview:
        "The Emerging Leaders Program is designed to prepare high-potential employees and future leaders for greater responsibilities within the organization.",
      benefits: [
        "Stronger leadership confidence and self-awareness",
        "Improved communication and relationship-building skills",
        "Enhanced accountability and ownership mindset",
        "Better team leadership and collaboration abilities",
        "Increased influence and professional credibility",
        "Greater readiness for future leadership responsibilities",
      ],
      modules: [
        {
          number: 1,
          title: "Leadership Foundations",
          description:
            "Understanding the core principles of effective leadership and the key responsibilities of leaders in today's workplace.",
        },
        {
          number: 2,
          title: "Personal Leadership",
          description:
            "Developing self-awareness, emotional intelligence, and personal effectiveness to lead oneself before leading others.",
        },
        {
          number: 3,
          title: "Ownership & Accountability",
          description:
            "Building a proactive mindset that encourages responsibility, accountability, and commitment to achieving results.",
        },
        {
          number: 4,
          title: "Communication for Leaders",
          description:
            "Enhancing communication skills to provide direction, build trust, deliver feedback, and engage teams effectively.",
        },
        {
          number: 5,
          title: "Team Leadership",
          description:
            "Learning how to motivate, support, and guide teams toward achieving common goals and high performance.",
        },
        {
          number: 6,
          title: "Influence Skills",
          description:
            "Developing the ability to gain buy-in, build credibility, and positively influence stakeholders and team members.",
        },
      ],
      idealFor: ["Individual Contributors", "Team Leaders & Managers"],
      corporateCustomization:
        "Available based on team size, organizational objectives, learning outcomes, and preferred activity format.",
      price: 4999,
      imageUrl: courseImageMap["emerging-leaders-program"],
    },
    {
      id: "c32",
      slug: "first-time-manager-development",
      title: "First-Time Manager Development",
      description:
        "Transitioning from an individual contributor to a manager is a significant career milestone.",
      longDescription:
        "Transitioning from an individual contributor to a manager is a significant career milestone. This program equips first-time managers with the leadership, communication, and people management skills needed to lead teams confidently, manage performance effectively, and build strong working relationships.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "Beginner" as SkillLevel,
      certificate: true,
      pillarSlug: "leadership-development",
      pillarTitle: "Leadership Development",
      overview:
        "Transitioning from an individual contributor to a manager is a significant career milestone.",
      benefits: [
        "Increased confidence in managing and leading teams",
        "Improved performance management and delegation skills",
        "Stronger coaching and employee development capabilities",
        "Enhanced team motivation and engagement",
        "More effective feedback and difficult conversations",
        "Greater leadership readiness and managerial effectiveness",
      ],
      modules: [
        {
          number: 1,
          title: "Transition to Manager",
          description:
            "Learn how to successfully shift from an individual contributor to a leadership role. Participants explore strategies for building credibility, managing responsibilities, and leading with confidence.",
        },
        {
          number: 2,
          title: "Managing Performance",
          description:
            "Understand how to set expectations, monitor progress, and support employee success. Participants learn practical approaches to driving accountability and improving team performance.",
        },
        {
          number: 3,
          title: "Delegation",
          description:
            "Develop the ability to assign responsibilities effectively and empower team members. Participants learn how to delegate tasks while maintaining accountability and productivity.",
        },
        {
          number: 4,
          title: "Coaching Team Members",
          description:
            "Build coaching skills that support employee growth and development. Participants learn techniques for providing guidance, encouraging improvement, and unlocking team potential.",
        },
        {
          number: 5,
          title: "Team Motivation",
          description:
            "Explore what drives employee engagement and performance. Participants learn practical strategies for motivating team members and creating a positive work environment.",
        },
        {
          number: 6,
          title: "Feedback Conversations",
          description:
            "Learn how to deliver constructive feedback that supports growth and performance improvement. Participants develop skills for conducting effective and meaningful feedback discussions.",
        },
      ],
      idealFor: ["Individual Contributors", "Team Leaders & Managers"],
      corporateCustomization:
        "Available based on team size, organizational objectives, and preferred activity format.",
      price: 4999,
      imageUrl: courseImageMap["first-time-manager-development"],
    },
    {
      id: "c33",
      slug: "strategic-leadership",
      title: "Strategic Leadership",
      description:
        "Strategic leadership enables organizations to navigate change, seize opportunities, and achieve long-term success.",
      longDescription:
        "Strategic leadership enables organizations to navigate change, seize opportunities, and achieve long-term success. This program helps leaders develop the strategic mindset, business understanding, and decision-making capabilities needed to drive results, align teams, and create sustainable organizational value.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "Advanced" as SkillLevel,
      certificate: true,
      pillarSlug: "leadership-development",
      pillarTitle: "Leadership Development",
      overview:
        "Strategic leadership enables organizations to navigate change, seize opportunities, and achieve long-term success.",
      benefits: [
        "Stronger strategic thinking and decision-making skills",
        "Improved understanding of business and organizational dynamics",
        "Enhanced ability to align teams with organizational vision",
        "Greater confidence in leading change and transformation",
        "Increased innovation and growth-oriented leadership",
        "Improved organizational effectiveness and business impact",
      ],
      modules: [
        {
          number: 1,
          title: "Strategic Thinking",
          description:
            "Develop the ability to analyze complex situations, identify opportunities, and make decisions with a long-term perspective. Participants learn frameworks for aligning actions with strategic objectives.",
        },
        {
          number: 2,
          title: "Business Acumen",
          description:
            "Gain a deeper understanding of business functions, financial drivers, and market dynamics. Participants learn how to make decisions that support overall business performance.",
        },
        {
          number: 3,
          title: "Vision & Alignment",
          description:
            "Learn how to communicate a clear vision and align teams around shared goals. Participants explore strategies for creating commitment and driving organizational focus.",
        },
        {
          number: 4,
          title: "Leading Change",
          description:
            "Understand how to lead teams through change and transformation effectively. Participants learn approaches for managing resistance and fostering engagement during transitions.",
        },
        {
          number: 5,
          title: "Innovation Leadership",
          description:
            "Explore ways to encourage creative thinking and drive innovation within teams. Participants learn how to create an environment that supports new ideas and continuous improvement.",
        },
        {
          number: 6,
          title: "Organizational Effectiveness",
          description:
            "Discover strategies for improving organizational performance, strengthening collaboration, and enhancing team alignment. Participants learn how to build a more effective and high-performing organization.",
        },
      ],
      idealFor: ["Team Leaders & Managers", "Senior Leaders"],
      corporateCustomization:
        "Available based on team size, organizational objectives, learning outcomes, and preferred activity format.",
      price: 4999,
      imageUrl: courseImageMap["strategic-leadership"],
    },
    {
      id: "c34",
      slug: "leadership-communication",
      title: "Leadership Communication",
      description:
        "Effective communication is one of the most important leadership skills.",
      longDescription:
        "Effective communication is one of the most important leadership skills. This program helps leaders communicate with clarity, confidence, and influence across different audiences. Participants will learn how to strengthen their executive presence, engage stakeholders, deliver impactful messages, and build credibility.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "Intermediate" as SkillLevel,
      certificate: true,
      pillarSlug: "leadership-development",
      pillarTitle: "Leadership Development",
      overview:
        "Effective communication is one of the most important leadership skills.",
      benefits: [
        "Enhanced executive presence and communication impact",
        "Improved stakeholder engagement and influence",
        "Greater confidence in public speaking and presentations",
        "Stronger leadership storytelling abilities",
        "Better communication with senior leaders and decision-makers",
        "Increased credibility and leadership effectiveness",
      ],
      modules: [
        {
          number: 1,
          title: "Executive Presence",
          description:
            "Developing confidence, credibility, and professional presence to communicate effectively and inspire trust in leadership roles.",
        },
        {
          number: 2,
          title: "Influencing Stakeholders",
          description:
            "Learning techniques to engage stakeholders, build alignment, and gain support for ideas, initiatives, and organizational goals.",
        },
        {
          number: 3,
          title: "Leadership Storytelling",
          description:
            "Using storytelling as a leadership tool to communicate vision, inspire teams, and create meaningful connections with audiences.",
        },
        {
          number: 4,
          title: "Executive Communication",
          description:
            "Enhancing communication skills for delivering clear, concise, and impactful messages in professional and leadership settings.",
        },
        {
          number: 5,
          title: "Public Speaking",
          description:
            "Building confidence and effectiveness in presenting ideas, leading discussions, and speaking to groups of varying sizes.",
        },
        {
          number: 6,
          title: "Boardroom Communication",
          description:
            "Developing the ability to communicate strategically with senior leaders, executives, and key decision-makers in high-level meetings.",
        },
      ],
      idealFor: ["Team Leaders & Managers", "Senior Leaders"],
      corporateCustomization:
        "Available based on team size, organizational objectives, learning outcomes, and preferred activity format.",
      price: 4999,
      imageUrl: courseImageMap["leadership-communication"],
    },
    {
      id: "c35",
      slug: "people-leadership",
      title: "People Leadership",
      description:
        "People leadership is about inspiring, developing, and empowering individuals to achieve their best while contributing to organizational success.",
      longDescription:
        "People leadership is about inspiring, developing, and empowering individuals to achieve their best while contributing to organizational success. This program helps leaders build strong relationships, foster engagement, create inclusive team cultures, and effectively manage diverse teams to drive collaboration, performance, and long-term growth.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "Intermediate" as SkillLevel,
      certificate: true,
      pillarSlug: "leadership-development",
      pillarTitle: "Leadership Development",
      overview:
        "People leadership is about inspiring, developing, and empowering individuals to achieve their best while contributing to organizational success.",
      benefits: [
        "Improved employee engagement and team motivation",
        "Stronger coaching and mentoring capabilities",
        "Enhanced trust and relationship-building skills",
        "More inclusive and collaborative team culture",
        "Better conflict management and problem-solving abilities",
        "Increased team performance and leadership effectiveness",
      ],
      modules: [
        {
          number: 1,
          title: "Employee Engagement",
          description:
            "Understanding how to create a motivating work environment that enhances commitment, productivity, and employee satisfaction.",
        },
        {
          number: 2,
          title: "Coaching & Mentoring",
          description:
            "Developing skills to guide, support, and develop team members through effective coaching and mentoring practices.",
        },
        {
          number: 3,
          title: "Building Trust",
          description:
            "Learning how to establish credibility, foster transparency, and strengthen trust-based relationships within teams.",
        },
        {
          number: 4,
          title: "Team Culture",
          description:
            "Creating a positive team environment that promotes collaboration, accountability, respect, and shared success.",
        },
        {
          number: 5,
          title: "Managing Diversity",
          description:
            "Building awareness and skills to effectively lead diverse teams while encouraging inclusion, respect, and equal opportunities.",
        },
        {
          number: 6,
          title: "Conflict Resolution",
          description:
            "Learning practical approaches to address workplace disagreements, manage conflicts constructively, and maintain positive relationships.",
        },
      ],
      idealFor: ["Team Leaders & Managers", "Senior Leaders", "HR & People Professionals"],
      corporateCustomization:
        "Available based on team size, organizational objectives, learning outcomes, and preferred activity format.",
      price: 4999,
      imageUrl: courseImageMap["people-leadership"],
    },
    {
      id: "c36",
      slug: "change-leadership",
      title: "Change Leadership",
      description:
        "In today's rapidly evolving business environment, leaders must be equipped to guide teams and organizations through change effectively.",
      longDescription:
        "In today's rapidly evolving business environment, leaders must be equipped to guide teams and organizations through change effectively. This program helps participants develop the skills needed to lead transformation initiatives, manage uncertainty, build resilience, align stakeholders, and foster agility to ensure successful and sustainable change.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "Intermediate" as SkillLevel,
      certificate: true,
      pillarSlug: "leadership-development",
      pillarTitle: "Leadership Development",
      overview:
        "In today's rapidly evolving business environment, leaders must be equipped to guide teams and organizations through change effectively. This program helps participants develop the skills needed to lead transformation initiatives, manage uncertainty, build resilience, align stakeholders, and foster agility to ensure successful and sustainable change.",
      benefits: [
        "Improved ability to lead organizational change",
        "Enhanced confidence in managing uncertainty and transformation",
        "Stronger stakeholder engagement and alignment",
        "Increased resilience and adaptability",
        "Better change management and implementation skills",
        "Greater organizational agility and readiness for future challenges",
      ],
      modules: [
        {
          number: 1,
          title: "Managing Transformation",
          description:
            "Understand how to plan, implement, and sustain transformation initiatives while maintaining performance and engagement.",
        },
        {
          number: 2,
          title: "Leading Through Uncertainty",
          description:
            "Develop the confidence and leadership skills needed to navigate ambiguity, make informed decisions, and support teams during periods of change.",
        },
        {
          number: 3,
          title: "Building Resilience",
          description:
            "Strengthen the ability to adapt to challenges, recover from setbacks, and maintain a positive, productive mindset during transitions.",
        },
        {
          number: 4,
          title: "Stakeholder Alignment",
          description:
            "Learn strategies to engage stakeholders, build support, and ensure alignment around change initiatives and organizational objectives.",
        },
        {
          number: 5,
          title: "Organizational Agility",
          description:
            "Explore approaches to create flexible, responsive teams and processes that can adapt quickly to changing business needs.",
        },
        {
          number: 6,
          title: "Change Management",
          description:
            "Understand proven change management principles and practices that help leaders drive successful adoption and minimize resistance.",
        },
      ],
      idealFor: ["Team Leaders & Managers", "Senior Leaders", "HR & People Professionals"],
      corporateCustomization:
        "Available based on team size, organizational objectives, learning outcomes, and preferred activity format.",
      price: 4999,
      imageUrl: courseImageMap["change-leadership"],
    },

    // Outdoor & Experiential Learning Courses
    {
      id: "c37",
      slug: "adventure-based-learning",
      title: "Adventure-Based Learning",
      description:
        "Adventure-Based Learning combines experiential activities, outdoor challenges, and team-based experiences to develop leadership, collaboration, confidence, and resilience.",
      longDescription:
        "Adventure-Based Learning combines experiential activities, outdoor challenges, and team-based experiences to develop leadership, collaboration, confidence, and resilience. Through engaging and hands-on learning experiences, participants step outside their comfort zones, strengthen problem-solving abilities, and build skills that can be applied effectively in the workplace.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "All Levels" as SkillLevel,
      certificate: true,
      pillarSlug: "outdoor-experiential",
      pillarTitle: "Outdoor & Experiential Learning",
      overview:
        "Adventure-Based Learning combines experiential activities, outdoor challenges, and team-based experiences to develop leadership, collaboration, confidence, and resilience.",
      benefits: [
        "Enhanced leadership and decision-making skills",
        "Improved teamwork and collaboration",
        "Increased confidence and self-belief",
        "Stronger resilience and adaptability",
        "Better communication and problem-solving abilities",
        "Greater engagement through experiential learning",
      ],
      modules: [
        {
          number: 1,
          title: "Leadership Challenges",
          description:
            "Engaging in practical leadership exercises that encourage decision-making, accountability, and effective team guidance in dynamic situations.",
        },
        {
          number: 2,
          title: "Outdoor Simulations",
          description:
            "Participating in realistic scenarios and simulations that develop problem-solving, communication, and leadership capabilities.",
        },
        {
          number: 3,
          title: "Adventure Activities",
          description:
            "Experiencing structured adventure-based activities designed to promote teamwork, adaptability, and personal growth.",
        },
        {
          number: 4,
          title: "Team Expeditions",
          description:
            "Working collaboratively through team challenges that strengthen trust, coordination, and collective achievement.",
        },
        {
          number: 5,
          title: "Confidence Building",
          description:
            "Developing self-confidence through experiential learning activities that encourage participants to overcome challenges and take initiative.",
        },
        {
          number: 6,
          title: "Resilience Development",
          description:
            "Building mental toughness, adaptability, and perseverance through activities that require participants to navigate uncertainty and setbacks.",
        },
      ],
      idealFor: [
        "Individual Contributors",
        "Team Leaders & Managers",
        "Cross-Functional Teams",
      ],
      corporateCustomization:
        "Available based on team size, organizational objectives, learning outcomes, and preferred activity format.",
      price: 4999,
      imageUrl: courseImageMap["adventure-based-learning"],
    },
    {
      id: "c38",
      slug: "team-challenges",
      title: "Team Challenges",
      description:
        "Team Challenges are designed to strengthen collaboration, communication, and problem-solving through engaging and interactive activities.",
      longDescription:
        "Team Challenges are designed to strengthen collaboration, communication, and problem-solving through engaging and interactive activities. Participants work together to overcome obstacles, develop creative solutions, and achieve shared goals, helping build stronger team dynamics and improve workplace performance.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "All Levels" as SkillLevel,
      certificate: true,
      pillarSlug: "outdoor-experiential",
      pillarTitle: "Outdoor & Experiential Learning",
      overview:
        "Team Challenges are designed to strengthen collaboration, communication, and problem-solving through engaging and interactive activities.",
      benefits: [
        "Improved teamwork and collaboration",
        "Enhanced problem-solving and decision-making skills",
        "Stronger communication and coordination",
        "Increased creativity and innovation",
        "Better strategic thinking and resource management",
        "Higher team engagement and performance",
      ],
      modules: [
        {
          number: 1,
          title: "Problem Solving Activities",
          description:
            "Engaging in structured challenges that encourage analytical thinking, decision-making, and collaborative problem-solving.",
        },
        {
          number: 2,
          title: "Team Competitions",
          description:
            "Participating in healthy competitive activities that promote teamwork, motivation, and collective achievement.",
        },
        {
          number: 3,
          title: "Collaboration Exercises",
          description:
            "Developing effective teamwork skills through activities that require communication, coordination, and shared responsibility.",
        },
        {
          number: 4,
          title: "Strategy Challenges",
          description:
            "Working through strategic tasks that encourage planning, critical thinking, and goal-oriented decision-making.",
        },
        {
          number: 5,
          title: "Resource Management Games",
          description:
            "Learning how to effectively allocate resources, prioritize tasks, and make decisions under constraints to achieve desired outcomes.",
        },
        {
          number: 6,
          title: "Innovation Tasks",
          description:
            "Encouraging creativity and innovative thinking through activities that challenge teams to develop new ideas and solutions.",
        },
      ],
      idealFor: [
        "Individual Contributors",
        "Team Leaders & Managers",
        "Cross-Functional Teams",
      ],
      corporateCustomization:
        "Available based on team size, organizational objectives, learning outcomes, and preferred activity format.",
      price: 4999,
      imageUrl: courseImageMap["team-challenges"],
    },
    {
      id: "c39",
      slug: "experiential-workshops",
      title: "Experiential Learning Labs",
      description:
        "Experiential Learning Labs provide participants with hands-on learning experiences that bridge the gap between theory and practice.",
      longDescription:
        "Experiential Learning Labs provide participants with hands-on learning experiences that bridge the gap between theory and practice. Through simulations, activities, projects, and reflective exercises, participants gain practical insights, develop critical skills, and apply learning directly to real-world workplace situations.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "All Levels" as SkillLevel,
      certificate: true,
      pillarSlug: "outdoor-experiential",
      pillarTitle: "Outdoor & Experiential Learning",
      overview:
        "Experiential Learning Labs provide participants with hands-on learning experiences that bridge the gap between theory and practice.",
      benefits: [
        "Enhanced practical learning and skill application",
        "Improved decision-making and problem-solving abilities",
        "Increased self-awareness and personal effectiveness",
        "Stronger collaboration and teamwork skills",
        "Better retention and transfer of learning",
        "Greater confidence in applying workplace skills",
      ],
      modules: [
        {
          number: 1,
          title: "Business Simulations",
          description:
            "Participating in realistic business scenarios that enhance decision-making, strategic thinking, and problem-solving skills.",
        },
        {
          number: 2,
          title: "Learning by Doing",
          description:
            "Engaging in practical activities and experiences that reinforce concepts through direct application and active participation.",
        },
        {
          number: 3,
          title: "Reflection Exercises",
          description:
            "Encouraging participants to evaluate experiences, identify key learnings, and develop actionable insights for continuous improvement.",
        },
        {
          number: 4,
          title: "Action Learning Projects",
          description:
            "Working on real or simulated business challenges that require collaboration, critical thinking, and practical problem-solving.",
        },
        {
          number: 5,
          title: "Behavioral Assessments",
          description:
            "Using assessment tools and feedback mechanisms to increase self-awareness and support personal and professional development.",
        },
        {
          number: 6,
          title: "Real-World Applications",
          description:
            "Connecting learning outcomes to workplace challenges and opportunities to ensure practical relevance and immediate impact.",
        },
      ],
      idealFor: [
        "Individual Contributors",
        "Team Leaders & Managers",
        "Cross-Functional Teams",
      ],
      corporateCustomization:
        "Available based on team size, organizational objectives, learning outcomes, and preferred activity format.",
      price: 4999,
      imageUrl: courseImageMap["experiential-workshops"],
    },
    {
      id: "c40",
      slug: "outdoor-leadership-labs",
      title: "Leadership Retreats",
      description:
        "Leadership Retreats provide leaders and teams with a dedicated environment to reflect, strategize, collaborate, and align on organizational priorities.",
      longDescription:
        "Leadership Retreats provide leaders and teams with a dedicated environment to reflect, strategize, collaborate, and align on organizational priorities. Through facilitated discussions, workshops, and experiential activities, participants gain clarity on goals, strengthen leadership capabilities, and build stronger alignment for future success.",
      duration: "Half Day / Full Day / Multi-Day / Customizable",
      deliveryMode: "Offline | Hybrid" as DeliveryMode,
      skillLevel: "Intermediate" as SkillLevel,
      certificate: true,
      pillarSlug: "outdoor-experiential",
      pillarTitle: "Outdoor & Experiential Learning",
      overview:
        "Leadership Retreats provide leaders and teams with a dedicated environment to reflect, strategize, collaborate, and align on organizational priorities.",
      benefits: [
        "Improved strategic thinking and planning",
        "Stronger leadership team alignment",
        "Enhanced collaboration and communication",
        "Greater clarity on organizational vision and goals",
        "Increased leadership effectiveness and engagement",
        "Stronger organizational culture and team cohesion",
      ],
      modules: [
        {
          number: 1,
          title: "Executive Retreats",
          description:
            "Creating opportunities for senior leaders to reflect on business priorities, leadership effectiveness, and long-term organizational goals.",
        },
        {
          number: 2,
          title: "Leadership Offsites",
          description:
            "Facilitating focused leadership sessions away from the workplace to encourage strategic thinking, collaboration, and innovation.",
        },
        {
          number: 3,
          title: "Strategic Planning Retreats",
          description:
            "Supporting leaders in developing business strategies, setting priorities, and creating actionable plans for organizational growth.",
        },
        {
          number: 4,
          title: "Vision Workshops",
          description:
            "Helping leaders define, refine, and communicate a compelling vision that aligns teams and drives organizational success.",
        },
        {
          number: 5,
          title: "Team Alignment Sessions",
          description:
            "Strengthening alignment among leadership teams by improving communication, collaboration, and shared understanding of objectives.",
        },
        {
          number: 6,
          title: "Culture Retreats",
          description:
            "Exploring organizational culture, values, and behaviors while identifying opportunities to strengthen engagement and workplace effectiveness.",
        },
      ],
      idealFor: [
        "Team Leaders & Managers",
        "Senior Leaders",
        "HR & People Professionals",
      ],
      corporateCustomization:
        "Available based on team size, organizational objectives, retreat goals, and preferred activity format.",
      price: 4999,
      imageUrl: courseImageMap["outdoor-leadership-labs"],
    },
    {
      id: "c41",
      slug: "problem-solving-expeditions",
      title: "Innovation & Creativity Workshops",
      description:
        "Innovation and creativity are essential for organizations looking to stay competitive and adapt to changing business environments.",
      longDescription:
        "Innovation and creativity are essential for organizations looking to stay competitive and adapt to changing business environments. This program helps participants develop creative thinking skills, generate innovative ideas, solve complex problems, and foster a culture of innovation through collaborative and practical learning experiences.",
      duration: "Half Day / Full Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "All Levels" as SkillLevel,
      certificate: true,
      pillarSlug: "outdoor-experiential",
      pillarTitle: "Outdoor & Experiential Learning",
      overview:
        "Innovation and creativity are essential for organizations looking to stay competitive and adapt to changing business environments.",
      benefits: [
        "Enhanced creativity and innovative thinking",
        "Improved problem-solving and decision-making abilities",
        "Greater confidence in generating and evaluating ideas",
        "Stronger collaboration and cross-functional innovation",
        "Increased adaptability to future challenges and opportunities",
        "Development of an innovation-driven mindset",
      ],
      modules: [
        {
          number: 1,
          title: "Design Thinking",
          description:
            "Learning a human-centered approach to problem-solving that encourages empathy, creativity, experimentation, and innovation.",
        },
        {
          number: 2,
          title: "Creative Problem Solving",
          description:
            "Developing techniques to analyze challenges, generate fresh ideas, and identify effective solutions to business problems.",
        },
        {
          number: 3,
          title: "Innovation Challenges",
          description:
            "Participating in structured activities that encourage innovative thinking, experimentation, and solution development.",
        },
        {
          number: 4,
          title: "Future Thinking",
          description:
            "Exploring emerging trends, opportunities, and possibilities to prepare for future business and workplace challenges.",
        },
        {
          number: 5,
          title: "Ideation Labs",
          description:
            "Engaging in collaborative idea-generation sessions that encourage creativity, innovation, and out-of-the-box thinking.",
        },
        {
          number: 6,
          title: "Collaborative Innovation",
          description:
            "Learning how diverse perspectives, teamwork, and collective intelligence contribute to successful innovation outcomes.",
        },
      ],
      idealFor: [
        "Individual Contributors",
        "Team Leaders & Managers",
        "Cross-Functional Teams",
      ],
      corporateCustomization:
        "Available based on team size, organizational objectives, learning outcomes, and preferred activity format.",
      price: 4999,
      imageUrl: courseImageMap["problem-solving-expeditions"],
    },
    {
      id: "c42",
      slug: "collaborative-learning-activities",
      title: "Organizational Development Interventions",
      description:
        "Organizational Development Interventions are designed to enhance organizational effectiveness by aligning people, processes, culture, and strategy.",
      longDescription:
        "Organizational Development Interventions are designed to enhance organizational effectiveness by aligning people, processes, culture, and strategy. This program helps organizations strengthen collaboration, improve performance, manage change successfully, and build a culture that supports sustainable growth.",
      duration: "Half Day / Full Day / Multi-Day / Customizable",
      deliveryMode: "Online | Offline | Hybrid" as DeliveryMode,
      skillLevel: "All Levels" as SkillLevel,
      certificate: true,
      pillarSlug: "outdoor-experiential",
      pillarTitle: "Outdoor & Experiential Learning",
      overview:
        "Organizational Development Interventions are designed to enhance organizational effectiveness by aligning people, processes, culture, and strategy.",
      benefits: [
        "Improved organizational effectiveness and performance",
        "Stronger alignment between culture, strategy, and goals",
        "Enhanced team collaboration and engagement",
        "Increased readiness and adaptability to change",
        "Greater alignment with organizational vision and values",
        "Development of a high-performance workplace culture",
      ],
      modules: [
        {
          number: 1,
          title: "Culture Transformation",
          description:
            "Supporting organizations in shaping and strengthening workplace culture to align with business goals, values, and desired behaviors.",
        },
        {
          number: 2,
          title: "Team Alignment",
          description:
            "Improving collaboration and ensuring teams are aligned with organizational objectives, priorities, and performance expectations.",
        },
        {
          number: 3,
          title: "Organizational Effectiveness",
          description:
            "Exploring strategies to enhance productivity, communication, decision-making, and overall organizational performance.",
        },
        {
          number: 4,
          title: "Change Readiness",
          description:
            "Preparing employees and leaders to embrace change, adapt to new ways of working, and contribute positively during transitions.",
        },
        {
          number: 5,
          title: "Vision & Values Alignment",
          description:
            "Helping teams understand and connect with the organization's vision, mission, and core values to create shared purpose and direction.",
        },
        {
          number: 6,
          title: "High-Performance Culture Building",
          description:
            "Developing practices and behaviors that encourage accountability, excellence, collaboration, and continuous improvement across the organization.",
        },
      ],
      idealFor: [
        "Team Leaders & Managers",
        "Senior Leaders",
        "HR & People Professionals",
      ],
      corporateCustomization:
        "Available based on team size, organizational objectives, intervention scope, and desired outcomes.",
      price: 4999,
      imageUrl: courseImageMap["collaborative-learning-activities"],
    },
  ] as Course[],
};

// Helper function to get pillar by slug
export function getPillarBySlug(slug: string): Pillar | undefined {
  return trainingData.pillars.find((p) => p.slug === slug);
}

// Helper function to get course by slug
export function getCourseBySlug(slug: string): Course | undefined {
  return trainingData.courses.find((c) => c.slug === slug);
}

const coursePriceMap: Record<string, number> = {
  "team-building-bonding": 4999,
  "employee-motivation-ownership": 7499,
  "culture-building": 12999,
  "recognition-appreciation": 7499,
  "employee-experience": 12999,
  "collaboration-trust-building": 7499,
};

export function getCoursePrice(slug: string): number {
  const course = getCourseBySlug(slug);
  return course?.price ?? coursePriceMap[slug] ?? 4999;
}

// Helper function to get all courses for a pillar
export function getCoursesByPillarSlug(pillarSlug: string): Course[] {
  const pillar = getPillarBySlug(pillarSlug);
  if (!pillar) return [];

  const pillarCourses = pillar.courses
    .map((slug) => getCourseBySlug(slug))
    .filter((course): course is Course => Boolean(course));

  return pillarCourses;
}

// Helper function to get a stable course image URL by slug
export function getCourseImageUrl(slug: string): string | undefined {
  return getCourseBySlug(slug)?.imageUrl;
}

// Helper function to get all pillars
export function getAllPillars(): Pillar[] {
  return trainingData.pillars;
}

// Helper function to get all courses
export function getAllCourses(): Course[] {
  return trainingData.courses;
}

export default trainingData;