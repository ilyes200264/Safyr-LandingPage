/**
 * Safyr — Site-wide content configuration
 * All copy, labels, and data live here. Components are purely structural.
 */

export const siteConfig = {
  name: "Safyr",
  tagline: "All-in-One HR & Operations Platform",
  description:
    "Safyr unifies HR management, digital logbooks, payroll, and operations into one powerful platform for growing companies.",
  url: "https://safyr.com",

  nav: [
    { label: "Features", href: "#services" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    badge: "Trusted by 500+ companies",
    headline: "All-in-One HR & Operations Platform",
    subheadline:
      "Safyr unifies HR management, digital logbooks, payroll, and operations into one powerful platform for growing companies.",
    cta: "Contact Us",
    ctaHref: "#contact",
    secondaryCta: "See How It Works",
    secondaryCtaHref: "#how-it-works",
  },

  stats: [
    { value: "500+", label: "Companies Onboarded" },
    { value: "50k+", label: "Employees Managed" },
    { value: "99.9%", label: "Platform Uptime" },
    { value: "3x", label: "Faster HR Processing" },
  ],

  about: {
    badge: "About Safyr",
    headline: "Built for teams that move fast",
    body: "Safyr was founded to remove the operational burden from HR and management teams. We built a platform that integrates every workflow — from hire to retire — into a single, auditable, intelligent system. Whether you manage 10 or 10,000 employees, Safyr scales with your ambitions.",
    values: [
      { icon: "Shield", label: "Compliance-first design" },
      { icon: "Zap", label: "Real-time operations" },
      { icon: "Users", label: "People-centric workflows" },
      { icon: "BarChart3", label: "Data-driven decisions" },
    ],
  },

  services: [
    {
      icon: "Users",
      title: "HR Management",
      description:
        "Centralize employee records, onboarding workflows, org charts, and performance reviews in one place.",
    },
    {
      icon: "BookOpen",
      title: "Digital Logbook",
      description:
        "Track attendance, shifts, and daily activity logs with real-time sync and audit-ready records.",
    },
    {
      icon: "DollarSign",
      title: "Payroll Automation",
      description:
        "Automate salary calculations, deductions, tax compliance, and pay-slip generation with zero errors.",
    },
    {
      icon: "ShieldCheck",
      title: "Compliance & Reporting",
      description:
        "Stay audit-ready with built-in compliance checks, regulatory reporting, and policy enforcement.",
    },
    {
      icon: "Settings2",
      title: "Operations Management",
      description:
        "Coordinate day-to-day operations, task assignments, and team workflows from a unified dashboard.",
    },
    {
      icon: "BarChart3",
      title: "Analytics & Dashboards",
      description:
        "Surface workforce insights with real-time dashboards, trend analysis, and exportable reports.",
    },
    {
      icon: "FolderOpen",
      title: "Document Management",
      description:
        "Store, sign, and manage contracts, policies, and employee documents securely in the cloud.",
    },
  ],

  howItWorks: [
    {
      step: "01",
      title: "Set up your organization",
      description:
        "Import your team, define departments, and configure roles in under 30 minutes using our guided onboarding wizard.",
    },
    {
      step: "02",
      title: "Configure your workflows",
      description:
        "Tailor HR processes, payroll rules, leave policies, and compliance settings to match your organization's needs.",
    },
    {
      step: "03",
      title: "Go live & manage",
      description:
        "Your team starts logging, requesting, and collaborating immediately — all data flows into your operations hub in real time.",
    },
    {
      step: "04",
      title: "Analyze & optimize",
      description:
        "Review workforce analytics, spot bottlenecks, and generate compliance reports with one click.",
    },
  ],

  testimonials: [
    {
      quote:
        "Safyr cut our payroll processing time by 70%. What used to take our HR team a full week is now done in hours.",
      name: "Marcus Fontaine",
      title: "Head of HR, Novexa Group",
      avatar: 0,
    },
    {
      quote:
        "Finally a platform that handles our logbook compliance and HR in one place. The audit trail alone has saved us from two regulatory issues.",
      name: "Priya Nair",
      title: "Operations Director, BuildCore Ltd",
      avatar: 1,
    },
    {
      quote:
        "The onboarding took less than a day and the support team was exceptional. Our managers actually enjoy using Safyr.",
      name: "Sophie Laurent",
      title: "CEO, Artisan Collective",
      avatar: 2,
    },
    {
      quote:
        "We manage 1,200 field workers with Safyr's digital logbook. The real-time tracking and payroll sync is exactly what we needed.",
      name: "Daniel Reyes",
      title: "VP Operations, Fieldforce Corp",
      avatar: 3,
    },
  ],

  faq: [
    {
      question: "How long does onboarding take?",
      answer:
        "Most organizations are fully live within 1–3 business days. Our guided setup wizard and dedicated onboarding specialist ensure a smooth transition with zero disruption.",
    },
    {
      question: "Can Safyr handle complex payroll rules?",
      answer:
        "Yes. Safyr supports multi-tier salary structures, country-specific tax rules, overtime policies, bonuses, deductions, and custom payroll cycles.",
    },
    {
      question: "Is our data secure?",
      answer:
        "Absolutely. Safyr is SOC 2 Type II compliant, uses AES-256 encryption at rest and in transit, and provides full data residency controls.",
    },
    {
      question: "Does it integrate with our existing tools?",
      answer:
        "Safyr integrates with accounting platforms (QuickBooks, Xero), identity providers (Okta, Azure AD), and offers a REST API for custom integrations.",
    },
    {
      question: "What support options are available?",
      answer:
        "All plans include email and chat support. Enterprise clients receive a dedicated customer success manager and 24/7 phone support.",
    },
    {
      question: "Can I try Safyr before committing?",
      answer:
        "Yes — book a personalized demo call and we'll walk you through the platform using your own organizational structure as the demo environment.",
    },
  ],

  contact: {
    headline: "Let's talk about your needs",
    subheadline:
      "Book a call with our team and see how Safyr fits your organization. No pressure, no jargon — just an honest conversation.",
    email: "hello@safyr.com",
    phone: "+1 (555) 012-3456",
    address: "123 Operations Ave, Suite 400, San Francisco, CA 94105",
  },

  footer: {
    tagline: "The operating system for your people.",
    links: [
      {
        label: "Product",
        items: [
          { title: "HR Management", href: "#services" },
          { title: "Payroll", href: "#services" },
          { title: "Logbook", href: "#services" },
          { title: "Analytics", href: "#services" },
        ],
      },
      {
        label: "Company",
        items: [
          { title: "About", href: "#about" },
          { title: "Careers", href: "#" },
          { title: "Blog", href: "#" },
          { title: "Press", href: "#" },
        ],
      },
      {
        label: "Legal",
        items: [
          { title: "Privacy Policy", href: "#" },
          { title: "Terms of Service", href: "#" },
          { title: "Cookie Policy", href: "#" },
          { title: "Security", href: "#" },
        ],
      },
    ],
  },
} as const;
