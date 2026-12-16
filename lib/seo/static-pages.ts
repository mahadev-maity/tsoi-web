import { HOME_SEO_FAQS } from "@/lib/seo/data/home-faqs";
import type { SeoPageId, ISeoPageInput } from "@/lib/seo/types";

const STATIC_SEO_PAGES: Record<SeoPageId, ISeoPageInput> = {
  home: {
    pageKey: "home",
    path: "/",
    title: "Home",
    description:
      "At TSOI, we believe every journey deserves comfort, safety, and reliability. Book chauffeur-driven outstation trips, local rentals, airport transfers, and packages.",
    indexable: true,
    openGraph: {
      title: "Home",
      description:
        "Chauffeur-driven car rental across India for outstation trips, local rentals, airport transfers, and packages.",
    },
    onPage: {
      h1: "TSOI — Chauffeur-driven car rental across India",
    },
    jsonLd: {
      faqs: HOME_SEO_FAQS,
    },
  },
  "vehicle-listing": {
    pageKey: "vehicle-listing",
    path: "/vehicle-listing",
    title: "Vehicle Listing",
    description: "Available vehicles for your TSOI booking search.",
    indexable: true,
    openGraph: {
      title: "Vehicle Listing",
      description: "Available vehicles for your TSOI booking search.",
    },
    jsonLd: {
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Vehicle Listing", path: "/vehicle-listing" },
      ],
    },
  },
  "package-listing": {
    pageKey: "package-listing",
    path: "/package-listing",
    title: "Package Listing",
    description: "Travel packages for your TSOI booking search.",
    indexable: true,
    openGraph: {
      title: "Package Listing",
      description: "Travel packages for your TSOI booking search.",
    },
    jsonLd: {
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Package Listing", path: "/package-listing" },
      ],
    },
  },
  "about-us": {
    pageKey: "about-us",
    path: "/about-us",
    title: "About Us",
    description: "Our vision is to become India's leading Travel-Tech Company",
    indexable: true,
    openGraph: {
      title: "About Us",
      description:
        "Our vision is to become India's leading Travel-Tech Company",
      image: "/images/blog/blog-banner.png",
      imageAlt: "About TSOIs",
    },
    jsonLd: {
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "About Us", path: "/about-us" },
      ],
    },
  },
  "privacy-policy": {
    pageKey: "privacy-policy",
    path: "/privacy-policy",
    title: "Privacy Policy",
    description:
      "Your privacy matters. See how we keep your information secure.",
    indexable: true,
    openGraph: {
      title: "Privacy Policy",
      description:
        "Your privacy matters. See how we keep your information secure.",
      image: "/images/terms-privacy-banner.png",
      imageAlt: "Privacy Policy Banner",
    },
    jsonLd: {
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Privacy Policy", path: "/privacy-policy" },
      ],
    },
  },
  "terms-conditions": {
    pageKey: "terms-conditions",
    path: "/terms-conditions",
    title: "Terms & Conditions",
    description: "Everything you need to know about using our services.",
    indexable: true,
    openGraph: {
      title: "Terms & Conditions",
      description: "Everything you need to know about using our services.",
      image: "/images/terms-privacy-banner.png",
      imageAlt: "Terms Conditions Banner",
    },
    jsonLd: {
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Terms & Conditions", path: "/terms-conditions" },
      ],
    },
  },
  blog: {
    pageKey: "blog",
    path: "/blog",
    title: "Blog",
    description: "Delightful experience at your fingertips",
    indexable: true,
    openGraph: {
      title: "Blog",
      description: "Delightful experience at your fingertips",
      image: "/images/blog/blog-banner.png",
      imageAlt: "Blog Banner",
    },
    jsonLd: {
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
      ],
    },
  },
  "blog-details": {
    pageKey: "blog-details",
    path: "/blog-details",
    title:
      "Keep the Adventure Rolling: The Art of Maintaining Your Luxury Caravan",
    description:
      "Buying a luxury caravan is an investment in freedom. Guidance on maintaining a luxury caravan.",
    indexable: true,
    openGraph: {
      title:
        "Keep the Adventure Rolling: The Art of Maintaining Your Luxury Caravan",
      description:
        "Buying a luxury caravan is an investment in freedom. Guidance on maintaining a luxury caravan.",
      image: "/images/blog-details/details-photo.png",
      imageAlt: "Blog Details Banner",
    },
    jsonLd: {
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
        { name: "Article", path: "/blog-details" },
      ],
      article: {
        headline:
          "Keep the Adventure Rolling: The Art of Maintaining Your Luxury Caravan",
        image: "/images/blog-details/details-photo.png",
      },
    },
  },
  checkout: {
    pageKey: "checkout",
    path: "/checkout",
    title: "Checkout",
    description: "Complete your TSOI booking.",
    indexable: false,
  },
  "booking-confirmation": {
    pageKey: "booking-confirmation",
    path: "/booking-confirmation",
    title: "Booking Confirmation!",
    description: "Your TSOI booking confirmation.",
    indexable: false,
  },
  "payment-result": {
    pageKey: "payment-result",
    path: "/payment-result",
    title: "Payment Status",
    description: "HDFC SmartGateway payment return for your TSOI booking.",
    indexable: false,
  },
  "deep-link": {
    pageKey: "deep-link",
    path: "/deep-link",
    title: "Open Shared Booking",
    description: "Opening your shared TSOI booking link.",
    indexable: false,
  },
  redirects: {
    pageKey: "redirects",
    path: "/redirects",
    title: "Redirecting",
    description: "You will be redirected shortly.",
    indexable: false,
  },
  "share-booking": {
    pageKey: "share-booking",
    path: "/share-booking",
    title: "Shared Booking",
    description: "View a shared TSOI booking.",
    indexable: false,
  },
  "booking-details": {
    pageKey: "booking-details",
    path: "/booking-details",
    title: "Booking Details",
    description:
      "View your TSOI booking, payments, expenses, and driver reports.",
    indexable: false,
  },
  "vehicle-review-booking": {
    pageKey: "vehicle-review-booking",
    path: "/vehicle-review-booking",
    title: "Vehicle Review Booking",
    description: "Review your vehicle booking details.",
    indexable: false,
  },
  "package-review-booking": {
    pageKey: "package-review-booking",
    path: "/package-review-booking",
    title: "Package Review Booking",
    description: "Review your package booking details.",
    indexable: false,
  },
  account: {
    pageKey: "account",
    path: "/account",
    title: "Account",
    description: "Manage your TSOI profile and bookings.",
    indexable: false,
  },
  forbidden: {
    pageKey: "forbidden",
    path: "/forbidden",
    title: "Access Forbidden",
    description: "You do not have permission to access this page.",
    indexable: false,
  },
  "not-found": {
    pageKey: "not-found",
    path: "/not-found",
    title: "Page Not Found",
    description: "The page you are looking for could not be found.",
    indexable: false,
  },
  login: {
    pageKey: "login",
    path: "/login",
    title: "Page Not Found",
    description: "The page you are looking for could not be found.",
    indexable: false,
  },
};

export function getStaticSeoPage(pageId: SeoPageId): ISeoPageInput {
  return STATIC_SEO_PAGES[pageId];
}

export function mergeSeoPageInput(
  base: ISeoPageInput,
  patch?: Partial<ISeoPageInput>,
): ISeoPageInput {
  if (!patch) {
    return base;
  }

  return {
    ...base,
    ...patch,
    openGraph: patch.openGraph
      ? { ...base.openGraph, ...patch.openGraph }
      : base.openGraph,
    jsonLd: patch.jsonLd ? { ...base.jsonLd, ...patch.jsonLd } : base.jsonLd,
    organization: patch.organization
      ? { ...base.organization, ...patch.organization }
      : base.organization,
    onPage: patch.onPage ? { ...base.onPage, ...patch.onPage } : base.onPage,
  };
}
