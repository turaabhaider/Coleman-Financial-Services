export interface ServicePillar {
  id: string;
  title: string;
  summary: string;
  note: string;
}

export interface ApproachStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const BUSINESS_INFO = {
  name: "Coleman Financial Services",
  address: "7107 Kings Grant Cove, Memphis, TN 38125",
  phoneDisplay: "901-752-1564",
  phoneHref: "tel:9017521564",
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our Approach", href: "#approach" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: "consultation",
    title: "Financial Consultation",
    summary:
      "Structured one-on-one discussions focused on understanding your current position and questions.",
    note: "Customizable once offerings are confirmed",
  },
  {
    id: "personalized-solutions",
    title: "Personalized Financial Solutions",
    summary:
      "Flexible service scopes tailored around individual priorities, timelines, and household or business needs.",
    note: "Customizable once offerings are confirmed",
  },
  {
    id: "client-support",
    title: "Client Support",
    summary:
      "Responsive communication, clear follow-through, and dependable office coordination.",
    note: "Customizable once offerings are confirmed",
  },
  {
    id: "planning-assistance",
    title: "Financial Planning Assistance",
    summary:
      "Organized preparation and goal-oriented conversations to help clarify next steps.",
    note: "Customizable once offerings are confirmed",
  },
];

export const APPROACH_STEPS: ApproachStep[] = [
  {
    step: "01",
    title: "Initial Conversation",
    description: "Understand the client's needs.",
  },
  {
    step: "02",
    title: "Understand Your Goals",
    description: "Discuss priorities and expectations.",
  },
  {
    step: "03",
    title: "Personalized Guidance",
    description: "Explore appropriate solutions.",
  },
  {
    step: "04",
    title: "Ongoing Communication",
    description: "Maintain a professional client relationship.",
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: "Personalized Attention",
    description:
      "Direct, thoughtful engagement tailored to each client's individual situation.",
  },
  {
    title: "Professional Communication",
    description:
      "Clear explanations, transparent expectations, and timely follow-up.",
  },
  {
    title: "Client-Focused Approach",
    description:
      "Conversations centered on your priorities rather than one-size-fits-all templates.",
  },
  {
    title: "Long-Term Relationships",
    description:
      "Built for continuity, trust, and steady support over time.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How can I contact Coleman Financial Services?",
    answer:
      "You can reach our Memphis office by phone at 901-752-1564 or submit an inquiry through the contact form below.",
  },
  {
    question: "How can I schedule a consultation?",
    answer:
      "Use the inquiry form or call our office to request an initial conversation and share your preferred times.",
  },
  {
    question: "What should I prepare before contacting the office?",
    answer:
      "A brief summary of your questions, general goals, and preferred contact details is a helpful starting point.",
  },
  {
    question: "How can I learn more about available services?",
    answer:
      "Reach out directly during your inquiry so our office can confirm current availability and applicable details.",
  },
];