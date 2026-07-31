export type SeverityLevel = "CRITICAL" | "HIGH" | "MODERATE" | "LOW";
export type IncidentStatus = "DISPATCHED" | "EN_ROUTE" | "ON_SCENE" | "RESOLVED";

export interface IncidentTimelineItem {
  time: string;
  title: string;
  description: string;
  completed: boolean;
}

export interface Incident {
  id: string;
  gps: string;
  roadName: string;
  time: string;
  sensorTriggered: string;
  gateway: string;
  severity: SeverityLevel;
  status: IncidentStatus;
  assignedAmbulance: string;
  assignedHospital: string;
  distance: string;
  responseTime: string;
  policeStatus: string;
  timeline: IncidentTimelineItem[];
  images: string[];
  notes: string;
  lat: number;
  lng: number;
  impactVelocity?: string;
  angle?: string;
}

export interface HardwareComponent {
  id: string;
  name: string;
  category: "Processor" | "Navigation" | "Wireless" | "Sensor" | "Power" | "Enclosure";
  description: string;
  specs: string[];
  price: string;
  iconName: string;
}

export interface ArchitectureBlock {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  protocol: string;
  powerConsumption: string;
  latency: string;
  specs: string[];
  summary: string;
}

export interface GatewayNode {
  id: string;
  name: string;
  clusterId: string;
  studCount: number;
  status: "ONLINE" | "STANDBY" | "MAINTENANCE";
  batteryLevel: number;
  signalStrength: string;
  lat: number;
  lng: number;
}

export interface Hospital {
  id: string;
  name: string;
  icuAvailable: number;
  traumaLevel: string;
  distance: string;
  eta: string;
  lat: number;
  lng: number;
}

export interface Ambulance {
  id: string;
  code: string;
  type: string;
  status: "AVAILABLE" | "DISPATCHED" | "RETURNING";
  hospitalName: string;
  lat: number;
  lng: number;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  subtext: string;
  change: string;
}

export interface AdvantageItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  highlight: string;
}

export interface FutureScopeItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  impact?: string;
  highlight?: string;
}
