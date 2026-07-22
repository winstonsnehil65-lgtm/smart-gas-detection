import express from 'express';
import { db } from '../db/database.js';

const router = express.Router();

// Get users
router.get('/users', (req, res) => {
  const users = db.get('users').map(u => ({
    id: u.id,
    name: u.name,
    email: u.email,
    role: u.role,
    department: u.department,
    phone: u.phone,
    createdAt: u.createdAt
  }));
  res.json(users);
});

// Update user role
router.post('/users/:id/role', (req, res) => {
  const { id } = req.params;
  const { role } = req.body;
  const users = db.get('users');
  const user = users.find(u => u.id === id);

  if (!user) return res.status(404).json({ error: 'User not found' });

  user.role = role || 'User';
  db.set('users', users);

  // Add to audit logs
  const logs = db.get('auditLogs');
  logs.unshift({
    id: `LOG-${Date.now().toString().slice(-5)}`,
    user: 'ADMIN_SUPERUSER',
    action: 'USER_ROLE_UPDATED',
    details: `Updated role for ${user.email} to ${role}`,
    ip: req.ip || '127.0.0.1',
    timestamp: new Date().toISOString()
  });
  db.set('auditLogs', logs.slice(0, 100));

  res.json({ message: 'User role updated', user });
});

// Get Audit logs
router.get('/audit-logs', (req, res) => {
  res.json(db.get('auditLogs'));
});

// Backup database
router.get('/backup', (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Content-Disposition', `attachment; filename=gasguard_backup_${Date.now()}.json`);
  res.status(200).send(JSON.stringify(db.data, null, 2));
});

// Restore database
router.post('/restore', (req, res) => {
  const backupData = req.body;
  if (!backupData || !backupData.devices || !backupData.users) {
    return res.status(400).json({ error: 'Invalid backup dataset payload structure' });
  }

  db.data = backupData;
  db.save();

  const logs = db.get('auditLogs');
  logs.unshift({
    id: `LOG-${Date.now().toString().slice(-5)}`,
    user: 'ADMIN_SUPERUSER',
    action: 'DATABASE_RESTORED',
    details: 'System database restored from uploaded backup snapshot',
    ip: req.ip || '127.0.0.1',
    timestamp: new Date().toISOString()
  });
  db.set('auditLogs', logs.slice(0, 100));

  res.json({ message: 'Database successfully restored from backup snapshot' });
});

export default router;
