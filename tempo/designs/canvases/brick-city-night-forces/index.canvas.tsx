import type { TempoPage, TempoStoryboard, TempoRouteStoryboard } from 'tempo-sdk';
import Admindashboardoperator from './AdminDashboardOperator';
import Admindashboardtactical from './AdminDashboardTactical';
import Alertsfeedoperator from './AlertsFeedOperator';
import Alertsfeedtactical from './AlertsFeedTactical';
import Chasedashboardoperator from './ChaseDashboardOperator';
import Chasedashboardtactical from './ChaseDashboardTactical';
import Modeswitcheroperator from './ModeSwitcherOperator';
import Modeswitchertactical from './ModeSwitcherTactical';
import Reportconfirmoperator from './ReportConfirmOperator';
import Reportconfirmtactical from './ReportConfirmTactical';
import Stadiummodebroadcast from './StadiumModeBroadcast';
import Stadiummodeoperator from './StadiumModeOperator';

const page: TempoPage = {
  name: "Brick City Night Forces",
};

export default page;

export const ChaseDashboardTactical: TempoStoryboard = {
  render: () => <Chasedashboardtactical />,
  name: "Chase Dashboard — Tactical",
  layout: { x: 0, y: 0, width: 390, height: 844 },
};

export const ChaseDashboardOperator: TempoStoryboard = {
  render: () => <Chasedashboardoperator />,
  name: "Chase Dashboard — Operator",
  layout: { x: 440, y: 0, width: 390, height: 844 },
};

export const ReportConfirmTactical: TempoStoryboard = {
  render: () => <Reportconfirmtactical />,
  name: "Report Confirm — Tactical",
  layout: { x: 880, y: 0, width: 390, height: 844 },
};

export const ReportConfirmOperator: TempoStoryboard = {
  render: () => <Reportconfirmoperator />,
  name: "Report Confirm — Operator",
  layout: { x: 1320, y: 0, width: 390, height: 844 },
};

export const StadiumModeBroadcast: TempoStoryboard = {
  render: () => <Stadiummodebroadcast />,
  name: "Stadium Mode — Broadcast",
  layout: { x: 1760, y: 0, width: 390, height: 844 },
};

export const StadiumModeOperator: TempoStoryboard = {
  render: () => <Stadiummodeoperator />,
  name: "Stadium Mode — Operator",
  layout: { x: 2200, y: 0, width: 390, height: 844 },
};

export const ModeSwitcherTactical: TempoStoryboard = {
  render: () => <Modeswitchertactical />,
  name: "Mode Switcher — Tactical",
  layout: { x: 0, y: 894, width: 390, height: 844 },
};

export const ModeSwitcherOperator: TempoStoryboard = {
  render: () => <Modeswitcheroperator />,
  name: "Mode Switcher — Operator",
  layout: { x: 0, y: 1788, width: 390, height: 844 },
};

export const AlertsFeedTactical: TempoStoryboard = {
  render: () => <Alertsfeedtactical />,
  name: "Alerts Feed — Tactical",
  layout: { x: 0, y: 2682, width: 390, height: 844 },
};

export const AlertsFeedOperator: TempoStoryboard = {
  render: () => <Alertsfeedoperator />,
  name: "Alerts Feed — Operator",
  layout: { x: 0, y: 3576, width: 390, height: 844 },
};

export const AdminDashboardTactical: TempoStoryboard = {
  render: () => <Admindashboardtactical />,
  name: "Admin Dashboard — Tactical",
  layout: { x: 0, y: 4470, width: 1280, height: 820 },
};

export const AdminDashboardOperator: TempoStoryboard = {
  render: () => <Admindashboardoperator />,
  name: "Admin Dashboard — Operator",
  layout: { x: 0, y: 5340, width: 1280, height: 820 },
};
