# GasGuard SCADA | Smart Gas Leak Detection System 

> An industrial-grade, real-time Gas Leak Detection & Safety Platform supporting IoT Hardware (MQ-2, MQ-5, MQ-135, ESP32, Arduino, Raspberry Pi), AI-based hazard predictions, automated master valve shutoff controls, audible sirens, geofencing maps, multi-language support, and WebSockets telemetry.

---

## 🌟 Key Features

- **Industrial SCADA Telemetry Dashboard**: Real-time gas concentration readings in PPM (Parts Per Million), temperature (°C), and humidity (%) with glowing green/yellow/red status indicators.
- **Hardware & Sensor Support**:
  - **MQ-2**: LPG, Smoke, Propane, Hydrogen
  - **MQ-5**: Methane, Natural Gas (CNG)
  - **MQ-135**: Air Quality Index, Ammonia (NH3), Carbon Monoxide (CO)
  - **Microcontrollers**: ESP32, Arduino Nano 33 IoT, Raspberry Pi Zero 2W
- **IoT Device Pairing**: Dynamic QR code pairing generator and scanner simulator for new hardware nodes.
- **Audible Siren & Alert Engine**: Dual-tone Web Audio API industrial alarm siren, browser push notifications, and simulated SMS, Email, and WhatsApp dispatch.
- **Emergency Shutdown Controls**: One-click master solenoid gas valve cutoff and 100% speed emergency exhaust fans activation.
- **AI Prediction & Machine Learning Engine**: Predicts leak probabilities, classifies gas types (LPG vs Methane vs CO), and recommends maintenance intervals.
- **Geofencing & Map Integration**: Spatial map visualization of sensor nodes and nearest fire station emergency routing.
- **Voice Assistant & AI Chatbot**: Speech-to-text voice controller ("Status report", "Is kitchen safe?") and safety troubleshooting bot.
- **Admin Governance & Disaster Recovery**: User Role Management (Admin, Technician, User), audit trails, and one-click JSON database backup and restore.
- **PWA & Offline Mode**: Full Service Worker and Web App Manifest support.

---

## 🚀 Quick Setup & Execution

### Prerequisites
- Node.js (v18+ recommended)
- npm / npx

### Option A: Local Full-Stack Run

1. **Clone & Install Dependencies**:
   ```bash
   cd C:\Users\Adora Sharon\.gemini\antigravity\scratch\smart-gas-leak-detection
   npm run install-all
   ```

2. **Run Server & Client**:
   - Backend Express API & WebSockets (Port 5000):
     ```bash
     node server/server.js
     ```
   - React Client (Port 5173):
     ```bash
     cd client && npm run dev
     ```

3. Open **`http://localhost:5173`** in your browser.

---

### Option B: Docker Container Deployment

```bash
docker-compose up --build -d
```
Access app at `http://localhost:5000`.

---

## 🧪 Automated Unit Verification Tests

To execute the backend automated test suite:

```bash
npm test
```

Expected Output:
```
🧪 Running GasGuard Backend Automated Verification Tests...
  ✅ PASS: Database initializes with at least 4 sensor devices
  ✅ PASS: Sensor thresholds correctly configured (Warning < Danger)
  ✅ PASS: System State emergency shutdown mutation verified
  ✅ PASS: User roles include Admin and Technician
-------------------------------------------------------
📊 Test Summary: 4 Passed, 0 Failed
🎉 All Backend Automated Tests PASSED Cleanly!
```

---

## 📡 API Endpoints & Hardware Integration

### 1. Hardware REST Telemetry POST (ESP32 / Arduino / RPi)
- **Endpoint**: `POST /api/devices/telemetry`
- **Payload**:
```json
{
  "deviceId": "DEV-MQ2-101",
  "ppm": 450,
  "temp": 24.5,
  "humidity": 48
}
```

### 2. Authentication
- `POST /api/auth/register` - Create user
- `POST /api/auth/login` - Authenticate & obtain JWT
- `POST /api/auth/forgot-password` - Request password reset

### 3. Emergency Controls
- `POST /api/alerts/emergency-shutdown` - Trigger master solenoid valve closure & siren
- `POST /api/alerts/reset-shutdown` - Restore normal operation

---

## 🏗️ Project Architecture

```
smart-gas-leak-detection/
├── server/
│   ├── db/              # Persistent JSON Database engine
│   ├── routes/          # Auth, Devices, Alerts, Analytics, Admin routes
│   ├── services/        # WebSockets Sensor Telemetry Simulator & AI Engine
│   ├── tests/           # Automated Unit Verification Tests
│   └── server.js        # Express + Socket.io Server Core
├── client/
│   ├── public/          # PWA Manifest, Service Worker & Icons
│   └── src/
│       ├── context/     # Auth, Theme, Language, Sound, Socket Providers
│       ├── components/  # Navbar, Sidebar, Voice Assistant, AI Chatbot, Footer
│       ├── pages/       # Landing, SCADA Dashboard, Devices, Alerts, Analytics, Map, Safety, Admin, Auth
│       ├── index.css    # Tailwind CSS + SCADA Glassmorphic Design System
│       └── App.jsx      # Main Application Router
├── Dockerfile           # Multi-stage Docker Container
├── docker-compose.yml   # Multi-service Docker Orchestration
└── package.json
```

---
*Created with ❤️ by Antigravity AI*
