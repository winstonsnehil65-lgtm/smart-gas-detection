import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_FILE = path.join(__dirname, 'data.json');

const initialSeed = {
  users: [
    {
      id: "u1",
      name: "Alex Vance",
      email: "admin@gasguard.io",
      passwordHash: "admin123", // In prod: bcrypt hash
      role: "Admin",
      department: "Safety Operations",
      phone: "+1-800-555-0199",
      createdAt: new Date().toISOString()
    },
    {
      id: "u2",
      name: "Dr. Sarah Chen",
      email: "tech@gasguard.io",
      passwordHash: "tech123",
      role: "Technician",
      department: "Maintenance & Calibration",
      phone: "+1-800-555-0144",
      createdAt: new Date().toISOString()
    },
    {
      id: "u3",
      name: "Mark Reynolds",
      email: "user@gasguard.io",
      passwordHash: "user123",
      role: "User",
      department: "Lab Facility",
      phone: "+1-800-555-0188",
      createdAt: new Date().toISOString()
    }
  ],
  devices: [
    {
      id: "DEV-MQ2-101",
      name: "Kitchen MQ-2 Sensor",
      type: "MQ-2 (Smoke/LPG)",
      microcontroller: "ESP32-WROOM-32",
      macAddress: "24:6F:28:AB:11:01",
      zone: "Residential Kitchen Zone A",
      location: { lat: 37.7749, lng: -122.4194 },
      status: "Safe",
      ppm: 185,
      temp: 24.2,
      humidity: 48,
      thresholds: { warning: 400, danger: 700 },
      lastCalibration: "2026-07-01",
      battery: 98,
      qrPayload: "GASGUARD:DEV-MQ2-101:ESP32:KITCHEN"
    },
    {
      id: "DEV-MQ5-202",
      name: "Lab Gas Supply MQ-5",
      type: "MQ-5 (Natural Gas/CNG)",
      microcontroller: "Raspberry Pi Zero 2W",
      macAddress: "DC:A6:32:88:52:90",
      zone: "Chem Lab B-2",
      location: { lat: 37.7758, lng: -122.4180 },
      status: "Safe",
      ppm: 210,
      temp: 21.8,
      humidity: 42,
      thresholds: { warning: 500, danger: 800 },
      lastCalibration: "2026-06-15",
      battery: 100,
      qrPayload: "GASGUARD:DEV-MQ5-202:RPI:LAB"
    },
    {
      id: "DEV-MQ135-303",
      name: "Industrial Floor MQ-135",
      type: "MQ-135 (Air Quality/CO2/NH3)",
      microcontroller: "Arduino Nano 33 IoT",
      macAddress: "F4:12:FA:99:34:21",
      zone: "Factory Floor Sector 4",
      location: { lat: 37.7735, lng: -122.4210 },
      status: "Safe",
      ppm: 320,
      temp: 28.5,
      humidity: 55,
      thresholds: { warning: 600, danger: 950 },
      lastCalibration: "2026-07-10",
      battery: 92,
      qrPayload: "GASGUARD:DEV-MQ135-303:ARDUINO:FACTORY"
    },
    {
      id: "DEV-MQ2-404",
      name: "Hospital ICU Pipeline Guard",
      type: "MQ-2 (LPG/Methane)",
      microcontroller: "ESP32-S3",
      macAddress: "84:F7:03:CC:89:12",
      zone: "Medical Gas Vault ICU",
      location: { lat: 37.7762, lng: -122.4225 },
      status: "Safe",
      ppm: 140,
      temp: 22.0,
      humidity: 45,
      thresholds: { warning: 350, danger: 600 },
      lastCalibration: "2026-07-20",
      battery: 99,
      qrPayload: "GASGUARD:DEV-MQ2-404:ESP32:HOSPITAL"
    }
  ],
  alerts: [
    {
      id: "ALT-9011",
      deviceId: "DEV-MQ2-101",
      deviceName: "Kitchen MQ-2 Sensor",
      zone: "Residential Kitchen Zone A",
      level: "Warning",
      ppm: 425,
      gasType: "LPG Gas Leak Detected",
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      acknowledged: false,
      notifiedVia: ["Browser", "SMS", "Email"]
    },
    {
      id: "ALT-9010",
      deviceId: "DEV-MQ135-303",
      deviceName: "Industrial Floor MQ-135",
      zone: "Factory Floor Sector 4",
      level: "Safe",
      ppm: 290,
      gasType: "Routine Auto Calibration Passed",
      timestamp: new Date(Date.now() - 86400000).toISOString(),
      acknowledged: true,
      notifiedVia: ["System Log"]
    }
  ],
  auditLogs: [
    {
      id: "LOG-1001",
      user: "Alex Vance (Admin)",
      action: "SYSTEM_INITIALIZATION",
      details: "GasGuard SCADA Telemetry Core Online",
      ip: "127.0.0.1",
      timestamp: new Date().toISOString()
    }
  ],
  emergencyContacts: [
    { id: "c1", name: "City Fire Department & Hazmat", phone: "911", type: "Emergency", priority: 1 },
    { id: "c2", name: "Plant Safety Director", phone: "+1-800-555-0199", type: "Internal", priority: 2 },
    { id: "c3", name: "Gas Utility Emergency Line", phone: "+1-800-555-0122", type: "Utility Provider", priority: 3 }
  ],
  systemState: {
    solenoidValveOpen: true,
    exhaustFansActive: false,
    audibleSirenActive: false,
    emergencyEvacuationTriggered: false,
    activeLeakCount: 0
  }
};

class Database {
  constructor() {
    this.data = initialSeed;
    this.load();
  }

  load() {
    try {
      if (fs.existsSync(DB_FILE)) {
        const raw = fs.readFileSync(DB_FILE, 'utf-8');
        this.data = JSON.parse(raw);
      } else {
        this.save();
      }
    } catch (err) {
      console.error('Failed loading JSON database, using seed:', err.message);
    }
  }

  save() {
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (err) {
      console.error('Failed saving JSON database:', err.message);
    }
  }

  get(table) {
    return this.data[table] || [];
  }

  set(table, val) {
    this.data[table] = val;
    this.save();
  }

  updateSystemState(partial) {
    this.data.systemState = { ...this.data.systemState, ...partial };
    this.save();
    return this.data.systemState;
  }
}

export const db = new Database();
