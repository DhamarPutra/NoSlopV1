import type { GiftSet, Review } from "../types";

/**
 * All UI copy. Source: PRD.md. Nothing here may be invented beyond the PRD;
 * bracketed items are explicit placeholders awaiting real content.
 */

/** Reviews only ship with real, consented customer reviews (PRD 4.6). */
export const SHOW_REVIEWS = false;

export const brand = "UNIQUE";

export const nav = [
  { href: "#about", label: "About" },
  { href: "#sets", label: "Gift Sets" },
  { href: "#reviews", label: "Reviews" },
  { href: "#faq", label: "FAQ" },
  { href: "#order", label: "Order" },
] as const;

export type BenefitIcon = "strawberry" | "chocolate" | "box";

export const hero = {
  // PRD 4.2: one H1, second line indented on desktop.
  lines: ["The art of", "giving pleasure"] as const,
  description:
    "Handcrafted sets of strawberries in Belgian chocolate. We create beautiful gifts that say what words can't.",
  cta: { label: "Order now", href: "#order" },
  image: { src: import.meta.env.BASE_URL + "images/hero.webp", width: 1040, height: 560, alt: "Chocolate-covered strawberries gift set" },
};

export const about = {
  heading: "More than just dessert",
  // TODO: replace with the real paragraph before release (PRD 4.3).
  text: "[About text — to be provided]",
  image: { src: import.meta.env.BASE_URL + "images/about.webp", width: 520, height: 600, alt: "Shop counter with fresh strawberries" },
};

export const benefits = {
  heading: "Why we're trusted with your most precious moments",
  items: [
    {
      icon: "strawberry" as BenefitIcon,
      title: "Freshness guaranteed",
      text: "We buy berries every day. Nothing prepared in advance, only the fresh harvest.",
    },
    {
      icon: "chocolate" as BenefitIcon,
      title: "Premium ingredients",
      text: "We use chocolate from world-renowned brands and natural toppings.",
    },
    {
      icon: "box" as BenefitIcon,
      title: "Careful delivery",
      text: "Special thermal boxes keep the strawberries at the ideal temperature and looking their best.",
    },
  ],
};

export const collection = {
  heading: "Our gift set collection",
  chooseLabel: "Choose",
};

export const giftSets: GiftSet[] = [
  {
    id: "base",
    name: "Base Set",
    description: "12 pcs. A light dessert for two",
    price: 1500,
    image: import.meta.env.BASE_URL + "images/set-base.webp",
  },
  {
    id: "celebration",
    name: "Celebration Set",
    description: "12 pcs. A bright mix of flavors and decorations",
    price: 1800,
    image: import.meta.env.BASE_URL + "images/set-celebration.webp",
  },
  {
    id: "double-chocolate",
    name: "Double Chocolate Set",
    description: "12 pcs. A luxurious gift for a special occasion",
    price: 2000,
    image: import.meta.env.BASE_URL + "images/set-double-chocolate.webp",
  },
];

export const reviews = {
  heading: "Your emotions, our inspiration",
  /** Placeholder rows — replace with real, consented reviews (PRD 4.6). */
  items: [
    { id: "1", author: "[Customer name]", avatar: import.meta.env.BASE_URL + "images/avatar-1.webp", rating: 5, text: "[Review text]" },
    { id: "2", author: "[Customer name]", avatar: import.meta.env.BASE_URL + "images/avatar-2.webp", rating: 5, text: "[Review text]" },
    { id: "3", author: "[Customer name]", avatar: import.meta.env.BASE_URL + "images/avatar-3.webp", rating: 5, text: "[Review text]" },
    { id: "4", author: "[Customer name]", avatar: import.meta.env.BASE_URL + "images/avatar-4.webp", rating: 5, text: "[Review text]" },
  ] satisfies Review[],
};

export const faq = {
  heading: "Frequently asked questions",
  /** TODO: replace with real questions and answers before release (PRD 4.7). */
  items: [
    { question: "[TODO: question about delivery]", answer: "[TODO: answer about delivery]" },
    { question: "[TODO: question about delivery area]", answer: "[TODO: answer about delivery area]" },
    { question: "[TODO: question about shelf life]", answer: "[TODO: answer about shelf life]" },
    { question: "[TODO: question about payment]", answer: "[TODO: answer about payment]" },
  ],
};

export const orderForm = {
  heading: "Create an unforgettable moment right now",
  description: "Place your order and we'll make sure your gift is perfect.",
  image: { src: import.meta.env.BASE_URL + "images/order.webp", width: 480, height: 560, alt: "Gift set prepared for delivery" },
  fields: {
    name: { label: "Your name", error: "Please enter your name" },
    phone: { label: "Phone", placeholder: "+7 (___) ___-__-__", error: "Please enter your full phone number" },
    // PRD marks the empty option only by the field label.
    set: { label: "Gift set", emptyOption: "Gift set" },
    consent: { label: "I agree to the Privacy Policy", linkText: "Privacy Policy", href: "/privacy", error: "Please accept the Privacy Policy" },
  },
  submitLabel: "Continue to order",
  sendingLabel: "Sending…",
  successMessage: "Thank you! We'll contact you soon.",
  errorMessage: "Couldn't send your request. Please try again.",
};

export const footer = {
  addressLabel: "Store address",
  // TODO: replace with real data before release (PRD 4.9).
  address: "55 Vosstaniya St., Saint Petersburg",
  hoursLabel: "Opening hours",
  hours: "Daily, 9:00 AM to 10:00 PM",
  phone: "+7 999 666-67-67",
  phoneHref: "tel:+79996666767",
};
