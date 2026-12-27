export type NavLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type NavDropdown = {
  label: string;
  align?: "left" | "right";
  items: NavLink[];
};

export type FaqItem = {
  question: string;
  answer: string;
  defaultOpen?: boolean;
};

export type FooterColumn = {
  title: string;
  links: NavLink[];
};

export type SocialLink = {
  label: string;
  href: string;
  icon: "x" | "instagram" | "tiktok" | "linkedin" | "facebook";
};

export const BRAND_NAME = "KailoPay";
export const EARLY_ACCESS_URL = "https://calendly.com/kailopay/demo";

/** Nonaktifkan link marketing (footer, nav, demo) sampai halaman siap. */
export const MARKETING_PLACEHOLDER_LINKS = true;

export function isMarketingLinkEnabled(href: string): boolean {
  if (!MARKETING_PLACEHOLDER_LINKS) return true;
  if (!href || href === "#") return false;

  if (href.startsWith("http://") || href.startsWith("https://")) {
    return false;
  }

  const pathname = href.split("?")[0] || "/";

  if (pathname === "/") return true;
  if (pathname === "/individuals" || pathname.startsWith("/individuals/")) return true;
  if (pathname === "/login" || pathname.startsWith("/login/")) return true;
  if (pathname === "/register" || pathname.startsWith("/register/")) return true;
  if (pathname === "/dashboard" || pathname.startsWith("/dashboard/")) return true;

  return false;
}

export const disabledMarketingLinkClass =
  "cursor-not-allowed opacity-45 pointer-events-none select-none";

export const audienceTabs = [
  { label: "Business", href: "/" },
  { label: "Individuals", href: "/individuals" },
] as const;

export const mainNavDropdowns: NavDropdown[] = [
  {
    label: "Products",
    items: [
      { label: "P2P Liquidity", href: "/products/api" },
      { label: "Token listing", href: "/products/token-listing" },
    ],
  },
  {
    label: "Use Cases",
    items: [
      { label: "Fintech", href: "/use-cases/fintech" },
      { label: "Trading", href: "/use-cases/trading" },
      { label: "Remittance", href: "/use-cases/cross-border" },
    ],
  },
];

export const mainNavLinks: NavLink[] = [{ label: "API", href: "/api" }];

export const resourcesDropdown: NavDropdown = {
  label: "Resources",
  align: "right",
  items: [
    { label: "Help Center", href: "/help", external: false },
    { label: "Blog", href: "/blog", external: false },
    { label: "API Docs", href: "/docs", external: false },
  ],
};

export const securityFeatures = [
  {
    title: "Sandbox checkout",
    description:
      "Buy orders open hosted sandbox checkout. Payment callbacks are verified before XLM is released.",
  },
  {
    title: "Stellar testnet hashes",
    description:
      "Completed on-chain steps store a testnet transaction hash on the order.",
  },
  {
    title: "Exact sell deposits",
    description:
      "A sell completes only after the exact XLM amount, account, and network are verified.",
  },
  {
    title: "No real IDR",
    description:
      "Sandbox payouts record a reference. This release does not move real Rupiah.",
  },
] as const;

export const faqItems: FaqItem[] = [
  {
    question: "What is KailoPay?",
    answer:
      "KailoPay is an Indonesia-first on-ramp and off-ramp for Stellar. Users buy XLM with Rupiah, or sell XLM back to IDR, through a quote, checkout or deposit, and a testnet transfer.",
    defaultOpen: true,
  },
  {
    question: "Is this production-ready?",
    answer:
      "Not yet. The current release is a sandbox platform on Stellar testnet with sandbox checkout. No real IDR is settled in this phase.",
    defaultOpen: true,
  },
  {
    question: "How does a buy work?",
    answer:
      "Lock a quote, create an order with a Stellar testnet account, pay with QRIS or bank transfer on hosted sandbox checkout, then receive XLM after the payment is confirmed.",
  },
  {
    question: "How does a sell work?",
    answer:
      "Create a sell order, send the exact XLM amount to the deposit account, and wait for verification, retirement, and a sandbox IDR payout. No real Rupiah is transferred.",
  },
  {
    question: "Who is this for?",
    answer:
      "People who want to try the Individuals buy and sell widget, and developers who want to run the same corridor from a test API key.",
  },
  {
    question: "What can a developer integrate?",
    answer:
      "Quotes, on-ramp and off-ramp orders, order status, test API keys, and signed webhooks. The Individuals app uses the same order flow with a signed-in session.",
  },
  {
    question: "Which payment methods are supported?",
    answer:
      "Sandbox checkout supports QRIS and bank transfer. Hosted checkout can also show other channels activated for the sandbox merchant account.",
  },
  {
    question: "How do I get started?",
    answer:
      "Try Individuals to walk a buy or sell, or create an account and open the developer dashboard for a test key.",
  },
];

export const footerColumns: FooterColumn[] = [
  {
    title: "Products",
    links: [
      { label: "P2P Liquidity", href: "/products/api" },
      { label: "Widget and SDK", href: "#" },
      { label: "Token listing", href: "/products/token-listing" },
    ],
  },
  {
    title: "Use Cases",
    links: [
      { label: "Fintech", href: "/use-cases/fintech" },
      { label: "Trading", href: "/use-cases/trading" },
      { label: "Remittance", href: "/use-cases/cross-border" },
    ],
  },
  {
    title: "API",
    links: [
      { label: "Overview", href: "/api" },
      { label: "Book a demo", href: EARLY_ACCESS_URL, external: true },
    ],
  },
  {
    title: "Resources",
    links: resourcesDropdown.items,
  },
  {
    title: "Legal",
    links: [
      { label: "Terms", href: "/legal/terms" },
      { label: "Privacy", href: "/legal/privacy" },
      { label: "Merchant terms", href: "/legal/merchant-terms" },
      { label: "All documents", href: "/legal" },
    ],
  },
];

export const socialLinks: SocialLink[] = [
  { label: "X", href: "https://twitter.com/kailopay", icon: "x" },
  {
    label: "Instagram",
    href: "https://www.instagram.com/kailopay/",
    icon: "instagram",
  },
  { label: "TikTok", href: "https://www.tiktok.com/@kailopay", icon: "tiktok" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/kailopay/",
    icon: "linkedin",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/kailopay",
    icon: "facebook",
  },
];