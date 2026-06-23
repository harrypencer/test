import type { TempoPage, TempoStoryboard } from 'tempo-sdk';
import Dashboard from './Dashboard';
import PatientView from './PatientView';
import FinancingEstimator from './FinancingEstimator';
import IntakeForm from './IntakeForm';
import PMSIntegrations from './PMSIntegrations';

const page: TempoPage = {
  name: "Remy Dental",
};

export default page;

export const DashboardSB: TempoStoryboard = {
  render: () => <Dashboard />,
  name: "Dashboard",
  layout: { x: 231, y: -706, width: 1280, height: 900 },
};

export const PatientViewSB: TempoStoryboard = {
  render: () => <PatientView />,
  name: "Patient View",
  layout: { x: 1855, y: -2136, width: 1554, height: 1098 },
};

export const FinancingEstimatorSB: TempoStoryboard = {
  render: () => <FinancingEstimator />,
  name: "Financing Estimator",
  layout: { x: -1238, y: 1053, width: 1080, height: 1100 },
};

export const IntakeFormSB: TempoStoryboard = {
  render: () => <IntakeForm />,
  name: "Intake Form",
  layout: { x: 553, y: 651, width: 820, height: 1200 },
};

export const PMSIntegrationsSB: TempoStoryboard = {
  render: () => <PMSIntegrations />,
  name: "PMS Integrations",
  layout: { x: 1911, y: -932, width: 1489, height: 1242 },
};
