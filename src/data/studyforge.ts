/**
 * StudyForge content configuration.
 * Update brand info, WhatsApp number, subjects and demo notes here only.
 */

export const BRAND = {
  name: "StudyForge",
  parent: "AURA_FORGE",
  presents: "AURA_FORGE presents",
  tagline: "Simple Notes. Smart Guidance.",
  heroStatement: "Stop Searching. Start Studying.",
  focusNote: "Currently focused on SISTec / RGPV juniors",
};

/** Replace with the real number in international format, e.g. 919876543210 */
export const WHATSAPP_NUMBER = "[YOUR_WHATSAPP_NUMBER]";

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

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Demo Notes", href: "#demo-notes" },
  { label: "Subjects", href: "#subjects" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "FAQ", href: "#faq" },
];

export type SubjectStatus = "Demo Available" | "Available" | "Coming Soon" | "Request";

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
  accent: "violet" | "lavender" | "ink";
  points: string[];
  formula?: string;
};

export const DEMO_NOTES: DemoNote[] = [
  {
    id: "physics-wave-optics",
    subject: "Engineering Physics",
    topic: "Wave Optics",
    status: "Demo Available",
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
    description:
      "Binary, octal, hexadecimal conversions and complements — step-by-step, in the simplest language possible.",
    accent: "ink",
    points: ["Conversion table", "1's & 2's complement", "Exam-style numericals"],
    formula: "(1011)₂ = (11)₁₀",
  },
  {
    id: "cpp-oop",
    subject: "C++",
    topic: "Object-Oriented Programming",
    status: "Available",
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
    description:
      "Functions, arguments, list methods and slicing — written like someone is explaining it to you on a bench.",
    accent: "lavender",
    points: ["*args / **kwargs made easy", "List slicing cheat sheet", "Practice set"],
    formula: "def add(a, b): return a + b",
  },
  {
    id: "dbms-normalization",
    subject: "DBMS",
    topic: "Normalization",
    status: "Available",
    description:
      "1NF to BCNF with one running example carried through every form, so you finally see the difference.",
    accent: "ink",
    points: ["Functional dependency basics", "1NF → BCNF flow", "Decomposition example"],
    formula: "A → B, B → C ⇒ A → C",
  },
  {
    id: "ml-linear-regression",
    subject: "Machine Learning",
    topic: "Linear Regression",
    status: "Coming Soon",
    description:
      "Cost function, gradient descent and evaluation metrics with intuition first, maths second.",
    accent: "violet",
    points: ["Intuition + graph", "Gradient descent steps", "R² explained simply"],
    formula: "y = mx + c",
  },
];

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
  { number: "01", title: "Tell Us", text: "Send your semester, subject or topic on WhatsApp." },
  { number: "02", title: "Check the Demo", text: "We'll show you the available notes or relevant preview." },
  { number: "03", title: "Get Your Notes", text: "Once confirmed, you'll receive the required material." },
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
  { q: "Can I see the notes before getting them?", a: "Yes. Selected topics have demo previews." },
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
