export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  initials: string;
};

// IMPORTANT — LEGAL: this array is intentionally EMPTY.
// The previous version shipped fabricated names, quotes, and initials
// attributed to fake "parents," "students," and "volunteers." Presenting
// invented endorsements as real social proof is a textbook deceptive
// advertising / fake-testimonial risk (FTC endorsement guidelines and
// equivalent consumer-protection rules elsewhere).
// Do not add an entry here unless: (1) a real person actually said it,
// (2) they gave informed, specific consent to publish their name/quote
// publicly, and (3) if the person is a minor, a parent/guardian consented.
// Until then, the homepage simply does not render a testimonials section.
export const testimonials: Testimonial[] = [];

export type FaqItem = { question: string; answer: string };

export const faqs: FaqItem[] = [
  {
    question: "Is tutoring really free?",
    answer:
      "Yes. NextGen Learning is run by volunteers, so there are no fees, no subscriptions and no hidden costs for any student or family.",
  },
  {
    question: "Who can join?",
    answer:
      "Students from kindergarten to Grade 8, at any ability level. Sign up and we'll take it from there.",
  },
  {
    question: "How are students grouped?",
    answer:
      "By skill level, not by age or grade. There are five levels in Math (M1 to M5) and five in English (E1 to E5). We help you find the right one after you sign up.",
  },
  {
    question: "How long are sessions?",
    answer:
      "About 45 to 60 minutes, once a week. We ask for your preferred days after you sign up and do our best to match schedules.",
  },
  {
    question: "What do we need for a session?",
    answer:
      "A device with a camera, a stable internet connection and a quiet spot. Sessions run over a video call with a shared whiteboard, and we send setup instructions before the first one.",
  },
  {
    question: "How do I volunteer as a tutor?",
    answer:
      "High school and university students can apply on the Volunteer page. After a short application and orientation, we match you with students in your subject and give you lesson resources.",
  },
];

export type Program = {
  id: "math" | "english";
  name: string;
  tagline: string;
  description: string;
  topics: string[];
};

export const programs: Program[] = [
  {
    id: "math",
    name: "Math",
    tagline: "From counting to quadratics.",
    description:
      "One concept at a time, in order, so gaps get closed before the next thing is built on top of them.",
    topics: ["Arithmetic", "Fractions", "Decimals", "Pre-algebra", "Algebra", "Geometry"],
  },
  {
    id: "english",
    name: "English",
    tagline: "From first words to first essays.",
    description:
      "Reading, writing and language skills in groups small enough that every student gets heard.",
    topics: ["Reading", "Grammar", "Vocabulary", "Writing", "Comprehension", "Essays"],
  },
];

export type ValueItem = { title: string; description: string };

export const coreValues: ValueItem[] = [
  {
    title: "Accessibility",
    description: "Good teaching shouldn't depend on a family's budget. Everything we offer is free and online.",
  },
  {
    title: "Community",
    description: "Small groups mean students learn alongside others who are working on the same things.",
  },
  {
    title: "Growth",
    description: "We start where a student actually is and help them climb from there.",
  },
  {
    title: "Confidence",
    description: "It comes from understanding. We teach why an answer works, as well as how to get it.",
  },
  {
    title: "Volunteering",
    description: "Our tutors give their time because they want to, and they grow as leaders by doing it.",
  },
];

export type Fact = { term: string; value: string; detail: string };

// IMPORTANT (LEGAL): keep these to things that are true by design. Don't add
// counts like "500+ students helped" unless you can back them up.
export const facts: Fact[] = [
  {
    term: "Cost",
    value: "$0",
    detail: "No fees, no subscriptions, no trial that runs out.",
  },
  {
    term: "Group size",
    value: "3 to 5 students",
    detail: "Small enough that everyone gets to ask their question.",
  },
  {
    term: "Time",
    value: "45 to 60 minutes a week",
    detail: "On a day that works for your family.",
  },
  {
    term: "Grades",
    value: "Kindergarten to Grade 8",
    detail: "Any ability level, in Math, English or both.",
  },
  {
    term: "Tutors",
    value: "High school and university students",
    detail: "Volunteers who learned this material recently enough to remember what was confusing.",
  },
  {
    term: "Place",
    value: "Online, from home",
    detail: "A video call with a shared whiteboard. You need a device with a camera.",
  },
];

export type Step = { title: string; description: string };

export const howItWorks: Step[] = [
  {
    title: "Sign up",
    description: "Your name, your email, your child's first name and grade. It takes about a minute.",
  },
  {
    title: "We write back",
    description:
      "Within 1 to 2 days we email you to learn what your child needs and find the right tutor.",
  },
  {
    title: "Pick a time",
    description: "Choose a slot for the first lesson that fits your week.",
  },
  {
    title: "Meet every week",
    description: "Your child joins the call from home and works with their tutor and group.",
  },
];
