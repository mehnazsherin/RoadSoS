import {
  HardwareComponent,
  ArchitectureBlock,
  Incident,
  GatewayNode,
  Hospital,
  Ambulance,
  StatItem,
  AdvantageItem,
  FutureScopeItem,
} from "../types";

export const HARDWARE_COMPONENTS: HardwareComponent[] = [
  {
    id: "esp32",
    name: "ESP32 Microcontroller",
    category: "Processor",
    description:
      "Dual-core 32-bit Xtensa LX6 MCU with built-in Wi-Fi & Bluetooth, powering sensor signal processing and ultra-low power sleep states.",
    specs: ["240 MHz Clock Speed", "520 KB SRAM", "Ultra-Low Power Co-processor", "Integrated AES/RSA Encryption"],
    price: "$4.50",
    iconName: "Cpu",
  },
  {
    id: "gps",
    name: "NEO-6M GPS Module",
    category: "Navigation",
    description:
      "High-precision GPS receiver located exclusively on Gateway nodes to provide precise 3D geo-coordinates for entire stud clusters.",
    specs: ["50-Channel Engine", "Position Accuracy: 2.5m", "Hot Start: 1s", "Active Ceramic Patch Antenna"],
    price: "$6.20",
    iconName: "Navigation",
  },
  {
    id: "lora",
    name: "SX1276 LoRa Transceiver",
    category: "Wireless",
    description:
      "Long-range sub-GHz RF module operating on 868/915 MHz band, enabling reliable stud-to-gateway mesh communication up to 15km line-of-sight.",
    specs: ["+20 dBm Constant Power", "168 dB Maximum Link Budget", "Low RX Current: 10.3 mA", "Payload encryption"],
    price: "$5.80",
    iconName: "Radio",
  },
  {
    id: "gsm",
    name: "SIM800L GSM/GPRS Module",
    category: "Wireless",
    description:
      "Gateway cellular modem transmitting telemetry packets over MQTT/HTTP directly to Cloud servers and SMS alerts to nearby emergency centers.",
    specs: ["Quad-Band 850/900/1800/1900MHz", "GPRS Class 12 Transmission", "Micro SIM Interface", "Low Power Sleep Mode"],
    price: "$7.50",
    iconName: "Signal",
  },
  {
    id: "mpu6050",
    name: "MPU6050 IMU Accelerometer",
    category: "Sensor",
    description:
      "6-axis Motion Tracking device containing 3-axis Gyroscope & 3-axis Accelerometer for multi-axis vehicle impact dynamic detection.",
    specs: ["16-bit AD Converters", "Programmable Full Scale ±16g", "Digital Motion Processor (DMP)", "Interrupt Threshold Triggering"],
    price: "$2.10",
    iconName: "Activity",
  },
  {
    id: "vibration",
    name: "Piezoelectric Vibration Sensor",
    category: "Sensor",
    description:
      "High-sensitivity piezo element capturing sharp mechanical shock waves generated during high-speed vehicle impacts or roll-overs.",
    specs: ["Microsecond Shock Response", "Wide Dynamic Range", "Waterproof Epoxy Sealed", "Zero Idle Power Draw"],
    price: "$1.40",
    iconName: "Zap",
  },
  {
    id: "sound",
    name: "Acoustic Impact Sensor Module",
    category: "Sensor",
    description:
      "Omnidirectional acoustic transducer tuned to detect screeching tires and metal-to-metal collision acoustic signatures.",
    specs: ["Frequency Range: 20Hz - 20kHz", "Adjustable Gain Threshold", "Noise Cancellation Filtering", "Fast Peak Detection"],
    price: "$1.80",
    iconName: "Volume2",
  },
  {
    id: "solar",
    name: "Monocrystalline Solar Panel",
    category: "Power",
    description:
      "Top-grade glass laminated solar cell producing continuous renewable energy even during overcast and low-light weather conditions.",
    specs: ["Power Output: 5V / 150mA", "High Efficiency: 22.5%", "Tempered Glass Cover", "IP68 UV-Resistant Coating"],
    price: "$3.90",
    iconName: "Sun",
  },
  {
    id: "battery",
    name: "LiFePO4 3.2V Rechargeable Battery",
    category: "Power",
    description:
      "Industrial-grade Lithium Iron Phosphate battery with extreme temperature tolerance (-20°C to +75°C) and over 3,000 thermal cycles.",
    specs: ["Capacity: 2200mAh", "Cycle Life: >3000 Cycles", "Thermal Stability Protection", "Self-discharge <2%/month"],
    price: "$4.80",
    iconName: "BatteryCharging",
  },
  {
    id: "housing",
    name: "Polycarbonate Alloy Road Shell",
    category: "Enclosure",
    description:
      "Heavy-duty cast aluminum & polycarbonate hybrid casing designed to withstand up to 40-ton truck loads and extreme road conditions.",
    specs: ["Compressive Strength: >40 Tons", "IP68 Submersible Waterproof", "Reflective Prism Lenses", "Vandalism Resistant Locking"],
    price: "$8.50",
    iconName: "Shield",
  },
];

export const ARCHITECTURE_BLOCKS: ArchitectureBlock[] = [
  {
    id: "sensor-node",
    title: "Sensor Node (Smart Stud)",
    subtitle: "Installed Every 10 Meters",
    role: "Local Impact Detection & Primary Triangulation",
    protocol: "LoRa 868MHz (Sub-GHz Mesh)",
    powerConsumption: "0.05 W (Sleep) / 0.8 W (Active)",
    latency: "< 50 ms (Local Alert)",
    specs: [
      "Piezo Vibration + MPU6050 Accelerometer + Acoustic Sensor",
      "Solar charging with LiFePO4 battery backing",
      "Broadcasts impact vectors to neighboring studs & cluster gateway",
      "IP68 Waterproof, 40-ton load capacity",
    ],
    summary:
      "Distributed intelligent road studs detect sudden g-force spikes, acoustics, and structural vibration when a vehicle strikes or leaves the road.",
  },
  {
    id: "lora",
    title: "LoRa Communication Mesh",
    subtitle: "Low-Power Long-Range Network",
    role: "Cluster-wide Wireless Signal Propagation",
    protocol: "LoRaWAN 1.0.3 / Custom Mesh",
    powerConsumption: "+20 dBm (Tx Output)",
    latency: "< 200 ms (500m Hop)",
    specs: [
      "Range up to 2 km in suburban corridors, 15 km clear sight",
      "Zero cellular SIM fees for individual road studs",
      "AES-128 end-to-end payload encryption",
      "Immune to cellular network congestion",
    ],
    summary:
      "Eliminates cellular expense by routing sensor signals through light LoRa mesh radio directly to the nearest cluster gateway.",
  },
  {
    id: "gateway-node",
    title: "Gateway Node",
    subtitle: "Installed Every 500 Meters",
    role: "Cluster Aggregator & Telemetry Dispatcher",
    protocol: "4G/GSM LTE + GPS + LoRa Master",
    powerConsumption: "2.5 W (Solar + Battery Buffer)",
    latency: "< 300 ms (Cloud Upload)",
    specs: [
      "High-accuracy NEO-6M GPS receiver for cluster position mapping",
      "Quad-Band GSM module with dual fallback SIM slots",
      "Verification algorithm filters false alarms (e.g. heavy trucks, potholes)",
      "Manages up to 50 smart road studs per 500m segment",
    ],
    summary:
      "The Master Gateway receives multi-stud signals, attaches real-time GPS coordinates, verifies crash validity, and pushes data packet to the cloud.",
  },
  {
    id: "cloud",
    title: "Cloud Engine (Firebase + AI)",
    subtitle: "Real-time Processing Center",
    role: "Data Ingestion, Incident Logging & API Dispatch",
    protocol: "MQTT / HTTPS / WebSockets",
    powerConsumption: "Server Cloud Infrastructure",
    latency: "< 100 ms (Global Broadcast)",
    specs: [
      "Firebase Firestore real-time synchronized database",
      "Cloud Functions for instant Webpush and Webhook triggers",
      "Machine learning severity scoring algorithm",
      "Integrated emergency service routing APIs",
    ],
    summary:
      "Ingests gateway alerts in real-time, determines crash severity, notifies appropriate emergency response units, and updates live command dashboards.",
  },
  {
    id: "hospital",
    title: "Trauma Care Center / Hospital",
    subtitle: "Emergency Receiving Unit",
    role: "Patient Admission & Medical Preparation",
    protocol: "Secure REST API & Live Telemetry",
    powerConsumption: "Facility Desktop & Mobile App",
    latency: "Instant Notification",
    specs: [
      "Receives impact velocity & estimated injury severity code",
      "Pre-allocates ICU bed & surgical trauma team before arrival",
      "Live GPS tracking of incoming dispatched ambulance",
    ],
    summary:
      "Hospitals receive immediate crash telemetry, victim risk metrics, and exact arrival estimates during the crucial Golden Hour.",
  },
  {
    id: "police",
    title: "Traffic Police Command",
    subtitle: "Traffic & Clearance Control",
    role: "Corridor Clearance & Traffic Rerouting",
    protocol: "Command Dashboard & Radio Push",
    powerConsumption: "Dispatched Unit Radio / Tablet",
    latency: "< 1 sec Dispatch",
    specs: [
      "Automated green-corridor signal override request",
      "Dispatches highway patrol for crash site security",
      "Live incident status updates & hazard warning flags",
    ],
    summary:
      "Police control room gets instant crash location pins to manage traffic congestion and clear emergency corridors for incoming ambulances.",
  },
  {
    id: "ambulance",
    title: "Smart Ambulance Dispatch",
    subtitle: "First Responder Unit",
    role: "On-site Medical Triage & Transport",
    protocol: "GPS Navigation & Telemetry Stream",
    powerConsumption: "Mobile Vehicle Terminal",
    latency: "Immediate Dispatch Trigger",
    specs: [
      "Automatic nearest ambulance unit dispatch",
      "Turn-by-turn dynamic traffic routing to exact stud ID",
      "Real-time vitals broadcasting to hospital trauma bay",
    ],
    summary:
      "Ambulances are automatically dispatched with exact turn-by-turn navigation directly to the triggering stud coordinate, cutting response time by up to 60%.",
  },
];

export const MOCK_INCIDENTS: Incident[] = [
  {
    id: "SOS-2026-8941",
    gps: "12.9352° N, 77.6245° E",
    roadName: "Outer Ring Road - Sector 4 Corridor",
    time: "2 mins ago (14:42 IST)",
    sensorTriggered: "Stud #142 (Cluster Alpha-4)",
    gateway: "GW-NODE-07 (Cluster 4)",
    severity: "CRITICAL",
    status: "DISPATCHED",
    assignedAmbulance: "ALS Ambulance Unit #12",
    assignedHospital: "Manipal Super Specialty Hospital",
    distance: "1.4 km",
    responseTime: "3.2 mins (Est.)",
    policeStatus: "Patrol Car #04 Dispatched",
    impactVelocity: "78 km/h",
    angle: "45° Rollover Vector",
    lat: 12.9352,
    lng: 77.6245,
    images: [
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&auto=format&fit=crop&q=80",
    ],
    notes:
      "Piezo shock spike 14.8g detected across 4 consecutive studs (141-144). Dual roll-over alert confirmed by MPU6050. Automated signal clearance active.",
    timeline: [
      { time: "14:42:01", title: "Impact Detected", description: "Stud #142 triggered 14.8g vibration & high-freq acoustic spike", completed: true },
      { time: "14:42:02", title: "LoRa Verification", description: "Nodes 141 & 143 cross-verified impact pulse to Gateway #07", completed: true },
      { time: "14:42:03", title: "Cloud Telemetry", description: "Gateway GW-07 attached GPS (12.9352, 77.6245) & posted to Firestore", completed: true },
      { time: "14:42:05", title: "Emergency Dispatch", description: "Unit #12 notified. Manipal Hospital Trauma Room alerted", completed: true },
      { time: "14:43:10", title: "En-Route Tracking", description: "Ambulance active on Green Corridor route (ETA 3.2 mins)", completed: false },
    ],
  },
  {
    id: "SOS-2026-8939",
    gps: "12.9716° N, 77.5946° E",
    roadName: "MG Road Expressway Underpass",
    time: "14 mins ago (14:30 IST)",
    sensorTriggered: "Stud #88 (Cluster Beta-2)",
    gateway: "GW-NODE-03 (Cluster 2)",
    severity: "HIGH",
    status: "EN_ROUTE",
    assignedAmbulance: "TraumaCare Ambulance Unit #08",
    assignedHospital: "Apollo Hospital Emergency Bay",
    distance: "2.8 km",
    responseTime: "4.5 mins",
    policeStatus: "Traffic Police Unit En Route",
    impactVelocity: "62 km/h",
    angle: "Frontal Barrier Collison",
    lat: 12.9716,
    lng: 77.5946,
    images: [
      "https://images.unsplash.com/photo-1563720223185-11003d516935?w=600&auto=format&fit=crop&q=80",
    ],
    notes:
      "Acoustic screech tire pattern followed by single-stud heavy barrier collision. Vehicle stationary in middle lane.",
    timeline: [
      { time: "14:30:12", title: "Impact Detected", description: "Vibration threshold 9.2g detected at Stud #88", completed: true },
      { time: "14:30:14", title: "Gateway Packet Sent", description: "GW-NODE-03 transmitted packet via GSM 4G", completed: true },
      { time: "14:30:20", title: "Hospital Accepted", description: "Apollo Hospital prepared Trauma Bay #2", completed: true },
      { time: "14:31:00", title: "Ambulance En-Route", description: "Unit #08 1.1km away from incident spot", completed: true },
    ],
  },
  {
    id: "SOS-2026-8935",
    gps: "12.9279° N, 77.6811° E",
    roadName: "Sarjapur Highway Flyover",
    time: "42 mins ago (14:02 IST)",
    sensorTriggered: "Stud #312 (Cluster Gamma-1)",
    gateway: "GW-NODE-11 (Cluster 6)",
    severity: "MODERATE",
    status: "ON_SCENE",
    assignedAmbulance: "City Care Unit #03",
    assignedHospital: "Columbia Asia Hospital",
    distance: "0.9 km",
    responseTime: "3.8 mins",
    policeStatus: "Site Secured by Officer Kumar",
    impactVelocity: "45 km/h",
    angle: "Side Swipe Collision",
    lat: 12.9279,
    lng: 77.6811,
    images: [
      "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?w=600&auto=format&fit=crop&q=80",
    ],
    notes:
      "Minor side-swipe collision. First responder team arrived on scene, minor injuries treated.",
    timeline: [
      { time: "14:02:00", title: "Impact Alert", description: "Stud #312 registered 6.1g impact", completed: true },
      { time: "14:02:04", title: "Cloud Logging", description: "Incident logged with Moderate Severity", completed: true },
      { time: "14:05:48", title: "Ambulance Arrival", description: "Unit #03 arrived at coordinate point", completed: true },
      { time: "14:07:00", title: "On-Scene Assessment", description: "Medical team administering first aid", completed: true },
    ],
  },
  {
    id: "SOS-2026-8922",
    gps: "12.9141° N, 77.6411° E",
    roadName: "Silk Board Elevated Junction",
    time: "2 hours ago (12:45 IST)",
    sensorTriggered: "Stud #54 (Cluster Alpha-1)",
    gateway: "GW-NODE-01 (Cluster 1)",
    severity: "LOW",
    status: "RESOLVED",
    assignedAmbulance: "Rapid Response Unit #01",
    assignedHospital: "St. John's Medical Center",
    distance: "3.5 km",
    responseTime: "5.1 mins",
    policeStatus: "Clearance Complete",
    impactVelocity: "32 km/h",
    angle: "Rear-End Touch",
    lat: 12.9141,
    lng: 77.6411,
    images: [],
    notes:
      "Low impact fender bender. Vehicle towed off roadway. No major casualties. Incident closed.",
    timeline: [
      { time: "12:45:00", title: "Impact Alert", description: "Low threshold vibration detected", completed: true },
      { time: "12:50:06", title: "Responder Arrival", description: "Patrol car & unit verified safety", completed: true },
      { time: "13:15:00", title: "Resolved", description: "Roadway cleared and status set to Resolved", completed: true },
    ],
  },
];

export const MOCK_GATEWAYS: GatewayNode[] = [
  {
    id: "GW-NODE-01",
    name: "Silk Board Master Gateway",
    clusterId: "Cluster Alpha-1",
    studCount: 48,
    status: "ONLINE",
    batteryLevel: 98,
    signalStrength: "-62 dBm",
    lat: 12.9171,
    lng: 77.6231,
  },
  {
    id: "GW-NODE-03",
    name: "MG Road Gateway",
    clusterId: "Cluster Beta-2",
    studCount: 50,
    status: "ONLINE",
    batteryLevel: 94,
    signalStrength: "-58 dBm",
    lat: 12.9756,
    lng: 77.6016,
  },
  {
    id: "GW-NODE-07",
    name: "Outer Ring Road Gateway",
    clusterId: "Cluster Alpha-4",
    studCount: 50,
    status: "ONLINE",
    batteryLevel: 100,
    signalStrength: "-51 dBm",
    lat: 12.9382,
    lng: 77.6285,
  },
  {
    id: "GW-NODE-11",
    name: "Sarjapur Gateway",
    clusterId: "Cluster Gamma-1",
    studCount: 45,
    status: "ONLINE",
    batteryLevel: 91,
    signalStrength: "-65 dBm",
    lat: 12.9309,
    lng: 77.6851,
  },
];

export const MOCK_HOSPITALS: Hospital[] = [
  {
    id: "HOSP-01",
    name: "Manipal Super Specialty Hospital",
    icuAvailable: 6,
    traumaLevel: "Level 1 Trauma Center",
    distance: "1.4 km",
    eta: "3 mins",
    lat: 12.938,
    lng: 77.62,
  },
  {
    id: "HOSP-02",
    name: "Apollo Emergency Care Center",
    icuAvailable: 4,
    traumaLevel: "Level 1 Trauma Center",
    distance: "2.8 km",
    eta: "5 mins",
    lat: 12.978,
    lng: 77.598,
  },
  {
    id: "HOSP-03",
    name: "Columbia Asia Hospital",
    icuAvailable: 8,
    traumaLevel: "Level 2 Trauma Center",
    distance: "3.2 km",
    eta: "6 mins",
    lat: 12.925,
    lng: 77.675,
  },
];

export const MOCK_AMBULANCES: Ambulance[] = [
  {
    id: "AMB-12",
    code: "Unit #12 (ALS)",
    type: "Advanced Life Support",
    status: "DISPATCHED",
    hospitalName: "Manipal Hospital",
    lat: 12.937,
    lng: 77.622,
  },
  {
    id: "AMB-08",
    code: "Unit #08 (TraumaCare)",
    type: "Basic Life Support",
    status: "DISPATCHED",
    hospitalName: "Apollo Hospital",
    lat: 12.973,
    lng: 77.596,
  },
  {
    id: "AMB-03",
    code: "Unit #03 (CityCare)",
    type: "Advanced Life Support",
    status: "AVAILABLE",
    hospitalName: "Columbia Asia",
    lat: 12.929,
    lng: 77.68,
  },
];

export const STATS_DATA: StatItem[] = [
  {
    id: "stat-1",
    value: "< 4.2 min",
    label: "Average Response Time",
    subtext: "Reduced from traditional 22+ mins",
    change: "-80.9%",
  },
  {
    id: "stat-2",
    value: "99.4%",
    label: "Accident Detection Accuracy",
    subtext: "Multi-sensor cross verification",
    change: "+34%",
  },
  {
    id: "stat-3",
    value: "500m",
    label: "Coverage per Gateway",
    subtext: "Connects 50 smart studs seamlessly",
    change: "Scalable",
  },
  {
    id: "stat-4",
    value: "85%",
    label: "Cost Reduction",
    subtext: "Shared GPS & GSM architecture",
    change: "85% Savings",
  },
];

export const ADVANTAGES_DATA: AdvantageItem[] = [
  {
    id: "adv-1",
    title: "Ultra-Low Cost",
    description:
      "By sharing GPS and GSM modules at the Gateway level (1 per 500m), individual road studs cost under $18 compared to $150+ standalone alternatives.",
    iconName: "DollarSign",
    highlight: "85% Hardware Savings",
  },
  {
    id: "adv-2",
    title: "Seamless Scalability",
    description:
      "Plug-and-play LoRa mesh structure allows adding thousands of studs across hundreds of highway kilometers with zero network re-engineering.",
    iconName: "Layers",
    highlight: "Unlimited Highway Expansion",
  },
  {
    id: "adv-3",
    title: "Automatic Instant Detection",
    description:
      "Zero human intervention required. Tri-axial vibration and acoustic shock sensors trigger alert packets within milliseconds of crash impact.",
    iconName: "Zap",
    highlight: "Sub-Second Alerting",
  },
  {
    id: "adv-4",
    title: "Golden Hour Savior",
    description:
      "Cuts average emergency dispatch delay from 22 minutes to under 4.2 minutes, directly maximizing critical survival rates during the Golden Hour.",
    iconName: "Clock",
    highlight: "Golden Hour Optimized",
  },
  {
    id: "adv-5",
    title: "Smart City Integration",
    description:
      "Easily hooks into municipal traffic management software, intelligent traffic lights for green corridors, and police central dashboards.",
    iconName: "Building2",
    highlight: "API-First Architecture",
  },
  {
    id: "adv-6",
    title: "100% Energy Self-Sufficient",
    description:
      "High-efficiency monocrystalline solar cells paired with long-life LiFePO4 batteries ensure continuous 24/7 operation through rainy and foggy seasons.",
    iconName: "Sun",
    highlight: "Zero Grid Dependency",
  },
  {
    id: "adv-7",
    title: "False-Alarm Resilience",
    description:
      "Smart multi-stud correlation filtering separates pothole bumps and heavy truck vibrations from genuine high-g vehicle collisions.",
    iconName: "CheckCircle2",
    highlight: "99.4% Precision Rate",
  },
  {
    id: "adv-8",
    title: "All-Weather Heavy Duty Shell",
    description:
      "Polycarbonate and cast aluminum armor casing withstands up to 40-ton commercial vehicle traffic and IP68 water immersion.",
    iconName: "ShieldCheck",
    highlight: "IP68 & 40-Ton Rated",
  },
];

export const FUTURE_SCOPE_DATA: FutureScopeItem[] = [
  {
    id: "scope-1",
    title: "AI Crash Prediction",
    description:
      "Machine learning models inspecting real-time vehicle speed and trajectory irregularities to predict potential collisions before impact occurs.",
    iconName: "BrainCircuit",
    highlight: "Predictive Safety",
  },
  {
    id: "scope-2",
    title: "Camera AI Vision Integration",
    description:
      "Triggering optical roadside camera snapshot capture instantly upon stud alert to provide real-time visual feeds to trauma doctors.",
    iconName: "Camera",
    highlight: "Visual Verification",
  },
  {
    id: "scope-3",
    title: "Vehicle Fire Detection",
    description:
      "Integrating thermal infrared micro-sensors into road studs to detect vehicle post-collision engine fires and dispatch fire tenders.",
    iconName: "Flame",
    highlight: "Thermal Sensing",
  },
  {
    id: "scope-4",
    title: "Autonomous Pothole Mapping",
    description:
      "Analyzing micro-vibration telemetry patterns from passing tires to automatically detect and map roadway potholes for highway maintenance.",
    iconName: "AlertTriangle",
    highlight: "Roadway Diagnostics",
  },
  {
    id: "scope-5",
    title: "Weather & Black Ice Alerting",
    description:
      "Stud-embedded humidity and temperature sensors detecting black ice and surface slickness to dynamically flash warning LEDs.",
    iconName: "CloudSnow",
    highlight: "Surface Condition Sensing",
  },
  {
    id: "scope-6",
    title: "Smart Traffic Flow Optimization",
    description:
      "Using stud pass counts to compute highway speed density in real time and sync traffic light timing to prevent gridlock during incidents.",
    iconName: "Activity",
    highlight: "Dynamic Signal Control",
  },
  {
    id: "scope-7",
    title: "Emergency Medical Drone Dispatch",
    description:
      "Auto-launching autonomous medical supply drones carrying automated external defibrillators (AED) and trauma kits ahead of ground ambulances.",
    iconName: "Send",
    highlight: "Aerial Rapid Response",
  },
  {
    id: "scope-8",
    title: "Dynamic Green Corridor Routing",
    description:
      "Connecting emergency vehicle GPS telemetry with city traffic signals to guarantee a continuous green light path to trauma centers.",
    iconName: "Navigation",
    highlight: "Zero-Red Light Path",
  },
];

export const MONTHLY_ACCIDENTS_CHART = [
  { month: "Jan", accidents: 45, responseTime: 5.2 },
  { month: "Feb", accidents: 38, responseTime: 4.8 },
  { month: "Mar", accidents: 42, responseTime: 4.6 },
  { month: "Apr", accidents: 31, responseTime: 4.4 },
  { month: "May", accidents: 29, responseTime: 4.1 },
  { month: "Jun", accidents: 24, responseTime: 3.9 },
  { month: "Jul", accidents: 19, responseTime: 3.8 },
];

export const DISTRICT_ACCIDENTS_CHART = [
  { district: "Central Expressway", count: 34 },
  { district: "Outer Ring Road", count: 48 },
  { district: "Silicon Corridor", count: 28 },
  { district: "North Highway NH-44", count: 52 },
  { district: "Airport Flyover Segment", count: 22 },
];

export const SENSOR_TELEMETRY_CHART = [
  { subject: "Vibration Shock", value: 98 },
  { subject: "Acoustic Detection", value: 92 },
  { subject: "LoRa Mesh Signal", value: 99 },
  { subject: "Battery Charge", value: 95 },
  { subject: "GPS Accuracy", value: 97 },
];
