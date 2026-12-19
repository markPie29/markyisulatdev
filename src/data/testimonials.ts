import type { TestimonialItem } from "@/types/portfolio";
import { CREATIVE_PORTFOLIO } from "@/data/profile";

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "doze-beauty-lounge",
    index: "01",
    name: "Hajie Alejandro",
    company: "Doze Beauty Lounge",
    roleOrContext: "Client · Antipolo City",
    serviceTag: "WEB APP & BOOKING CMS",
    quote:
      "Having an automated booking website completely changed how we handle appointments. Clients book treatments seamlessly online, and our team can manage packages anytime without friction.",
    projectSlug: "doze-beauty-lounge",
    projectTitle: "Doze Beauty Lounge",
    deliveredScope: "Automated Self-Service Booking, Dynamic Package CMS & Admin Dashboard",
    previewImage: "/assets/projects/real-projects/doze-beauty-lounge/cover.png",
    previewAlt: "Doze Beauty Lounge booking and web platform preview",
  },
  {
    id: "higher-than-limits",
    index: "02",
    name: "Humphrey Lacambra",
    company: "Higher than Limits",
    roleOrContext: "Client · Clothing Brand",
    serviceTag: "APPAREL & GRAPHIC DESIGN",
    quote:
      "Good Day sir! I'd like to say thank you for the opportunity to work with you. You were able to bring my ideas and even my rough sketches to life exactly how I envisioned them. Super bilis kausap, easy to work with, and very professional throughout the process. Highly recommended!",
    externalUrl: CREATIVE_PORTFOLIO.workUrl,
    externalLabel: "View on Creative Portfolio",
    projectTitle: "Higher than Limits",
    deliveredScope: "Custom Cultural Streetwear & Apparel Graphic Illustrations",
    previewImage: "/assets/projects/multimedia-design/higher-than-limits/cover.png",
    previewAlt: "Higher than Limits apparel graphic design preview",
  },
  {
    id: "hope-for-angels",
    index: "03",
    name: "Novy Marquez",
    company: "Hope for Angels",
    roleOrContext: "Collaborator · Leah Borbon Shelter Campaign",
    serviceTag: "BRAND IDENTITY & REBRANDING",
    quote:
      "Thanks ... The logo collaboration we did for Leah Borbon's Hope For Angels Shelter was way too fast finished. It's a wrap!",
    externalUrl: CREATIVE_PORTFOLIO.workUrl,
    externalLabel: "View on Creative Portfolio",
    projectTitle: "Hope for Angels by Leah Borbon",
    deliveredScope: "Complete Shelter Rebrand, Identity System & Fundraising Shirt Concepts",
    previewImage: "/assets/projects/multimedia-design/hope-for-angels/cover.png",
    previewAlt: "Hope for Angels rebrand and shirt concepts preview",
  },
];
