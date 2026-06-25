import type { TempoPage, TempoStoryboard, TempoRouteStoryboard } from 'tempo-sdk';
import Admindashboardmodern from './AdminDashboardModern';
import Admindashboardoperator from './AdminDashboardOperator';
import Floormapmodern from './FloorMapModern';
import Floormapoperator from './FloorMapOperator';
import Foodmodern from './FoodModern';
import Foodoperator from './FoodOperator';
import Machinedetailmodern from './MachineDetailModern';
import Machinedetailoperator from './MachineDetailOperator';
import Searchmodern from './SearchModern';
import Searchoperator from './SearchOperator';
import Settingsmodern from './SettingsModern';
import Settingsoperator from './SettingsOperator';

const page: TempoPage = {
  name: "Casino Floor Navigator",
};

export default page;

export const FloorMapModern: TempoStoryboard = {
  render: () => <Floormapmodern />,
  name: "Floor Map · Modern",
  layout: { x: 0, y: 0, width: 390, height: 844 },
};

export const FloorMapOperator: TempoStoryboard = {
  render: () => <Floormapoperator />,
  name: "Floor Map · Operator",
  layout: { x: 440, y: 0, width: 390, height: 844 },
};

export const SearchModern: TempoStoryboard = {
  render: () => <Searchmodern />,
  name: "Search · Modern",
  layout: { x: 880, y: 0, width: 390, height: 844 },
};

export const SearchOperator: TempoStoryboard = {
  render: () => <Searchoperator />,
  name: "Search · Operator",
  layout: { x: 1320, y: 0, width: 390, height: 844 },
};

export const MachineDetailModern: TempoStoryboard = {
  render: () => <Machinedetailmodern />,
  name: "Machine Detail · Modern",
  layout: { x: 1760, y: 0, width: 390, height: 844 },
};

export const MachineDetailOperator: TempoStoryboard = {
  render: () => <Machinedetailoperator />,
  name: "Machine Detail · Operator",
  layout: { x: 2200, y: 0, width: 390, height: 844 },
};

export const FoodModern: TempoStoryboard = {
  render: () => <Foodmodern />,
  name: "Food · Modern",
  layout: { x: 0, y: 894, width: 390, height: 844 },
};

export const FoodOperator: TempoStoryboard = {
  render: () => <Foodoperator />,
  name: "Food · Operator",
  layout: { x: 0, y: 1788, width: 390, height: 844 },
};

export const SettingsModern: TempoStoryboard = {
  render: () => <Settingsmodern />,
  name: "Settings · Modern",
  layout: { x: 0, y: 2682, width: 390, height: 844 },
};

export const SettingsOperator: TempoStoryboard = {
  render: () => <Settingsoperator />,
  name: "Settings · Operator",
  layout: { x: 0, y: 3576, width: 390, height: 844 },
};

export const AdminDashboardModern: TempoStoryboard = {
  render: () => <Admindashboardmodern />,
  name: "Admin · Modern",
  layout: { x: 0, y: 4470, width: 1280, height: 820 },
};

export const AdminDashboardOperator: TempoStoryboard = {
  render: () => <Admindashboardoperator />,
  name: "Admin · Operator",
  layout: { x: 0, y: 5340, width: 1280, height: 820 },
};
