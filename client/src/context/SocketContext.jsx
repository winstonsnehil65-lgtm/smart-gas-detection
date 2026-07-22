import React, { createContext, useContext, useState, useEffect } from 'react';
import { io } from 'socket.io-client';

const SocketContext = createContext();

const initialDevices = [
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
];

export const SocketProvider = ({ children }) => {
  const [devices, setDevices] = useState(initialDevices);
  const [systemState, setSystemState] = useState({
    solenoidValveOpen: true,
    exhaustFansActive: false,
    audibleSirenActive: false,
    emergencyEvacuationTriggered: false,
    activeLeakCount: 0
  });
  const [alerts, setAlerts] = useState([
    {
      id: "ALT-9011",
      deviceId: "DEV-MQ2-101",
      deviceName: "Kitchen MQ-2 Sensor",
      zone: "Residential Kitchen Zone A",
      level: "Warning",
      ppm: 425,
      gasType: "LPG Gas Leak Detected",
      timestamp: new Date().toISOString(),
      acknowledged: false,
      notifiedVia: ["Browser", "SMS", "Email"]
    }
  ]);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    // Attempt Socket.io connection to backend
    const socket = io('/', {
      transports: ['websocket', 'polling'],
      reconnectionAttempts: 5
    });

    socket.on('connect', () => {
      setConnected(true);
    });

    socket.on('telemetry_update', (payload) => {
      if (payload && payload.devices) {
        setDevices(payload.devices);
      }
      if (payload && payload.systemState) {
        setSystemState(payload.systemState);
      }
    });

    socket.on('new_alert', (alert) => {
      setAlerts(prev => [alert, ...prev.slice(0, 49)]);

      // Browser Notification if supported & granted
      if ("Notification" in window && Notification.permission === "granted") {
        new Notification(`🔥 GasGuard ALERT: ${alert.level.toUpperCase()}`, {
          body: `${alert.deviceName} at ${alert.zone} reported ${alert.ppm} PPM!`,
          icon: '/favicon.svg'
        });
      }
    });

    socket.on('disconnect', () => {
      setConnected(false);
    });

    // Client-side telemetry simulation fallback if backend socket isn't active
    const fallbackTimer = setInterval(() => {
      setDevices(prev => prev.map(dev => {
        const delta = (Math.random() - 0.48) * 8;
        const ppm = Math.max(80, Math.min(1200, Math.round(dev.ppm + delta)));
        let status = "Safe";
        if (ppm >= dev.thresholds.danger) status = "Danger";
        else if (ppm >= dev.thresholds.warning) status = "Warning";
        return { ...dev, ppm, status };
      }));
    }, 2500);

    return () => {
      socket.disconnect();
      clearInterval(fallbackTimer);
    };
  }, []);

  const simulateLeak = async (deviceId, ppm = 850) => {
    try {
      await fetch(`/api/devices/${deviceId}/simulate-leak`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ppm })
      });
    } catch (e) {
      // Local fallback
      setDevices(prev => prev.map(d => d.id === deviceId ? { ...d, ppm, status: 'Danger' } : d));
    }
  };

  const clearLeak = async (deviceId) => {
    try {
      await fetch(`/api/devices/${deviceId}/clear-leak`, { method: 'POST' });
    } catch (e) {
      setDevices(prev => prev.map(d => d.id === deviceId ? { ...d, ppm: 150, status: 'Safe' } : d));
    }
  };

  const triggerEmergencyShutdown = async () => {
    try {
      const res = await fetch('/api/alerts/emergency-shutdown', { method: 'POST' });
      const data = await res.json();
      if (data.systemState) setSystemState(data.systemState);
    } catch (e) {
      setSystemState({
        solenoidValveOpen: false,
        exhaustFansActive: true,
        audibleSirenActive: true,
        emergencyEvacuationTriggered: true,
        activeLeakCount: 1
      });
    }
  };

  const resetEmergencyShutdown = async () => {
    try {
      const res = await fetch('/api/alerts/reset-shutdown', { method: 'POST' });
      const data = await res.json();
      if (data.systemState) setSystemState(data.systemState);
    } catch (e) {
      setSystemState({
        solenoidValveOpen: true,
        exhaustFansActive: false,
        audibleSirenActive: false,
        emergencyEvacuationTriggered: false,
        activeLeakCount: 0
      });
    }
  };

  return (
    <SocketContext.Provider value={{
      devices,
      alerts,
      systemState,
      connected,
      simulateLeak,
      clearLeak,
      triggerEmergencyShutdown,
      resetEmergencyShutdown
    }}>
      {children}
    </SocketContext.Provider>
  );
};

export const useSocket = () => useContext(SocketContext);
