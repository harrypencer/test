import type { TempoPage, TempoStoryboard } from "tempo-sdk";
import HeroOption1 from "./HeroOption1";
import HeroOption2 from "./HeroOption2";
import HeroOption3 from "./HeroOption3";
import ServicesPage from "./ServicesPage";
import ContactPage from "./ContactPage";
import Storyboard1Component from "./Storyboard1";

const page: TempoPage = {
  name: "Coventry Security",
};

export default page;

export const HeroDarkOption: TempoStoryboard = {
  name: "Option 1 - Dark & Bold",
  render: () => <HeroOption1 />,
  layout: { x: 0, y: 0, width: 1400, height: 900 },
};

export const HeroSplitOption: TempoStoryboard = {
  name: "Option 2 - Sky Blue Nav + Diagonal Split",
  render: () => <HeroOption2 />,
  layout: { x: 1450, y: 0, width: 1400, height: 900 },
};

export const HeroCardOption: TempoStoryboard = {
  name: "Option 3 - Light BG + Card Hero",
  render: () => <HeroOption3 />,
  layout: { x: 0, y: 950, width: 1400, height: 900 },
};

export const ServicesView: TempoStoryboard = {
  name: "Services Page",
  render: () => <ServicesPage />,
  layout: { x: 1450, y: 950, width: 1400, height: 1000 },
};

export const ContactView: TempoStoryboard = {
  name: "Contact / Quote Page",
  render: () => <ContactPage />,
  layout: { x: 0, y: 1900, width: 1400, height: 900 },
};

export const Storyboard1: TempoStoryboard = {
  render: () => <Storyboard1Component />,
  layout: { x: 1890, y: 2213, width: 881, height: 603, intrinsicSizing: "root-element" },
};
