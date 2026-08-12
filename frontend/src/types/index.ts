export interface HeroData {
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix: string;
  description: string;
  ctaText: string;
  videoUrl: string;
  backdropWatermark: string;
}

export interface PartnerLogo {
  id: string;
  name: string;
  logoText: string;
}

export interface PartnersData {
  titlePrefix: string;
  titleHighlight: string;
  logos: PartnerLogo[];
}

export interface PillarCard {
  id: string;
  title: string;
  description: string;
}

export interface PillarCategory {
  id: string;
  tabLabel: string;
  number: string;
  title: string;
  description: string;
  ctaText: string;
  cards: PillarCard[];
}

export interface StrategicPillarsData {
  sectionTag: string;
  mainHeading: string;
  subHeading: string;
  categories: PillarCategory[];
}

export interface SpotlightFeatureData {
  brandLogo: string;
  title: string;
  description: string;
  ctaText: string;
  ctaUrl: string;
  imageMockup: string;
}

export interface TechItem {
  name: string;
  category: string;
  icon: string;
  color: string;
}

export interface TechSpectrumData {
  sectionTag: string;
  title: string;
  description: string;
  technologies: TechItem[];
}

export interface FooterLink {
  title: string;
  url: string;
}

export interface SocialLink {
  platform: string;
  url: string;
}

export interface FooterData {
  brand: string;
  copyright: string;
  links: FooterLink[];
  socials: SocialLink[];
}

export interface HomeDataResponse {
  hero: HeroData;
  partners: PartnersData;
  strategicPillars: StrategicPillarsData;
  spotlightFeature: SpotlightFeatureData;
  techSpectrum: TechSpectrumData;
  footer: FooterData;
}
