import type { CtaLink } from "@/types";
import { siteConfig } from "./site";

/**
 * Content for the Hero section. Kept separate from `site.ts` since this
 * is presentation copy specific to the homepage, not app-wide metadata.
 */
export const heroContent = {
  intro: "Hi, I'm",
  name: "Utsav Chauhan",
  location: "Delhi, India",
  titleLines: ["Mathematics & Computing Undergraduate | Machine Learning Enthusiast"],
  description:
    "Curious about how technology can solve real problems, I work at the intersection of Machine Learning and Generative AI. From building predictive models to developing RAG-based applications, I enjoy taking ideas beyond theory and turning them into something people can actually use. ",
  primaryCta: { label: "View Projects", href: "/#work" } satisfies CtaLink,
  secondaryCta: { label: "Download Resume", href: "" } satisfies CtaLink,
};
