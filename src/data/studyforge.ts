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
export const WHATSAPP_NUMBER = "917869461895";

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
    price: "₹29",
    originalPrice: "₹49",
    priceNote: "Launch Price",
    description: "Get notes for a single unit.",
    cta: "Get on WhatsApp",
    message: `Hi StudyForge! I want to get Individual Unit Notes (Launch Price ₹29, regular ₹49).

Subject:
Unit:`,
    points: ["One full unit", "Topic-by-topic notes", "Handwritten & easy language"],
  },
  {
    id: "subject",
    name: "Full Subject Package",
    price: "₹149",
    originalPrice: "₹179",
    priceNote: "Launch Price",
    description: "Complete 5-unit subject notes.",
    cta: "Get on WhatsApp",
    message: `Hi StudyForge! I want the Full Subject Notes (Launch Price ₹149, regular ₹179).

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
    price: "₹69",
    originalPrice: "₹79+",
    priceNote: "Launch Price",
    description: "Python basics to practical concepts, with code and output.",
    cta: "Get on WhatsApp",
    message: "Hi StudyForge! I want Python Notes (Launch Price ₹69, regular ₹79+).",
  },
  {
    id: "c-cpp",
    name: "C / C++ Notes",
    price: "₹69",
    originalPrice: "₹79+",
    priceNote: "Launch Price",
    description: "C and C++ fundamentals, OOP and exam-style programs.",
    cta: "Get on WhatsApp",
    message: "Hi StudyForge! I want C/C++ Notes (Launch Price ₹69, regular ₹79+).",
  },
  {
    id: "dev-pack",
    name: "Developer Starter Pack",
    price: "₹149",
    originalPrice: "₹299",
    priceNote: "Launch Price",
    description: "Beginner-friendly programming and development study material.",
    cta: "Get on WhatsApp",
    message: "Hi StudyForge! I want the Developer Starter Pack (Launch Price ₹149, regular ₹299).",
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

export type Subject = { code: string; name: string; unit: string; status: SubjectStatus };

export const SEMESTERS: { id: string; label: string; subjects: Subject[] }[] = [
  {
    id: "first-year",
    label: "1st Year",
    subjects: [
      {
        code: "BT-101",
        name: "Engineering Chemistry",
        unit: "Unit I — Water: Analysis, Treatments & Industrial Applications",
        status: "Demo Available",
      },
      {
        code: "BT-103",
        name: "English for Communication",
        unit: "Unit I — English for Communication",
        status: "Demo Available",
      },
      {
        code: "BT-104",
        name: "Basic Electrical & Electronics Engineering",
        unit: "Unit I — D.C. Circuits: Fundamentals",
        status: "Demo Available",
      },
      {
        code: "BT-201",
        name: "Engineering Physics",
        unit: "Module 1 — Wave Nature of Particles & Schrödinger Equation",
        status: "Demo Available",
      },
      {
        code: "BT-203",
        name: "Basic Mechanical Engineering",
        unit: "Unit I — Engineering Materials",
        status: "Demo Available",
      },
      {
        code: "BT-204",
        name: "Basic Civil Engineering & Mechanics",
        unit: "Unit I — Building Materials: Introduction",
        status: "Demo Available",
      },
      {
        code: "BT-205",
        name: "Basic Computer Engineering",
        unit: "Unit I — Computer Fundamentals",
        status: "Demo Available",
      },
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
    topic: "Module 1 — Wave Nature of Particles & Schrödinger Equation",
    status: "Demo Available",
    category: "rgpv",
    units: 5,
    description:
      "Module 1 covers classical vs quantum physics, de Broglie waves, Heisenberg uncertainty, wave function and the Schrödinger equation — with clean diagrams, boxed formulas and key takeaways on every page.",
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
    id: "chemistry-unit-1-water",
    subject: "Engineering Chemistry",
    topic: "Unit I — Water: Analysis, Treatments & Industrial Applications",
    status: "Demo Available",
    category: "rgpv",
    units: 5,
    description:
      "Hardness of water, analysis methods, softening and treatment processes plus industrial applications — written the way examiners expect the answer, with solved numericals.",
    accent: "lavender",
    points: ["Hardness numericals solved", "Softening methods compared", "Diagram-based answers"],
    formula: "1 ppm = 1 mg/L",
  },
  {
    id: "english-unit-1",
    subject: "English for Communication",
    topic: "Unit I — English for Communication",
    status: "Demo Available",
    category: "rgpv",
    units: 5,
    description:
      "Communication process, types and barriers, plus grammar and vocabulary basics — short definitions, examples and exam-ready answers.",
    accent: "ink",
    points: ["Communication process diagram", "Barriers with examples", "Important questions"],
  },
  {
    id: "beee-unit-1-dc",
    subject: "Basic Electrical & Electronics Engineering",
    topic: "Unit I — D.C. Circuits: Fundamentals",
    status: "Demo Available",
    category: "rgpv",
    units: 5,
    description:
      "Ohm's law, series–parallel networks, KCL/KVL and network reduction — step-by-step solved circuits with clean labelled diagrams.",
    accent: "violet",
    points: ["KCL & KVL made simple", "Series–parallel reduction steps", "Solved numericals"],
    formula: "V = I × R",
  },
  {
    id: "bme-unit-1-materials",
    subject: "Basic Mechanical Engineering",
    topic: "Unit I — Engineering Materials",
    status: "Demo Available",
    category: "rgpv",
    units: 5,
    description:
      "Classification and properties of engineering materials, ferrous and non-ferrous metals, alloys and composites — compact tables and comparisons.",
    accent: "lavender",
    points: ["Material classification chart", "Properties comparison tables", "Exam-style questions"],
  },
  {
    id: "bcem-unit-1-building-materials",
    subject: "Basic Civil Engineering & Mechanics",
    topic: "Unit I — Building Materials: Introduction",
    status: "Demo Available",
    category: "rgpv",
    units: 5,
    description:
      "Introduction to building materials — bricks, stones, cement, concrete and timber, with uses, properties and tests in simple language.",
    accent: "ink",
    points: ["Material-wise properties", "Uses & tests summarised", "Important questions"],
  },
  {
    id: "bce-unit-1-computer-fundamentals",
    subject: "Basic Computer Engineering",
    topic: "Unit I — Computer Fundamentals",
    status: "Demo Available",
    category: "rgpv",
    units: 5,
    description:
      "Computer organisation, hardware and software, memory, number systems and basic operations — explained in the simplest language possible.",
    accent: "violet",
    points: ["Block diagram of a computer", "Number system conversions", "Exam-style numericals"],
    formula: "(1011)₂ = (11)₁₀",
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
