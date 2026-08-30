/**
 * StudyForge content configuration.
 * Update brand info, WhatsApp number, subjects and demo notes here only.
 */
import physicsUnit1Page1 from "@/assets/physics-unit-1-page-1.jpg.asset.json";


export const BRAND = {
  name: "StudyForge",
  parent: "AURA_FORGE",
  presents: "AURA_FORGE presents",
  tagline: "Simple Notes. Smart Guidance.",
  heroStatement: "Stop Searching. Start Studying.",
  focusNote: "Currently focused on SISTec / RGPV juniors",
};

/** Real number in international format (91 = India). */
export const WHATSAPP_NUMBER = "917067558299";

const BASE_MESSAGE = `Hi StudyForge! 👋 I want to check the available notes.

Semester:
Subject:
Topic:`;

export function whatsappLink(details?: { semester?: string; subject?: string; topic?: string }) {
  const message = details
    ? `Hi StudyForge! 👋 I want to check the available notes.

Semester: ${details.semester ?? ""}
Subject: ${details.subject ?? ""}
Topic: ${details.topic ?? ""}`
    : BASE_MESSAGE;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** Build a WhatsApp link from a plain prefilled message. */
export function whatsappMessageLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** Free Unit 1 demo request — RGPV academic subjects only. */
export function demoRequestMessage(subject: string) {
  return `Hi StudyForge! 👋
I want the free Unit 1 demo for ${subject}.
Please send me the demo notes.`;
}

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "RGPV Notes", href: "#demo-notes" },
  { label: "Subjects", href: "#subjects" },
  { label: "Pricing", href: "#pricing" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "FAQ", href: "#faq" },
];

export type PriceCard = {
  id: string;
  name: string;
  price: string;
  priceNote?: string;
  originalPrice?: string;
  description: string;
  cta: string;
  message: string;
  featured?: boolean;
  badge?: string;
  points?: string[];
};

export const FIRST_YEAR_PLANS: PriceCard[] = [
  {
    id: "unit",
    name: "Individual Unit",
    price: "₹49",
    description: "Get notes for a single unit.",
    cta: "Get on WhatsApp",
    message: `Hi StudyForge! I want to get Individual Unit Notes (₹49).

Subject:
Unit:`,
    points: ["One full unit", "Topic-by-topic notes", "Handwritten & easy language"],
  },
  {
    id: "subject",
    name: "Full Subject Package",
    price: "₹179",
    description: "Complete 5-unit subject notes.",
    cta: "Get on WhatsApp",
    message: `Hi StudyForge! I want the Full Subject Notes (₹179).

Subject:`,
    points: ["All 5 units", "Exam-focused material", "Important questions & diagrams"],
  },
  {
    id: "first-year",
    name: "Complete 1st Year Package",
    price: "₹399",
    originalPrice: "₹499",
    priceNote: "Launch Price",
    badge: "BEST VALUE",
    featured: true,
    description: "Everything a 1st-year B.Tech student needs, in one go.",
    cta: "Get Complete 1st Year Notes",
    message: "Hi StudyForge! I want the Complete 1st Year Notes Package (Launch Price ₹399, regular ₹499).",
    points: [
      "5 common 1st-year subjects",
      "Complete subject-wise notes",
      "Exam-focused material",
      "Handwritten notes",
      "Easy-language explanations",
    ],
  },
];

export const PROGRAMMING_PLANS: PriceCard[] = [
  {
    id: "python",
    name: "Python Notes",
    price: "₹79+",
    description: "Python basics to practical concepts, with code and output.",
    cta: "Get on WhatsApp",
    message: "Hi StudyForge! I want Python Notes (₹79+).",
  },
  {
    id: "c-cpp",
    name: "C / C++ Notes",
    price: "₹79+",
    description: "C and C++ fundamentals, OOP and exam-style programs.",
    cta: "Get on WhatsApp",
    message: "Hi StudyForge! I want C/C++ Notes (₹79+).",
  },
  {
    id: "dev-pack",
    name: "Developer Starter Pack",
    price: "₹299",
    description: "Beginner-friendly programming and development study material.",
    cta: "Get on WhatsApp",
    message: "Hi StudyForge! I want the Developer Starter Pack (₹299).",
  },
];

export const CUSTOM_NOTES = {
  heading: "Need Something Specific?",
  description:
    "Need notes for a specific topic, unit, subject or syllabus? Tell us what you need and we'll create it for you.",
  price: "₹29+",
  priceLabel: "Starting from",
  cta: "Request Custom Notes",
  message: `Hi StudyForge! I need custom notes.

Subject:
Unit:
Topic(s):`,
};

export const OTHER_TECH_REQUEST = {
  text: "Machine Learning, AI, Cyber Security, Django, Java and other technical notes — available on request (paid).",
  priceLabel: "Available on Request",
  cta: "Request on WhatsApp",
  message: `Hi StudyForge! 👋
I need notes for:
Topic/Technology:
Requirement:`,
};

export const YEAR_AVAILABILITY = [
  {
    label: "1st Year",
    status: "Notes Available" as const,
    note: "Our main launch collection — browse subjects below.",
    cta: "Explore Subjects",
    href: "#subjects",
  },
  {
    label: "2nd Year",
    status: "Notes Available" as const,
    note: "Tell us your subject and requirement on WhatsApp.",
    cta: "Ask on WhatsApp",
    message: `Hi StudyForge! 👋
I need notes for 2nd Year.
Please share the available options.`,
  },
  {
    label: "3rd Year",
    status: "Notes Available" as const,
    note: "Tell us your subject and requirement on WhatsApp.",
    cta: "Ask on WhatsApp",
    message: `Hi StudyForge! 👋
I need notes for 3rd Year.
Please share the available options.`,
  },
  {
    label: "4th Year",
    status: "Notes Available" as const,
    note: "Tell us your subject and requirement on WhatsApp.",
    cta: "Ask on WhatsApp",
    message: `Hi StudyForge! 👋
I need notes for 4th Year.
Please share the available options.`,
  },
];

export type SubjectStatus =
  | "Demo Available"
  | "Available"
  | "Coming Soon"
  | "Request"
  | "Notes Available";

export type Subject = { code: string; name: string; status: SubjectStatus };

export const SEMESTERS: { id: string; label: string; subjects: Subject[] }[] = [
  {
    id: "sem-1",
    label: "I SEM",
    subjects: [
      { code: "BT-101", name: "Engineering Chemistry", status: "Available" },
      { code: "BT-202", name: "Mathematics-II", status: "Demo Available" },
      { code: "BT-103", name: "English for Communication", status: "Available" },
      { code: "BT-104", name: "Basic Electrical & Electronics Engineering", status: "Coming Soon" },
      { code: "BT-105", name: "Engineering Graphics", status: "Coming Soon" },
      { code: "BT-106", name: "Manufacturing Practices", status: "Request" },
      { code: "BT-107", name: "Evaluation of Internship-I", status: "Request" },
      { code: "BT-108", name: "Rural Outreach", status: "Request" },
    ],
  },
  {
    id: "sem-2",
    label: "II SEM",
    subjects: [
      { code: "BT-201", name: "Engineering Physics", status: "Demo Available" },
      { code: "BT-102", name: "Mathematics-I", status: "Available" },
      { code: "BT-203", name: "Basic Mechanical Engineering", status: "Coming Soon" },
      { code: "BT-204", name: "Basic Civil Engineering & Mechanics", status: "Coming Soon" },
      { code: "BT-205", name: "Basic Computer Engineering", status: "Demo Available" },
      { code: "BT-206", name: "Language Lab & Seminars", status: "Request" },
      { code: "BT-107", name: "Evaluation of Internship-I", status: "Request" },
    ],
  },
];

export type DemoNote = {
  id: string;
  subject: string;
  topic: string;
  status: SubjectStatus;
  description: string;
  /** Note preview mock content — replace `image` later with a real note scan URL. */
  image?: string;
  /** "rgpv" = academic subject with a free Unit 1 demo. "tech" = paid, no free demo. */
  category: "rgpv" | "tech";
  /** Unit count shown on RGPV subject cards. */
  units?: number;
  accent: "violet" | "lavender" | "ink";
  points: string[];
  formula?: string;
};

export const DEMO_NOTES: DemoNote[] = [
  {
    id: "physics-unit-1-quantum",
    subject: "Engineering Physics",
    topic: "Unit 1 — Wave Nature of Particles & Schrödinger Equation",
    status: "Demo Available",
    category: "rgpv",
    units: 5,
    description:
      "Unit 1 covers classical vs quantum physics, de Broglie waves, Heisenberg uncertainty, wave function and the Schrödinger equation — with clean diagrams, boxed formulas and key takeaways on every page.",
    image: physicsUnit1Page1.url,
    accent: "violet",
    points: [
      "Classical vs Quantum comparison tables",
      "de Broglie, Heisenberg & Schrödinger derivations",
      "Diagrams + boxed formulas + key takeaways",
    ],
    formula: "λ = h / p",
  },
  {
    id: "physics-wave-optics",
    subject: "Engineering Physics",
    topic: "Wave Optics",
    status: "Demo Available",
    category: "rgpv",
    units: 5,
    description:
      "Interference, diffraction and polarization explained with clean diagrams, derivations and the questions that actually repeat in exams.",
    accent: "violet",
    points: ["Young's double slit — full setup", "Fringe width derivation", "Diagram + labelled rays"],
    formula: "β = λD / d",
  },
  {
    id: "maths-differential-equations",
    subject: "Mathematics",
    topic: "Differential Equations",
    status: "Demo Available",
    category: "rgpv",
    units: 5,
    description:
      "Order, degree, variable separable, linear and exact equations — with a solved example after every single rule.",
    accent: "lavender",
    points: ["Type identification trick", "Integrating factor shortcut", "10 solved examples"],
    formula: "dy/dx + Py = Q",
  },
  {
    id: "bce-number-system",
    subject: "Basic Computer Engineering",
    topic: "Number System",
    status: "Demo Available",
    category: "rgpv",
    units: 5,
    description:
      "Binary, octal, hexadecimal conversions and complements — step-by-step, in the simplest language possible.",
    accent: "ink",
    points: ["Conversion table", "1's & 2's complement", "Exam-style numericals"],
    formula: "(1011)₂ = (11)₁₀",
  },
  {
    id: "chemistry-water-tech",
    subject: "Engineering Chemistry",
    topic: "Water Technology & Analysis",
    status: "Available",
    category: "rgpv",
    units: 5,
    description:
      "Hardness, softening methods, numericals and treatment processes written the way examiners expect the answer.",
    accent: "lavender",
    points: ["Hardness numericals solved", "Softening methods compared", "Diagram-based answers"],
    formula: "1 ppm = 1 mg/L",
  },
  {
    id: "cpp-oop",
    subject: "C++",
    topic: "Object-Oriented Programming",
    status: "Available",
    category: "tech",
    description:
      "Classes, objects, inheritance, polymorphism and constructors with short runnable code snippets, not 3-page theory.",
    accent: "violet",
    points: ["4 pillars in one page", "Code + output pairs", "Viva questions"],
    formula: "class Student { … };",
  },
  {
    id: "python-functions",
    subject: "Python",
    topic: "Functions & Lists",
    status: "Available",
    category: "tech",
    description:
      "Functions, arguments, list methods and slicing — written like someone is explaining it to you on a bench.",
    accent: "lavender",
    points: ["*args / **kwargs made easy", "List slicing cheat sheet", "Practice set"],
    formula: "def add(a, b): return a + b",
  },
];

/** RGPV academic notes only — these get the free Unit 1 demo via WhatsApp. */
export const RGPV_DEMO_NOTES = DEMO_NOTES.filter((n) => n.category === "rgpv");

export const PROBLEMS = [
  {
    icon: "📄",
    title: "Random PDFs",
    text: "Hundreds of files. Still don't know which one to study.",
  },
  {
    icon: "🧠",
    title: "Complicated Language",
    text: "Notes that explain a simple concept in the most complicated way possible.",
  },
  {
    icon: "🔍",
    title: "What Should I Study?",
    text: "No idea what is important for exams.",
  },
  {
    icon: "💬",
    title: "Asking Everyone",
    text: "Friends, seniors, WhatsApp groups, Telegram... still confused.",
  },
];

export const FEATURES = [
  { icon: "✍️", title: "Handwritten", text: "Clean and structured handwritten notes." },
  { icon: "🧠", title: "Easy Language", text: "Concepts explained in simple student-friendly language." },
  { icon: "📚", title: "Unit-Wise", text: "Study exactly what you need." },
  { icon: "🎯", title: "Exam Ready", text: "Definitions, diagrams, important questions and key points." },
  { icon: "💻", title: "Tech & Coding", text: "Programming and technical topics are also available." },
  { icon: "📝", title: "Custom Requests", text: "Can't find your topic? Just ask." },
];

export const REQUEST_TOPICS = [
  "C",
  "C++",
  "Python",
  "Java",
  "JavaScript",
  "HTML",
  "CSS",
  "SQL",
  "DSA",
  "DBMS",
  "Operating Systems",
  "Computer Networks",
  "Machine Learning",
  "Artificial Intelligence",
  "Data Science",
  "Cyber Security",
  "Cloud Computing",
  "Web Development",
  "Git & GitHub",
];

export const STEPS = [
  { number: "01", title: "Explore", text: "Find your RGPV subject, programming topic or custom requirement." },
  {
    number: "02",
    title: "Get a Demo / Choose Notes",
    text: "RGPV subjects: request a free Unit 1 demo. Programming, custom or technical notes: order directly.",
  },
  {
    number: "03",
    title: "WhatsApp",
    text: "Tell StudyForge what you need and receive your notes on WhatsApp.",
  },
];

export const TRUST_POINTS = [
  { title: "Simple", text: "Easy language and clean explanations." },
  { title: "Practical", text: "Focused on actual study requirements." },
  { title: "Accessible", text: "Need something? Just ask." },
];

export const FAQS = [
  {
    q: "Are these official college notes?",
    a: "No. StudyForge provides independently prepared student-friendly notes for learning and exam preparation.",
  },
  {
    q: "Can I see the notes before getting them?",
    a: "Yes. For RGPV subjects we send a free Unit 1 demo on WhatsApp so you can check the quality first. Programming, technical and custom notes are paid and don't include a free demo.",
  },
  { q: "Can I request a specific topic?", a: "Yes. Send the topic, unit or subject on WhatsApp." },
  { q: "Do you provide programming notes?", a: "Yes. Programming and technical topics can also be requested." },
  {
    q: "Do you provide notes for other branches?",
    a: "The initial focus is on the junior/CSE-related curriculum. Additional branches can be added based on demand.",
  },
  {
    q: "What if my topic isn't listed?",
    a: "Just contact us and send the topic. We'll check availability.",
  },
];
