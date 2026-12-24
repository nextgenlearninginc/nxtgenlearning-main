export const siteConfig = {
  name: "NextGen Learning",
  shortName: "NextGen",
  tagline: "Empowering the Next Generation Through Free Education.",
  description:
    "Free online Math and English tutoring for kindergarten to Grade 8, taught every week by high school and university volunteers. Sign up in about a minute.",
  url: "https://www.nextgenlearn.ca",
  ogImage: "/og.png",
  email: "nextgenlearninginc@gmail.com",
  supportEmail: "nextgenlearninginc@gmail.com",
  // Where a concerned student, parent, or volunteer can flag a safety issue.
  safetyEmail: "nextgenlearninginc@gmail.com",
  locale: "en_CA",
  // Only link to accounts that really exist and are yours.
  links: {
    instagram: "https://www.instagram.com/nextgenlearninginc/",
  },
} as const;

export type NavItem = {
  label: string;
  href: string;
};

// The practice check is intentionally NOT in the main nav: signing up is the
// primary action everywhere. It lives at /assessment and is linked quietly
// from the footer. Home is the logo.
export const mainNav: NavItem[] = [
  { label: "Programs", href: "/programs" },
  { label: "About", href: "/about" },
  { label: "Volunteer", href: "/volunteer" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const footerNav = {
  programs: [
    { label: "Math", href: "/programs#math" },
    { label: "English", href: "/programs#english" },
    { label: "Sign up", href: "/register" },
    { label: "Free practice check", href: "/assessment" },
  ],
  organization: [
    { label: "About us", href: "/about" },
    { label: "Volunteer", href: "/volunteer" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy policy", href: "/privacy" },
    { label: "Terms of service", href: "/terms" },
  ],
};
