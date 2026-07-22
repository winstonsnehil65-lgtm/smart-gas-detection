import express from 'express';
import jwt from 'jsonwebtoken';
import { db } from '../db/database.js';

const router = express.Router();
const JWT_SECRET = 'GASGUARD_SECRET_KEY_2026';

// Register User
router.post('/register', (req, res) => {
  const { name, email, password, role, department, phone } = req.body;
  
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required' });
  }

  const users = db.get('users');
  const existing = users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    return res.status(409).json({ error: 'User with this email already exists' });
  }

  const newUser = {
    id: `u-${Date.now()}`,
    name,
    email: email.toLowerCase(),
    passwordHash: password, // In prod bcrypt
    role: role || 'User',
    department: department || 'General Operations',
    phone: phone || '+1-800-555-0100',
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  db.set('users', users);

  const token = jwt.sign({ id: newUser.id, email: newUser.email, role: newUser.role }, JWT_SECRET, { expiresIn: '24h' });

  // Add audit log
  const logs = db.get('auditLogs');
  logs.unshift({
    id: `LOG-${Date.now().toString().slice(-5)}`,
    user: `${newUser.name} (${newUser.role})`,
    action: 'USER_REGISTER',
    details: `Created new account for ${newUser.email}`,
    ip: req.ip || '127.0.0.1',
    timestamp: new Date().toISOString()
  });
  db.set('auditLogs', logs.slice(0, 100));

  res.status(201).json({
    message: 'User registered successfully',
    token,
    user: { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role, department: newUser.department, phone: newUser.phone }
  });
});

// Login
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password required' });
  }

  const users = db.get('users');
  const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

  if (!user || user.passwordHash !== password) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '24h' });

  // Add audit log
  const logs = db.get('auditLogs');
  logs.unshift({
    id: `LOG-${Date.now().toString().slice(-5)}`,
    user: `${user.name} (${user.role})`,
    action: 'USER_LOGIN',
    details: `User logged in`,
    ip: req.ip || '127.0.0.1',
    timestamp: new Date().toISOString()
  });
  db.set('auditLogs', logs.slice(0, 100));

  res.json({
    message: 'Login successful',
    token,
    user: { id: user.id, name: user.name, email: user.email, role: user.role, department: user.department, phone: user.phone }
  });
});

// Forgot Password simulation
router.post('/forgot-password', (req, res) => {
  const { email } = req.body;
  const users = db.get('users');
  const user = users.find(u => u.email.toLowerCase() === (email || '').toLowerCase());

  if (!user) {
    return res.status(404).json({ error: 'No account found with this email' });
  }

  res.json({
    message: `Password reset instructions sent to ${email}. (Simulated token: RESET-${Math.floor(100000 + Math.random() * 900000)})`
  });
});

export default router;
