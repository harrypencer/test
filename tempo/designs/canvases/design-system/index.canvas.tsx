import type { TempoPage, TempoStoryboard } from 'tempo-sdk';
import { ColorPalettes } from './ColorPalettes';
import { Typography } from './Typography';
import { Buttons } from './Buttons';
import { Cards } from './Cards';
import { Navigation } from './Navigation';
import { StatusIndicators } from './StatusIndicators';
import { FormInputs } from './FormInputs';
import { DataDisplay } from './DataDisplay';

const page: TempoPage = {
  name: "Design System",
};

export default page;

// ==========================================
// ROW 1: FOUNDATIONS
// ==========================================

export const Colors: TempoStoryboard = {
  render: () => <ColorPalettes />,
  name: "Color Palettes",
  layout: { x: -383, y: 460, width: 1400, height: 900 },
};

export const Type: TempoStoryboard = {
  render: () => <Typography />,
  name: "Typography",
  layout: { x: 1450, y: 0, width: 1400, height: 1200 },
};

// ==========================================
// ROW 2: COMPONENTS
// ==========================================

export const ButtonStyles: TempoStoryboard = {
  render: () => <Buttons />,
  name: "Buttons",
  layout: { x: 0, y: 1250, width: 1400, height: 900 },
};

export const CardPatterns: TempoStoryboard = {
  render: () => <Cards />,
  name: "Cards",
  layout: { x: 2362, y: 1266, width: 1400, height: 1400 },
};

// ==========================================
// ROW 3: NAVIGATION
// ==========================================

export const Nav: TempoStoryboard = {
  render: () => <Navigation />,
  name: "Navigation",
  layout: { x: -730, y: 2212, width: 1400, height: 1200 },
};

export const Status: TempoStoryboard = {
  render: () => <StatusIndicators />,
  name: "Status & Indicators",
  layout: { x: 2264, y: 2733, width: 1400, height: 1100 },
};

// ==========================================
// ROW 4: INPUTS & DATA
// ==========================================

export const Forms: TempoStoryboard = {
  render: () => <FormInputs />,
  name: "Form Inputs & Spacing",
  layout: { x: 0, y: 3950, width: 1400, height: 1000 },
};

export const Data: TempoStoryboard = {
  render: () => <DataDisplay />,
  name: "Data Display",
  layout: { x: 1450, y: 3950, width: 1400, height: 1200 },
};
