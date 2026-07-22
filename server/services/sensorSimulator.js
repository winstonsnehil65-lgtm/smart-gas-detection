import { db } from '../db/database.js';

let ioInstance = null;
let simulationInterval = null;

export const initSensorSimulator = (io) => {
  ioInstance = io;

  // Run telemetry updates every 2 seconds
  if (!simulationInterval) {
    simulationInterval = setInterval(() => {
      updateTelemetryData();
    }, 2000);
  }
};

export const updateTelemetryData = () => {
  const devices = db.get('devices');
  const alerts = db.get('alerts');
  const systemState = db.data.systemState;

  let activeLeaks = 0;

  const updatedDevices = devices.map(device => {
    // Generate realistic fluctuation or simulated leak
    let currentPpm = device.ppm;
    
    // Slight random drift
    const delta = (Math.random() - 0.48) * 12;
    currentPpm = Math.max(80, Math.min(1200, Math.round(currentPpm + delta)));

    // Fluctuating temp & humidity
    const temp = parseFloat((device.temp + (Math.random() - 0.5) * 0.2).toFixed(1));
    const humidity = Math.max(30, Math.min(85, Math.round(device.humidity + (Math.random() - 0.5) * 0.5)));

    // Evaluate Status based on thresholds
    let status = "Safe";
    if (currentPpm >= device.thresholds.danger) {
      status = "Danger";
      activeLeaks++;
    } else if (currentPpm >= device.thresholds.warning) {
      status = "Warning";
    }

    // Check if status changed to Warning or Danger -> push alert
    if (status !== device.status && (status === "Warning" || status === "Danger")) {
      const newAlert = {
        id: `ALT-${Date.now().toString().slice(-5)}`,
        deviceId: device.id,
        deviceName: device.name,
        zone: device.zone,
        level: status,
        ppm: currentPpm,
        gasType: `${device.type.split(' ')[0]} Gas Concentration Spiked`,
        timestamp: new Date().toISOString(),
        acknowledged: false,
        notifiedVia: ["Browser", "SMS", "Email", "WhatsApp"]
      };

      alerts.unshift(newAlert);
      db.set('alerts', alerts.slice(0, 50)); // Keep last 50

      // Add to audit log
      const logs = db.get('auditLogs');
      logs.unshift({
        id: `LOG-${Date.now().toString().slice(-5)}`,
        user: "SENSOR_BOT (Automated)",
        action: `ALERT_${status.toUpperCase()}`,
        details: `Gas PPM at ${device.name} reached ${currentPpm} PPM (${status})`,
        ip: "IoT Gateway",
        timestamp: new Date().toISOString()
      });
      db.set('auditLogs', logs.slice(0, 100));

      if (ioInstance) {
        ioInstance.emit('new_alert', newAlert);
      }
    }

    return {
      ...device,
      ppm: currentPpm,
      temp,
      humidity,
      status
    };
  });

  db.set('devices', updatedDevices);
  db.updateSystemState({ activeLeakCount: activeLeaks });

  const telemetryPayload = {
    devices: updatedDevices,
    systemState: db.data.systemState,
    timestamp: new Date().toISOString()
  };

  if (ioInstance) {
    ioInstance.emit('telemetry_update', telemetryPayload);
  }

  return telemetryPayload;
};

// Function for user or simulation panel to manually trigger leak on a sensor
export const injectSimulatedLeak = (deviceId, targetPpm = 850) => {
  const devices = db.get('devices');
  const idx = devices.findIndex(d => d.id === deviceId);
  if (idx !== -1) {
    devices[idx].ppm = targetPpm;
    devices[idx].status = targetPpm >= devices[idx].thresholds.danger ? "Danger" : "Warning";
    db.set('devices', devices);
    updateTelemetryData();
    return devices[idx];
  }
  return null;
};

export const clearSimulatedLeak = (deviceId) => {
  const devices = db.get('devices');
  const idx = devices.findIndex(d => d.id === deviceId);
  if (idx !== -1) {
    devices[idx].ppm = 150;
    devices[idx].status = "Safe";
    db.set('devices', devices);
    updateTelemetryData();
    return devices[idx];
  }
  return null;
};
