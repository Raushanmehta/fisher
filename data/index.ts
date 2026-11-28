import siteData from "@/data/site.json";

// ── Root Schema Types ──
export type RawSiteData = typeof siteData;
export type FisherSchema = typeof siteData.Fisher;
export type FisherSections = FisherSchema["sections"];
export type FisherTemplateComponents = FisherSchema["templateComponents"];

// Backward compatibility types
export type QuickTechSchema = FisherSchema;
export type QuickTechSections = FisherSections;
export type QuickTechTemplateComponents = FisherTemplateComponents;

export type ServicesSchema = FisherSchema;
export type ServicesSections = FisherSections;
export type ServicesTemplateComponents = FisherTemplateComponents;

// ── Universal SectionProps Interface ──
export interface SectionProps<T = unknown> {
  data?: T;
  className?: string;
  contentClassName?: string;
  variant?: string;
  isEditable?: boolean;
  onUpdate?: (newData: Partial<T>) => void;
}

// ── Strongly Typed Section Variant Data Models ──
export type FisherNavbarData = FisherSections["navbar"]["variants"]["FisherNavbar1"];
export type FisherFooterData = FisherSections["footer"]["variants"]["FisherFooter1"];
export type FisherHeroData = FisherSections["hero"]["variants"]["FisherHero1"];
export type FisherAboutData = FisherSections["about"]["variants"]["FisherAbout1"];
export type FisherServiceData = FisherSections["service"]["variants"]["FisherService1"];
export type FisherWhyChooseUsData = FisherSections["whyChooseUs"]["variants"]["FisherWhyChooseUs1"];
export type FisherTestimonialData = FisherSections["testimonial"]["variants"]["FisherTestimonial1"];
export type FisherContactData = FisherSections["contact"]["variants"]["FisherContact1"];
export type FisherCtaData = FisherSections["cta"]["variants"]["FisherCta1"];

// Backward compatibility aliases
export type QuickTechNavbarData = FisherNavbarData;
export type QuickTechFooterData = FisherFooterData;
export type QuickTechHeroData = FisherHeroData;
export type QuickTechAboutData = FisherAboutData;
export type QuickTechServiceData = FisherServiceData;
export type QuickTechWhyChooseUsData = FisherWhyChooseUsData;
export type QuickTechTestimonialData = FisherTestimonialData;
export type QuickTechContactData = FisherContactData;
export type QuickTechCtaData = FisherCtaData;

// ── Inferred Sub-item Data Models ──
export type NavItem = FisherNavbarData["navLinks"][0];
export type ServiceItem = FisherServiceData["items"][0];
export type TestimonialItem = FisherTestimonialData["items"][0];
export type WhyChooseUsBadge = FisherWhyChooseUsData["badges"][0];

// ── Convenience Aliases ──
export type NavbarData = FisherNavbarData;
export type FooterData = FisherFooterData;
export type HeroData = FisherHeroData;
export type AboutData = FisherAboutData;
export type ServiceData = FisherServiceData;
export type ServicesData = FisherServiceData;
export type WhyChooseUsData = FisherWhyChooseUsData;
export type TestimonialData = FisherTestimonialData;
export type TestimonialsData = FisherTestimonialData;
export type ContactData = FisherContactData;
export type CtaData = FisherCtaData;

// ── Default Site Data (Unified Schema Node Map) ──
const root = (siteData as any).Fisher || (siteData as any).QuickTech;
const sec = root.sections;

export const site = {
  navbar: sec.navbar.variants.FisherNavbar1,
  footer: sec.footer.variants.FisherFooter1,
  hero: sec.hero.variants.FisherHero1,
  about: sec.about.variants.FisherAbout1,
  service: sec.service.variants.FisherService1,
  services: sec.service.variants.FisherService1,
  whyChooseUs: sec.whyChooseUs.variants.FisherWhyChooseUs1,
  testimonial: sec.testimonial.variants.FisherTestimonial1,
  testimonials: sec.testimonial.variants.FisherTestimonial1,
  contact: sec.contact.variants.FisherContact1,
  cta: sec.cta.variants.FisherCta1,

  // Compatibility & Legacy Keys
  navbarData: sec.navbar.variants.FisherNavbar1,
  footerData: sec.footer.variants.FisherFooter1,
  heroData: sec.hero.variants.FisherHero1,
  aboutData: sec.about.variants.FisherAbout1,
  serviceData: sec.service.variants.FisherService1,
  servicesData: sec.service.variants.FisherService1,
  whyChooseUsData: sec.whyChooseUs.variants.FisherWhyChooseUs1,
  testimonialData: sec.testimonial.variants.FisherTestimonial1,
  testimonialsData: sec.testimonial.variants.FisherTestimonial1,
  contactData: sec.contact.variants.FisherContact1,
  ctaData: sec.cta.variants.FisherCta1,

  // Root References
  Fisher: siteData.Fisher,
  QuickTech: siteData.Fisher,
  Services: siteData.Fisher,
};

export const siteMap = site;
export type SiteData = typeof site;
export default siteData;
