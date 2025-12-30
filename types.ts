
export interface UserProfile {
  referrer: string;
  searchQuery: string;
  deviceType: 'Desktop' | 'Mobile' | 'Tablet';
  location: string;
  country: string;
  persona: string;
  theme: 'light' | 'dark';
}

export interface Feature {
  title: string;
  description: string;
  iconName: 'Zap' | 'Shield' | 'Users' | 'BarChart' | 'Globe' | 'Cpu';
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export interface GeneratedContent {
  headline: string;
  subheadline: string;
  ctaText: string;
  heroImagePrompt: string;
  features: Feature[];
  testimonial: Testimonial;
  colorTheme: 'blue' | 'purple' | 'emerald' | 'rose' | 'amber';
  pricingHighlight: string;
  socialProofLabel: string;
  complianceLabel: string;
}

export const INITIAL_PROFILE: UserProfile = {
  referrer: 'google.com',
  searchQuery: 'best productivity tool for remote teams',
  deviceType: 'Desktop',
  location: 'San Francisco, CA',
  country: 'United States',
  persona: 'Team Lead',
  theme: 'dark'
};
