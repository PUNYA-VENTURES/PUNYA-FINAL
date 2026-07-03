import { Link } from "@tanstack/react-router";

interface NavbarProps {
  showNavLinks?: boolean;
  showTrainingLinks?: boolean;
}

interface NavLink {
  label: string;
  shortName?: string;
  to?: string;
  children?: Array<{ label: string; to: string }>;
}

const trainingLinks: NavLink[] = [
  {
    label: "Engagement",
    shortName: "Engagement",
    children: [
      { label: "Team Building & Team Bonding", to: "/course/team-building-bonding" },
      { label: "Employee Recognition Programs", to: "/course/recognition-appreciation" },
      { label: "Workplace Culture Building", to: "/course/culture-building" },
      { label: "Employee Motivation Workshops", to: "/course/employee-motivation-ownership" },
      { label: "Collaboration & Trust Building", to: "/course/collaboration-trust-building" },
    ],
  },
  {
    label: "Wellbeing",
    shortName: "Wellbeing",
    children: [
      { label: "Stress Management & Resilience", to: "/course/stress-management-resilience" },
      { label: "Work-Life Integration", to: "/course/work-life-integration" },
      { label: "Mindfulness & Mental Wellness", to: "/course/mindfulness-mental-wellness" },
      { label: "Meditation Programs", to: "/course/meditation-programs" },
      { label: "Workplace Wellness Initiatives", to: "/course/workplace-wellness-initiatives" },
    ],
  },
  {
    label: "Communication",
    shortName: "Communication",
    children: [
      { label: "Communication Excellence", to: "/course/communication-excellence" },
      { label: "Interpersonal Effectiveness", to: "/course/interpersonal-skills" },
      { label: "Active Listening Skills", to: "/course/conflict-resolution" },
      { label: "Business Communication", to: "/course/presentation-public-speaking" },
      { label: "Workplace Collaboration", to: "/course/customer-communication" },
    ],
  },
  {
    label: "Soft Skills",
    shortName: "Soft Skills",
    children: [
      { label: "Professional Excellence", to: "/course/professional-effectiveness" },
      { label: "Time Management", to: "/course/adaptability-agility" },
      { label: "Critical Thinking", to: "/course/problem-solving-decision-making" },
      { label: "Problem Solving", to: "/course/workplace-excellence" },
      { label: "Personal Productivity", to: "/course/emotional-intelligence" },
    ],
  },
  {
    label: "Coaching",
    shortName: "Coaching",
    children: [
      { label: "Coaching Skills for Managers", to: "/course/performance-coaching" },
      { label: "Mentoring Excellence", to: "/course/mentoring-programs" },
      { label: "Feedback Conversations", to: "/course/leadership-coaching" },
      { label: "Performance Coaching", to: "/course/career-coaching" },
      { label: "Employee Development", to: "/course/team-coaching" },
    ],
  },
  {
    label: "Leadership",
    shortName: "Leadership",
    children: [
      { label: "Emerging Leaders Program", to: "/course/emerging-leaders-program" },
      { label: "Leadership Excellence", to: "/course/strategic-leadership" },
      { label: "Strategic Leadership", to: "/course/people-leadership" },
      { label: "Executive Presence", to: "/course/leadership-communication" },
      { label: "Leading High-Performance Teams", to: "/course/executive-coaching" },
    ],
  },
  {
    label: "Outdoor",
    shortName: "Outdoor",
    children: [
      { label: "Outdoor Team Building", to: "/course/adventure-based-learning" },
      { label: "Adventure Learning Programs", to: "/course/team-challenges" },
      { label: "Leadership Retreats", to: "/course/outdoor-leadership-labs" },
      { label: "Team Offsites", to: "/course/problem-solving-expeditions" },
      { label: "Experiential Learning Workshops", to: "/course/experiential-workshops" },
    ],
  },
  {
    label: "Challenges",
    shortName: "Challenges",
    to: "/organizational-challenges",
    children: [],
  },
  {
    label: "SIGNATURE PROGRAM",
    shortName: "Signature",
    children: [
      { label: "Thrive @ Work", to: "/course/thrive-at-work" },
      { label: "Flourishing Teams", to: "/course/flourishing-teams" },
      { label: "Resilient Workforce Program", to: "/course/resilient-workforce-program" },
      { label: "Mental Fitness for Peak Performance", to: "/course/mental-fitness-for-peak-performance" },
      { label: "Mindfulness @ Work", to: "/course/mindfulness-at-work" },
      { label: "Workplace Yoga, Meditation & Breathwork", to: "/course/workplace-yoga-meditation-breathwork" },
      { label: "Corporate Mental Health & Emotional Wellbeing", to: "/course/corporate-mental-health-emotional-wellbeing" },
      { label: "Manager as Wellbeing Champion", to: "/course/manager-as-wellbeing-champion" },
      { label: "Mindful Leadership", to: "/course/mindful-leadership" },
      { label: "Psychological Safety & Trust", to: "/course/psychological-safety-trust" },
    ],
  },
];

export const secondaryLinks: NavLink[] = [
  {
    label: "Employee Gifts",
    children: [
      { label: "Employee Welcome Kit", to: "/employee-welcome-kit" },
      { label: "Rewards and Recognition", to: "/rewards-recognition" },
      { label: "Learning & Workshops", to: "/learning-workshops" },
    ],
  },
  {
    label: "Calendar Special Days",
    children: [
      { label: "Diwali", to: "/gifting" },
      { label: "Christmas", to: "/gifting" },
      { label: "Eid", to: "/gifting" },
      { label: "New Year", to: "/gifting" },
      { label: "Women's Day", to: "/gifting" },
      { label: "Men's Day", to: "/gifting" },
      { label: "Birthday", to: "/gifting" },
    ],
  },
  {
    label: "Business & Tech Gifts",
    children: [
      { label: "VIP and Executive Gifting", to: "/vip-executive-gifting" },
      { label: "Milestone Gifts", to: "/milestone-gifts" },
      { label: "Seminar Gifts", to: "/event-seminar-gifts" },
      {
        label: "Tech Gifts",
        children: [
          { label: "Everyday Tech and Utility Gadgets", to: "/tech-gifts" },
          { label: "Personal Entertainment and Lifestyle Tech", to: "/tech-gifts" },
          { label: "Smart Innovative and Premium Tech", to: "/tech-gifts" },
        ],
      },
    ],
  },
  {
    label: "Office & Work Essentials",
    children: [
      { label: "Desk Essentials", to: "/desk-essentials" },
      { label: "Meeting and Conference Essentials", to: "/meetings-conference-essentials" },
      { label: "Office Carry Essentials", to: "/office-carry-essentials" },
    ],
  },
  {
    label: "Lifestyle & Wellness",
    children: [
      {
        label: "Home & Living",
        children: [
          { label: "Electricals and Appliances", to: "/home-living" },
          { label: "Kitchen and Dining", to: "/home-living" },
          { label: "Home Decor and Ambience", to: "/home-living" },
        ],
      },
      { label: "Travel", to: "/travel" },
      { label: "Apparels", to: "/apparels" },
      { label: "Eco Friendly Items", to: "/eco-friendly" },
      { label: "Food and Gourmet", to: "/food-gourmet" },
      { label: "De Stress Gift Items", to: "/de-stress-kits" },
      { label: "Physical Fitness", to: "/physical-fitness-kit" },
    ],
  },
  {
    label: "Personalization Items",
    to: "/build-your-kit",
    children: [],
  },
  {
    label: "Others",
    children: [
      { label: "International Gifts", to: "/gifting" },
      { label: "Cultural Heritage Gifting", to: "/gifting" },
      {
        label: "Digital Rewards",
        children: [
          { label: "Celebration Gift Cards", to: "/gifting" },
          { label: "Retail Fashion and Lifestyle", to: "/gifting" },
          { label: "Experiences", to: "/gifting" },
          { label: "Dining and Leisure", to: "/gifting" },
        ],
      },
    ],
  },
];

export function Navbar({ showNavLinks, showTrainingLinks }: NavbarProps) {
  const isTrainingPage = showTrainingLinks ?? false;
  const isGiftingPage = showNavLinks ?? false;

  if (!isTrainingPage && !isGiftingPage) return null;

  return (
    <div className="flex items-center gap-7 text-[13px] mr-auto ml-8">
      {isTrainingPage && (
        <nav className="flex items-center gap-7 text-[13px]">
          {trainingLinks.map((item) => {
            const hasChildren = item.children && item.children.length > 0;

            return (
              <div key={item.label} className="relative group">
                {hasChildren ? (
                  <button className="text-[#4B5563] hover:text-[#061B49] transition-colors tracking-wide py-1">
                    {item.label}
                  </button>
                ) : (
                  <Link
                    to={item.to ?? "/training"}
                    className="text-[#4B5563] hover:text-[#061B49] transition-colors tracking-wide py-1"
                  >
                    {item.label}
                  </Link>
                )}

                {hasChildren && (
                  <div className="absolute left-0 top-full mt-2 min-w-[280px] bg-white border border-[#E5E7EB] rounded-xl shadow-xl hidden group-hover:block z-[9999]">
                    <div className="py-2">
                      {item.children!.map((child) => (
                        <Link
                          key={child.to}
                          to={child.to}
                          className="block px-4 py-2 text-sm text-[#4B5563] hover:bg-[#F7F3EE] hover:text-[#061B49] cursor-pointer"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      )}
    </div>
  );
