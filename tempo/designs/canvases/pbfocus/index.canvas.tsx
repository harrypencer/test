import type { TempoPage, TempoStoryboard } from "tempo-sdk";
import { DayPlanner } from "./DayPlanner";
import { CommunicationsDashboard } from "./CommunicationsDashboard";
import { DoubleElimination } from "./DoubleElimination";
import { AdminDashboard } from "./AdminDashboard";
import { PlayerRegistration } from "./PlayerRegistration";

const page: TempoPage = {
  name: "PBFocus",
};

export default page;

export const DayPlannerScreen: TempoStoryboard = {
  name: "Day Planner - Court Scheduling",
  render: () => <DayPlanner />,
  layout: { x: 1365, y: -1352, width: 1758, height: 1140 },
};

export const CommunicationsScreen: TempoStoryboard = {
  name: "Communications Dashboard",
  render: () => <CommunicationsDashboard />,
  layout: { x: 74, y: -246, width: 1400, height: 907 },
};

export const DoubleEliminationScreen: TempoStoryboard = {
  name: "Double Elimination Bracket",
  render: () => <DoubleElimination />,
  layout: { x: 1280, y: 845, width: 1947, height: 1393 },
};

export const AdminDashboardScreen: TempoStoryboard = {
  name: "Admin Dashboard - Redesigned",
  render: () => <AdminDashboard />,
  layout: { x: 2017, y: 2221, width: 1400, height: 982 },
};

export const PlayerRegistrationScreen: TempoStoryboard = {
  name: "Player Registration - Partner Selection Fix",
  render: () => <PlayerRegistration />,
  layout: { x: -176, y: 1824, width: 800, height: 1137 },
};

