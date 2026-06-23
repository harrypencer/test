import type { TempoPage, TempoStoryboard } from 'tempo-sdk';
import '@/styles.css';
import App from '@/App';
import { CTA } from '@/components/CTA';
import { Features } from '@/components/Features';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/Hero';
import { Navbar } from '@/components/Navbar';
import { Pricing } from '@/components/Pricing';
import { Testimonials } from '@/components/Testimonials';
import Storyboard4Component from "./Storyboard4";

const page: TempoPage = {
  name: "Landing Page",
};

export default page;

export const FullPage: TempoStoryboard = {
  render: () => <App />,
  name: "Full Landing Page",
  layout: { x: 0, y: 0, width: 1440, height: 900 },
};

export const MobileFullPage: TempoStoryboard = {
  render: () => <App />,
  name: "Mobile · Full Page",
  layout: { x: -500, y: 0, width: 390, height: 2400 },
};

export const MobileHero: TempoStoryboard = {
  render: () => <Hero />,
  name: "Mobile · Hero",
  layout: { x: -500, y: 2450, width: 390, height: 580 },
};

export const MobileFeatures: TempoStoryboard = {
  render: () => <Features />,
  name: "Mobile · Features",
  layout: { x: -500, y: 3080, width: 390, height: 900 },
};

export const MobileCTA: TempoStoryboard = {
  render: () => <CTA />,
  name: "Mobile · CTA",
  layout: { x: -500, y: 4030, width: 390, height: 480 },
};

export const NavbarSection: TempoStoryboard = {
  render: () => <Navbar />,
  name: "Navbar",
  layout: { x: 1490, y: 0, width: 1440, height: 80 },
};

export const HeroSection: TempoStoryboard = {
  render: () => <Hero />,
  name: "Hero",
  layout: { x: 0, y: 950, width: 1440, height: 500 },
};

export const FeaturesSection: TempoStoryboard = {
  render: () => <Features />,
  name: "Features",
  layout: { x: 0, y: 1500, width: 1440, height: 600 },
};

export const PricingSection: TempoStoryboard = {
  render: () => <Pricing />,
  name: "Pricing",
  layout: { x: 0, y: 2150, width: 1440, height: 600 },
};

export const TestimonialsSection: TempoStoryboard = {
  render: () => <Testimonials />,
  name: "Testimonials",
  layout: { x: 0, y: 2800, width: 1440, height: 400 },
};

export const CTASection: TempoStoryboard = {
  render: () => <CTA />,
  name: "CTA",
  layout: { x: 0, y: 3250, width: 1440, height: 350 },
};

export const FooterSection: TempoStoryboard = {
  render: () => <Footer />,
  name: "Footer",
  layout: { x: 0, y: 3650, width: 1440, height: 300 },
};

export const Storyboard4: TempoStoryboard = {
  render: () => <Storyboard4Component />,
  layout: { x: 1943, y: 718, width: 939, height: 597, intrinsicSizing: "root-element" },
};
