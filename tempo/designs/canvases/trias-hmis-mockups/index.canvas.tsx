import type { TempoPage, TempoStoryboard } from 'tempo-sdk';
import { LoginScreenA } from './LoginScreenA';
import { LoginScreenB } from './LoginScreenB';
import { DashboardA } from './DashboardA';
import { DashboardB } from './DashboardB';
import { PatientRegistration } from './PatientRegistration';
import { ClinicalVisit } from './ClinicalVisit';
import { AppointmentScheduler } from './AppointmentScheduler';
import { PatientPortal } from './PatientPortal';
import { PatientPortalMobile } from './PatientPortalMobile';
import { LabModule } from './LabModule';
import { PharmacyModule } from './PharmacyModule';
import { FinanceBilling } from './FinanceBilling';
import { BedManagement } from './BedManagement';
import { VoiceAIScribe } from './VoiceAIScribe';
import { UberLogin } from './UberLogin';
import { UberDashboard } from './UberDashboard';
import { UberClinical } from './UberClinical';
import { UberPatientPortal } from './UberPatientPortal';

const page: TempoPage = {
  name: "Trias HMIS Mockups",
};

export default page;

// ==========================================
// ROW 1: LOGIN VARIANTS
// ==========================================

export const LoginA: TempoStoryboard = {
  render: () => <LoginScreenA />,
  name: "Login - Light Split Layout",
  layout: { x: 0, y: 0, width: 1200, height: 700 },
};

export const LoginB: TempoStoryboard = {
  render: () => <LoginScreenB />,
  name: "Login - Dark Minimal",
  layout: { x: 1404, y: -701, width: 1200, height: 700 },
};

// ==========================================
// ROW 2: STAFF DASHBOARD VARIANTS
// ==========================================

export const DashA: TempoStoryboard = {
  render: () => <DashboardA />,
  name: "Staff Dashboard - Light (Full Sidebar)",
  layout: { x: 0, y: 750, width: 1400, height: 900 },
};

export const DashB: TempoStoryboard = {
  render: () => <DashboardB />,
  name: "Staff Dashboard - Dark (Compact Sidebar)",
  layout: { x: 1450, y: 750, width: 1400, height: 900 },
};

// ==========================================
// ROW 3: PATIENT REGISTRATION + CLINICAL VISIT
// ==========================================

export const PatientReg: TempoStoryboard = {
  render: () => <PatientRegistration />,
  name: "Patient Registration (Biometric + Voice)",
  layout: { x: 0, y: 1700, width: 1400, height: 900 },
};

export const Clinical: TempoStoryboard = {
  render: () => <ClinicalVisit />,
  name: "Clinical Visit / EMR",
  layout: { x: 1450, y: 1700, width: 1400, height: 900 },
};

// ==========================================
// ROW 4: APPOINTMENTS + VOICE AI SCRIBE
// ==========================================

export const Appointments: TempoStoryboard = {
  render: () => <AppointmentScheduler />,
  name: "Appointment Scheduler",
  layout: { x: 0, y: 2650, width: 1400, height: 900 },
};

export const VoiceAI: TempoStoryboard = {
  render: () => <VoiceAIScribe />,
  name: "Voice AI Scribe (Ambient Clinical Documentation)",
  layout: { x: 1450, y: 2650, width: 1400, height: 900 },
};

// ==========================================
// ROW 5: PATIENT PORTAL (WEB + MOBILE)
// ==========================================

export const Portal: TempoStoryboard = {
  render: () => <PatientPortal />,
  name: "Patient Portal - Web (Webaccess)",
  layout: { x: 0, y: 3600, width: 1200, height: 800 },
};

export const PortalMobile: TempoStoryboard = {
  render: () => <PatientPortalMobile />,
  name: "Patient Portal - Mobile (React Native)",
  layout: { x: 1250, y: 3600, width: 500, height: 900 },
};

// ==========================================
// ROW 6: LAB + PHARMACY
// ==========================================

export const Lab: TempoStoryboard = {
  render: () => <LabModule />,
  name: "Laboratory Module",
  layout: { x: 0, y: 4550, width: 1400, height: 850 },
};

export const Pharmacy: TempoStoryboard = {
  render: () => <PharmacyModule />,
  name: "Pharmacy Module",
  layout: { x: 1450, y: 4550, width: 1400, height: 850 },
};

// ==========================================
// ROW 7: FINANCE + BED MANAGEMENT
// ==========================================

export const Finance: TempoStoryboard = {
  render: () => <FinanceBilling />,
  name: "Finance & Billing",
  layout: { x: 0, y: 5450, width: 1400, height: 850 },
};

export const Beds: TempoStoryboard = {
  render: () => <BedManagement />,
  name: "Bed Management",
  layout: { x: 1450, y: 5450, width: 1400, height: 850 },
};

// ==========================================
// ROW 8: UBER-STYLE ITERATION
// ==========================================

export const UberLoginScreen: TempoStoryboard = {
  render: () => <UberLogin />,
  name: "Uber Style - Login",
  layout: { x: -184, y: 6385, width: 1307, height: 635 },
};

export const UberDash: TempoStoryboard = {
  render: () => <UberDashboard />,
  name: "Uber Style - Staff Dashboard",
  layout: { x: 1250, y: 6350, width: 1400, height: 900 },
};

export const UberClinicalVisit: TempoStoryboard = {
  render: () => <UberClinical />,
  name: "Uber Style - Clinical Visit / EMR",
  layout: { x: -389, y: 7208, width: 1400, height: 900 },
};

export const UberPortal: TempoStoryboard = {
  render: () => <UberPatientPortal />,
  name: "Uber Style - Patient Portal (Mobile)",
  layout: { x: 1817, y: 7042, width: 500, height: 900 },
};
