import express from 'express';
import { db } from '../db/database.js';
import { injectSimulatedLeak, clearSimulatedLeak } from '../services/sensorSimulator.js';

const router = express.Router();

// Get all sensor devices
router.get('/', (req, res) => {
  res.json(db.get('devices'));
});

// Add new device
router.post('/', (req, res) => {
  const { name, type, microcontroller, macAddress, zone, warningThreshold, dangerThreshold } = req.body;
  if (!name || !type || !zone) {
    return res.status(400).json({ error: 'Device name, gas type, and zone are required' });
  }

  const devices = db.get('devices');
  const newId = `DEV-${type.split(' ')[0].replace('-', '')}-${Math.floor(100 + Math.random() * 900)}`;

  const newDevice = {
    id: newId,
    name,
    type: type || "MQ-2 (Smoke/LPG)",
    microcontroller: microcontroller || "ESP32-WROOM-32",
    macAddress: macAddress || `24:6F:28:${Math.floor(10+Math.random()*89)}:${Math.floor(10+Math.random()*89)}:${Math.floor(10+Math.random()*89)}`,
    zone,
    location: { lat: 37.7749 + (Math.random() - 0.5) * 0.01, lng: -122.4194 + (Math.random() - 0.5) * 0.01 },
    status: "Safe",
    ppm: 140,
    temp: 24.0,
    humidity: 50,
    thresholds: {
      warning: parseInt(warningThreshold) || 400,
      danger: parseInt(dangerThreshold) || 700
    },
    lastCalibration: new Date().toISOString().split('T')[0],
    battery: 100,
    qrPayload: `GASGUARD:${newId}:${microcontroller || 'ESP32'}:${zone.toUpperCase()}`
  };

  devices.push(newDevice);
  db.set('devices', devices);

  res.status(201).json({ message: 'Device registered successfully', device: newDevice });
});

// Update device
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const devices = db.get('devices');
  const idx = devices.findIndex(d => d.id === id);

  if (idx === -1) {
    return res.status(404).json({ error: 'Device not found' });
  }

  devices[idx] = { ...devices[idx], ...req.body };
  db.set('devices', devices);

  res.json({ message: 'Device updated', device: devices[idx] });
});

// Delete device
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const devices = db.get('devices');
  const filtered = devices.filter(d => d.id !== id);

  if (devices.length === filtered.length) {
    return res.status(404).json({ error: 'Device not found' });
  }

  db.set('devices', filtered);
  res.json({ message: 'Device deleted successfully' });
});

// Simulate leak on device
router.post('/:id/simulate-leak', (req, res) => {
  const { id } = req.params;
  const { ppm } = req.body;
  const updated = injectSimulatedLeak(id, ppm || 850);
  if (!updated) return res.status(404).json({ error: 'Device not found' });
  res.json({ message: 'Simulated leak injected', device: updated });
});

// Clear leak on device
router.post('/:id/clear-leak', (req, res) => {
  const { id } = req.params;
  const updated = clearSimulatedLeak(id);
  if (!updated) return res.status(404).json({ error: 'Device not found' });
  res.json({ message: 'Leak state cleared', device: updated });
});

// Pair device via QR payload
router.post('/pair', (req, res) => {
  const { qrString } = req.body;
  if (!qrString || !qrString.startsWith('GASGUARD:')) {
    return res.status(400).json({ error: 'Invalid GasGuard QR code format' });
  }

  const parts = qrString.split(':');
  const devId = parts[1] || `DEV-QR-${Math.floor(100 + Math.random() * 900)}`;
  const mcu = parts[2] || 'ESP32';
  const zone = parts[3] || 'GENERAL_ZONE';

  const devices = db.get('devices');
  let existing = devices.find(d => d.id === devId);

  if (!existing) {
    existing = {
      id: devId,
      name: `Paired ${mcu} Sensor (${zone})`,
      type: "MQ-2 (Smoke/LPG)",
      microcontroller: mcu,
      macAddress: `00:1B:44:${Math.floor(10+Math.random()*89)}:${Math.floor(10+Math.random()*89)}:${Math.floor(10+Math.random()*89)}`,
      zone,
      location: { lat: 37.7750, lng: -122.4190 },
      status: "Safe",
      ppm: 150,
      temp: 23.5,
      humidity: 46,
      thresholds: { warning: 400, danger: 700 },
      lastCalibration: new Date().toISOString().split('T')[0],
      battery: 100,
      qrPayload: qrString
    };
    devices.push(existing);
    db.set('devices', devices);
  }

  res.json({ message: 'Device successfully paired and activated', device: existing });
});

// REST API for actual ESP32/Arduino/Raspberry Pi hardware to post PPM readings
router.post('/telemetry', (req, res) => {
  const { deviceId, ppm, temp, humidity, apiKey } = req.body;
  
  if (!deviceId || ppm === undefined) {
    return res.status(400).json({ error: 'deviceId and ppm required' });
  }

  const devices = db.get('devices');
  const idx = devices.findIndex(d => d.id === deviceId);

  if (idx === -1) {
    return res.status(404).json({ error: 'Device not found in system registry' });
  }

  devices[idx].ppm = parseInt(ppm);
  if (temp !== undefined) devices[idx].temp = parseFloat(temp);
  if (humidity !== undefined) devices[idx].humidity = parseInt(humidity);

  let status = "Safe";
  if (devices[idx].ppm >= devices[idx].thresholds.danger) status = "Danger";
  else if (devices[idx].ppm >= devices[idx].thresholds.warning) status = "Warning";

  devices[idx].status = status;
  db.set('devices', devices);

  res.json({ success: true, status, thresholds: devices[idx].thresholds });
});

export default router;
