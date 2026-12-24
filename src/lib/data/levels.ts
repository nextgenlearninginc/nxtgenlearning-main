import type { LevelInfo, Subject } from "@/types";

export const mathLevels: LevelInfo[] = [
  {
    code: "M1",
    title: "Basic Arithmetic",
    short: "Arithmetic",
    sample: "9 × 6 = 54",
    summary:
      "Adding, subtracting, multiplying and dividing whole numbers until it feels automatic.",
    focus: ["Place value", "Addition & subtraction", "Times tables", "Word problems"],
  },
  {
    code: "M2",
    title: "Fractions & Decimals",
    short: "Fractions",
    sample: "1/2 + 1/4 = 3/4",
    summary:
      "Working with parts of a whole, and seeing how fractions, decimals and percentages connect.",
    focus: ["Equivalent fractions", "Adding fractions", "Decimals", "Percentages"],
  },
  {
    code: "M3",
    title: "Pre-Algebra",
    short: "Pre-algebra",
    sample: "−4 + 11 = 7",
    summary:
      "Negative numbers, ratios and the first equations that use a letter for a number.",
    focus: ["Integers", "Ratios & proportions", "Simple equations", "Order of operations"],
  },
  {
    code: "M4",
    title: "Algebra",
    short: "Algebra",
    sample: "5x + 3 = 23",
    summary:
      "Solving equations, graphing lines and handling more than one unknown.",
    focus: ["Linear equations", "Inequalities", "Graphing lines", "Systems of equations"],
  },
  {
    code: "M5",
    title: "Advanced Algebra",
    short: "Quadratics",
    sample: "x² + 7x + 12 = 0",
    summary:
      "Quadratics, functions and problems that take several steps to crack.",
    focus: ["Quadratics", "Functions", "Exponents & roots", "Advanced word problems"],
  },
];

export const englishLevels: LevelInfo[] = [
  {
    code: "E1",
    title: "Reading Basics",
    short: "Reading",
    sample: "cat, hat, sat",
    summary:
      "Sounding words out, spotting common ones and reading aloud without freezing up.",
    focus: ["Phonics", "Sight words", "Sentence basics", "Reading aloud"],
  },
  {
    code: "E2",
    title: "Grammar",
    short: "Grammar",
    sample: "My brother and I walk home.",
    summary:
      "How sentences fit together: parts of speech, punctuation and tenses.",
    focus: ["Parts of speech", "Punctuation", "Subject–verb agreement", "Tenses"],
  },
  {
    code: "E3",
    title: "Reading Comprehension",
    short: "Meaning",
    sample: "What is the author really saying?",
    summary:
      "Reading for meaning: finding the main idea, reading between the lines and asking why it was written.",
    focus: ["Main idea", "Inference", "Context clues", "Author's purpose"],
  },
  {
    code: "E4",
    title: "Writing",
    short: "Writing",
    sample: "A paragraph with one clear point",
    summary:
      "Building clear paragraphs and short essays, then editing them.",
    focus: ["Paragraph structure", "Topic sentences", "Transitions", "Editing"],
  },
  {
    code: "E5",
    title: "Advanced Writing",
    short: "Essays",
    sample: "An essay that argues something",
    summary:
      "Essays with a real argument, evidence behind it and a voice of their own.",
    focus: ["Thesis statements", "Evidence & analysis", "Essay structure", "Voice & style"],
  },
];

export function getLevelsForSubject(subject: Subject): LevelInfo[] {
  return subject === "math" ? mathLevels : englishLevels;
}

/**
 * Map a raw score (out of 15) onto one of five levels.
 * Higher scores unlock higher levels, so the ramp mirrors the question order.
 */
export function scoreToLevel(subject: Subject, score: number): LevelInfo {
  const levels = getLevelsForSubject(subject);
  // 0-3 -> L1, 4-6 -> L2, 7-9 -> L3, 10-12 -> L4, 13-15 -> L5
  let index = Math.floor(score / 3);
  if (index > 4) index = 4;
  return levels[index];
}

export function findLevelByCode(code: string): LevelInfo | undefined {
  return [...mathLevels, ...englishLevels].find((l) => l.code === code);
}
