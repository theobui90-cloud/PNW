import {
  Stethoscope,
  Briefcase,
  FlaskConical,
  Plane,
  Palette,
  HeartHandshake,
  Sprout,
  Hammer,
  type LucideIcon,
} from "lucide-react";

export interface Scholarship {
  name: string;
  amount: string;
  desc: string;
  deadline: string;
  link: string;
  tag?: string;
}

export interface ScholarshipCategory {
  slug: string;
  name: string;
  short: string;
  blurb: string;
  icon: LucideIcon;
  scholarships: Scholarship[];
}

export const SCHOLARSHIP_CATEGORIES: ScholarshipCategory[] = [
  {
    slug: "healthcare",
    name: "Healthcare & Medicine",
    short: "Future doctors, nurses, and caregivers",
    blurb:
      "Awards for students pursuing nursing, pre-med, public health, and allied health careers — with a strong focus on diversifying the medical workforce.",
    icon: Stethoscope,
    scholarships: [
      {
        name: "WA State Opportunity Scholarship — Healthcare",
        amount: "Up to $22,500",
        desc: "For Washington residents pursuing healthcare or STEM degrees at eligible WA colleges. Strong preference for first-generation and low-income students.",
        deadline: "February annually",
        link: "https://waopportunityscholarship.org",
        tag: "WA Resident",
      },
      {
        name: "Tylenol Future Care Scholarship",
        amount: "$5,000 – $10,000",
        desc: "For students pursuing a career in healthcare — nursing, medicine, pharmacy, or public health. Open to undergraduates and graduate students.",
        deadline: "June annually",
        link: "https://tylenol.com/news/subptyfcs",
        tag: "Open",
      },
      {
        name: "AfterCollege / AACN Nursing Scholarship",
        amount: "$2,500 quarterly",
        desc: "Awarded four times a year to nursing students. AACN member schools include UW, WSU, Seattle U, and PLU.",
        deadline: "Quarterly (Mar, Jun, Sep, Dec)",
        link: "https://www.aftercollege.com/scholarships/aacn",
        tag: "Nursing",
      },
      {
        name: "National Health Service Corps Scholarship",
        amount: "Full Tuition + Stipend",
        desc: "Full ride for primary care, dental, and behavioral health students who commit to serving in underserved communities after graduation.",
        deadline: "April annually",
        link: "https://nhsc.hrsa.gov/scholarships",
        tag: "Service Required",
      },
      {
        name: "FNSNA Undergraduate Scholarship",
        amount: "$1,000 – $7,500",
        desc: "Foundation of the National Student Nurses' Association awards over $250,000 each year to nursing students nationwide.",
        deadline: "January annually",
        link: "https://nsna.org",
        tag: "Nursing",
      },
    ],
  },
  {
    slug: "business",
    name: "Business & Finance",
    short: "Aspiring entrepreneurs, accountants, and analysts",
    blurb:
      "Funding for the next generation of business leaders — accounting, finance, marketing, entrepreneurship, and management programs across the PNW.",
    icon: Briefcase,
    scholarships: [
      {
        name: "AICPA Scholarship for Minority Accounting Students",
        amount: "Up to $5,000",
        desc: "For minority students pursuing accounting degrees. Renewable for up to four years. Open to undergraduates and graduate students.",
        deadline: "March annually",
        link: "https://thiswaytocpa.com/aicpa-scholarship",
        tag: "Minority",
      },
      {
        name: "National Black MBA Association Scholarship",
        amount: "$2,500 – $15,000",
        desc: "Multiple scholarships for Black undergraduate and graduate business students. NBMBAA Seattle chapter is highly active.",
        deadline: "Varies by program",
        link: "https://nbmbaa.org/scholarships",
        tag: "Black Students",
      },
      {
        name: "Ron Brown Scholar Program",
        amount: "$40,000 ($10K/year)",
        desc: "For African American high school seniors with strong leadership, academic record, and financial need. Often pursued by future business leaders.",
        deadline: "January annually",
        link: "https://ronbrown.org",
        tag: "First Gen Friendly",
      },
      {
        name: "Foster School of Business — Diversity Scholarship",
        amount: "Varies",
        desc: "UW Foster School awards scholarships to underrepresented students entering its undergraduate business program. Application via Foster admission.",
        deadline: "January (with UW app)",
        link: "https://foster.uw.edu",
        tag: "UW Foster",
      },
      {
        name: "FBLA Future Business Leader Scholarships",
        amount: "$500 – $5,000",
        desc: "For active members of Future Business Leaders of America chapters. Many WA high schools have FBLA chapters — ask your career counselor.",
        deadline: "Varies",
        link: "https://fbla.org/scholarships",
        tag: "High School",
      },
    ],
  },
  {
    slug: "stem",
    name: "STEM & Engineering",
    short: "Coders, scientists, engineers, and mathematicians",
    blurb:
      "The PNW is a tech and engineering powerhouse — Microsoft, Amazon, Boeing, T-Mobile, and dozens more. These scholarships help underrepresented students get into the pipeline.",
    icon: FlaskConical,
    scholarships: [
      {
        name: "WA State Opportunity Scholarship — STEM",
        amount: "Up to $22,500",
        desc: "For Washington residents pursuing STEM majors at eligible WA colleges. Among the largest awards available to in-state students.",
        deadline: "February annually",
        link: "https://waopportunityscholarship.org",
        tag: "WA Resident",
      },
      {
        name: "Society of Women Engineers Scholarship",
        amount: "$1,000 – $20,000",
        desc: "SWE awards over $1M annually to women pursuing ABET-accredited engineering programs. The SWE Puget Sound section is very active.",
        deadline: "February (freshmen) / May (others)",
        link: "https://swe.org/scholarships",
        tag: "Women",
      },
      {
        name: "Microsoft Tuition Scholarship",
        amount: "Up to Full Tuition",
        desc: "For underrepresented students pursuing computer science, computer engineering, or related STEM degrees. Includes mentorship from Microsoft engineers.",
        deadline: "January annually",
        link: "https://careers.microsoft.com/students",
        tag: "URM",
      },
      {
        name: "Hispanic Scholarship Fund — STEM",
        amount: "$500 – $5,000",
        desc: "HSF supports Hispanic/Latino students pursuing STEM degrees. Renewable for the duration of your degree program.",
        deadline: "February annually",
        link: "https://hsf.net",
        tag: "Latino",
      },
      {
        name: "Generation Google Scholarship",
        amount: "$10,000",
        desc: "For students pursuing computer science degrees who are committed to advancing diversity and inclusion in tech.",
        deadline: "December annually",
        link: "https://buildyourfuture.withgoogle.com/scholarships",
        tag: "CS",
      },
      {
        name: "Built In Code With Confidence Scholarship",
        amount: "$5,000",
        desc: "For students from underrepresented groups pursuing computer science or software engineering at any U.S. college.",
        deadline: "Multiple deadlines",
        link: "https://builtin.com/scholarships",
        tag: "URM",
      },
    ],
  },
  {
    slug: "aviation",
    name: "Aviation & Aerospace",
    short: "Future pilots, mechanics, and aerospace engineers",
    blurb:
      "Boeing, Alaska Airlines, and a strong general aviation community make the PNW one of the best places to launch an aviation career. These scholarships open the door.",
    icon: Plane,
    scholarships: [
      {
        name: "Alaska Airlines Foundation Aviation Scholarship",
        amount: "$5,000 – $10,000",
        desc: "For students pursuing aviation careers — pilots, mechanics, dispatchers, and aviation management. Strong preference for residents of WA, OR, AK.",
        deadline: "May annually",
        link: "https://news.alaskaair.com/community/scholarship",
        tag: "PNW Priority",
      },
      {
        name: "Women in Aviation International Scholarships",
        amount: "$500 – $25,000",
        desc: "WAI awards over $1M each year across more than 100 scholarships — pilot training, maintenance, dispatch, and aerospace engineering.",
        deadline: "Varies (most close fall/winter)",
        link: "https://wai.org/education/scholarships",
        tag: "Women",
      },
      {
        name: "Organization of Black Aerospace Professionals Scholarship",
        amount: "Up to $15,000",
        desc: "OBAP supports Black students pursuing pilot training, aerospace engineering, and aviation management careers.",
        deadline: "March annually",
        link: "https://obap.org/scholarships",
        tag: "Black Students",
      },
      {
        name: "AOPA Flight Training Scholarships",
        amount: "$2,500 – $10,000",
        desc: "Aircraft Owners and Pilots Association awards scholarships to high school and college students pursuing primary or advanced flight ratings.",
        deadline: "January annually",
        link: "https://aopa.org/training-and-safety/students/flight-training-scholarships",
        tag: "Pilot Training",
      },
      {
        name: "Boeing Employees' Community Fund Scholarship",
        amount: "$2,500 – $5,000",
        desc: "For dependents of Boeing employees and underrepresented PNW students pursuing aerospace and engineering degrees.",
        deadline: "Varies",
        link: "https://boeing.com/community",
        tag: "PNW",
      },
    ],
  },
  {
    slug: "arts",
    name: "Arts & Humanities",
    short: "Writers, artists, designers, and musicians",
    blurb:
      "Creative careers deserve real funding. These scholarships support visual artists, writers, performers, designers, and humanities scholars across the Pacific Northwest.",
    icon: Palette,
    scholarships: [
      {
        name: "YoungArts Foundation Awards",
        amount: "Up to $10,000",
        desc: "For 15–18 year olds in visual, literary, and performing arts. Winners gain access to a national network and ongoing support.",
        deadline: "October annually",
        link: "https://youngarts.org",
        tag: "Ages 15–18",
      },
      {
        name: "Scholastic Art & Writing Awards",
        amount: "Up to $10,000",
        desc: "The longest-running recognition program for creative teens in the U.S. Regional WA & OR competitions feed into the national awards.",
        deadline: "December annually",
        link: "https://artandwriting.org",
        tag: "High School",
      },
      {
        name: "Davidson Fellows Scholarship",
        amount: "$10,000 – $50,000",
        desc: "For students under 18 who complete significant work in literature, music, philosophy, or other humanities disciplines.",
        deadline: "February annually",
        link: "https://davidsongifted.org/fellows-scholarship",
        tag: "Under 18",
      },
      {
        name: "Cornish College of the Arts Merit Scholarships",
        amount: "$2,000 – $20,000/year",
        desc: "Seattle's premier arts conservatory offers merit and diversity scholarships across visual arts, design, music, theater, and dance.",
        deadline: "With admission application",
        link: "https://cornish.edu/scholarships",
        tag: "Seattle",
      },
      {
        name: "AIGA Worldstudio Scholarships",
        amount: "$2,000 – $5,000",
        desc: "For minority and economically disadvantaged students in design, photography, illustration, or interactive design.",
        deadline: "April annually",
        link: "https://aiga.org/aiga-worldstudio-scholarships",
        tag: "Design",
      },
    ],
  },
  {
    slug: "trades",
    name: "Trades & Skilled Careers",
    short: "Builders, electricians, welders, and technicians",
    blurb:
      "The PNW needs skilled tradespeople — and these scholarships make trade school, apprenticeships, and certification programs affordable for young people.",
    icon: Hammer,
    scholarships: [
      {
        name: "Mike Rowe WORKS Foundation Work Ethic Scholarship",
        amount: "Up to $15,000",
        desc: "For students pursuing skilled trades — welding, plumbing, HVAC, electrical, automotive, and more. Funds tuition, tools, and equipment.",
        deadline: "May annually",
        link: "https://mikeroweworks.org/scholarship",
        tag: "Trades",
      },
      {
        name: "AGC of Washington Education Foundation",
        amount: "$1,500 – $5,000",
        desc: "Associated General Contractors of WA supports students pursuing construction management, civil engineering, and the building trades.",
        deadline: "March annually",
        link: "https://agcwa.com/foundation",
        tag: "WA Construction",
      },
      {
        name: "ABC Pacific NW Apprenticeship Scholarship",
        amount: "Tuition + Tools",
        desc: "Associated Builders and Contractors PNW chapter funds apprentices in carpentry, electrical, HVAC, plumbing, and sheet metal.",
        deadline: "Rolling",
        link: "https://abcpnwc.org",
        tag: "Apprenticeship",
      },
      {
        name: "WA State Building & Construction Trades Council",
        amount: "$2,000 – $5,000",
        desc: "Supports Washington students pursuing union apprenticeship programs in the building trades.",
        deadline: "April annually",
        link: "https://wabuildingtrades.org",
        tag: "WA Resident",
      },
      {
        name: "SkillsUSA Scholarships",
        amount: "$500 – $25,000",
        desc: "For high school and college students enrolled in trade, technical, or skilled service programs. WA SkillsUSA chapters at most CTE high schools.",
        deadline: "Varies",
        link: "https://skillsusa.org/membership-resources/scholarships",
        tag: "CTE Students",
      },
    ],
  },
  {
    slug: "first-gen",
    name: "First-Generation Students",
    short: "First in your family to go to college",
    blurb:
      "Some of the most generous scholarships in the country are reserved for students who will be the first in their family to attend a four-year college.",
    icon: Sprout,
    scholarships: [
      {
        name: "Gates Scholarship",
        amount: "Full Cost of Attendance",
        desc: "For high-achieving, low-income minority high school seniors. One of the most comprehensive awards available — covers everything not paid by other aid.",
        deadline: "September annually",
        link: "https://thegatesscholarship.org",
        tag: "Minority",
      },
      {
        name: "QuestBridge National College Match",
        amount: "Full 4-Year Scholarship",
        desc: "Matches high-achieving, low-income high school seniors with full four-year scholarships to 50+ partner colleges including Stanford, Yale, and MIT.",
        deadline: "September annually",
        link: "https://questbridge.org",
        tag: "Top Tier",
      },
      {
        name: "Coca-Cola Scholars Program",
        amount: "$20,000",
        desc: "150 high school seniors selected annually based on leadership, service, and academics. Use at any accredited U.S. college.",
        deadline: "October annually",
        link: "https://coca-colascholarsfoundation.org",
        tag: "Leadership",
      },
      {
        name: "Jack Kent Cooke Foundation College Scholarship",
        amount: "Up to $55,000/year",
        desc: "For high-achieving high school seniors with financial need. Includes ongoing advising and graduate school support.",
        deadline: "November annually",
        link: "https://jkcf.org/our-scholarships/college-scholarship-program",
        tag: "High Need",
      },
      {
        name: "College Success Foundation (WA)",
        amount: "$1,500 – $7,500/year",
        desc: "Washington-based foundation supports low-income students through scholarships and mentorship from middle school through college.",
        deadline: "Varies",
        link: "https://collegesuccessfoundation.org",
        tag: "WA Resident",
      },
    ],
  },
  {
    slug: "general",
    name: "General & Need-Based",
    short: "Open to many fields and majors",
    blurb:
      "Broad scholarships not tied to a single major — perfect if you're still exploring or want extra funding to stack with field-specific awards.",
    icon: HeartHandshake,
    scholarships: [
      {
        name: "Seattle Foundation Scholarships",
        amount: "Varies",
        desc: "Multiple funds at the Seattle Foundation support underrepresented students across the greater Seattle area pursuing any field.",
        deadline: "Varies by fund",
        link: "https://seattlefoundation.org",
        tag: "Seattle",
      },
      {
        name: "Costco Scholarship Fund",
        amount: "Up to $32,000",
        desc: "Supports first-generation, underrepresented students attending UW or Seattle University. One of the largest local scholarship programs.",
        deadline: "January annually",
        link: "https://costcoscholarshipfund.org",
        tag: "UW / Seattle U",
      },
      {
        name: "Horatio Alger Scholarship — Washington",
        amount: "$10,000 – $25,000",
        desc: "For Washington students who have overcome significant adversity and demonstrated financial need.",
        deadline: "October annually",
        link: "https://horatioalger.org/scholarships",
        tag: "WA Resident",
      },
      {
        name: "Dell Scholars Program",
        amount: "$20,000",
        desc: "For low-income, first-generation students with grit and determination. Includes a laptop, textbook credits, and ongoing student support.",
        deadline: "December annually",
        link: "https://dellscholars.org",
        tag: "First Gen",
      },
      {
        name: "Hispanic Scholarship Fund",
        amount: "$500 – $5,000",
        desc: "HSF supports Hispanic/Latino students pursuing any major. Renewable, with mentorship and career resources included.",
        deadline: "February annually",
        link: "https://hsf.net",
        tag: "Latino",
      },
    ],
  },
];

export function getCategoryBySlug(slug: string): ScholarshipCategory | undefined {
  return SCHOLARSHIP_CATEGORIES.find((c) => c.slug === slug);
}
