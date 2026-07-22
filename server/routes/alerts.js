import express from 'express';
import { db } from '../db/database.js';

const router = express.Router();

// Get alerts log
router.get('/', (req, res) => {
  res.json({
    alerts: db.get('alerts'),
    systemState: db.data.systemState
  });
});

// Acknowledge alert
router.post('/:id/acknowledge', (req, res) => {
  const { id } = req.params;
  const alerts = db.get('alerts');
  const alert = alerts.find(a => a.id === id);

  if (!alert) return res.status(404).json({ error: 'Alert not found' });

  alert.acknowledged = true;
  db.set('alerts', alerts);

  res.json({ message: 'Alert acknowledged', alert });
});

// Emergency Shutdown Simulation
router.post('/emergency-shutdown', (req, res) => {
  const newState = db.updateSystemState({
    solenoidValveOpen: false,
    exhaustFansActive: true,
    audibleSirenActive: true,
    emergencyEvacuationTriggered: true
  });

  // Log to audit trail
  const logs = db.get('auditLogs');
  logs.unshift({
    id: `LOG-${Date.now().toString().slice(-5)}`,
    user: req.body.operator || 'OPERATOR (Emergency Panel)',
    action: 'EMERGENCY_SHUTDOWN_ACTIVATED',
    details: 'Master Solenoid Valve CLOSED, Ventilation Exhaust Fans MAX, Siren ACTIVE, Evacuation Signal Broadcast',
    ip: req.ip || '127.0.0.1',
    timestamp: new Date().toISOString()
  });
  db.set('auditLogs', logs.slice(0, 100));

  res.json({
    message: 'CRITICAL EMERGENCY SHUTDOWN ACTIVATED! Solenoid valve closed. Exhaust fans running at 100%. Siren triggered.',
    systemState: newState
  });
});

// Reset Emergency Shutdown
router.post('/reset-shutdown', (req, res) => {
  const newState = db.updateSystemState({
    solenoidValveOpen: true,
    exhaustFansActive: false,
    audibleSirenActive: false,
    emergencyEvacuationTriggered: false
  });

  const logs = db.get('auditLogs');
  logs.unshift({
    id: `LOG-${Date.now().toString().slice(-5)}`,
    user: req.body.operator || 'OPERATOR (Safety Panel)',
    action: 'EMERGENCY_SHUTDOWN_RESET',
    details: 'System restored to Normal Operation. Valve Reopened, Fans Standby, Siren Silenced.',
    ip: req.ip || '127.0.0.1',
    timestamp: new Date().toISOString()
  });
  db.set('auditLogs', logs.slice(0, 100));

  res.json({
    message: 'System restored to Normal Safety Operational State.',
    systemState: newState
  });
});

// Get emergency contacts
router.get('/contacts', (req, res) => {
  res.json(db.get('emergencyContacts'));
});

// Simulate multi-channel notifications (SMS, Email, WhatsApp)
router.post('/test-notification', (req, res) => {
  const { channel, recipient, message } = req.body;
  res.json({
    success: true,
    channel: channel || 'SMS',
    recipient: recipient || '+1-800-555-FIRE',
    deliveredAt: new Date().toISOString(),
    status: 'DELIVERED_VIA_GATEWAY',
    details: `Simulated notification sent via ${channel || 'SMS'} gateway: "${message || 'Gas Guard Safety Alert'}"`
  });
});

export default router;
