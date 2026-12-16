export type Update = {
  id: string;
  date: string; // e.g. "December 2026"
  title: string;
  summary: string;
  points: string[];
  tags: string[];
  images: { src: string; caption: string }[];
  link?: { href: string; label: string };
};

export const updates: Update[] = [
  {
    id: "everwear",
    date: "December 2026",
    title: "Shipped Everwear — a full-stack D2C commerce platform",
    summary:
      "My latest build: a multi-region fashion store for India and Europe, from catalog and checkout to warehouse dispatch, in a single Turborepo monorepo.",
    points: [
      "Next.js 16 + React 19 storefront with INR/EUR region and currency routing, faceted search and typeahead",
      "Express 5 + MongoDB API with multi-document transactions, stock reservation, coupons and webhooks",
      "Razorpay, Stripe and cash-on-delivery payments",
      "One operations portal for admin, warehouse floor, delivery riders and Seller Hub",
    ],
    tags: ["Next.js 16", "React 19", "Node.js", "MongoDB", "Turborepo", "Docker"],
    images: [
      { src: "/projects/everwear/home.webp", caption: "Storefront home" },
      { src: "/projects/everwear/product.webp", caption: "Product page" },
      { src: "/projects/everwear/ops-login.webp", caption: "Operations portal" },
    ],
    link: { href: "#projects", label: "See project details" },
  },
];
