import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

import authRoutes from './routes/auth.js';
import deviceRoutes from './routes/devices.js';
import alertRoutes from './routes/alerts.js';
import analyticsRoutes from './routes/analytics.js';
import adminRoutes from './routes/admin.js';

import { initSensorSimulator, updateTelemetryData } from './services/sensorSimulator.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE']
  }
});

const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/devices', deviceRoutes);
app.use('/api/alerts', alertRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/admin', adminRoutes);

// Health check & Documentation endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ONLINE',
    system: 'GasGuard SCADA Industrial Core',
    timestamp: new Date().toISOString(),
    supportedSensors: ['MQ-2', 'MQ-5', 'MQ-135', 'ESP32', 'Arduino', 'Raspberry Pi'],
    activeWebSockets: io.engine.clientsCount
  });
});

// Initialize Socket.io sensor simulator
initSensorSimulator(io);

io.on('connection', (socket) => {
  console.log(`[Socket.io] Client connected: ${socket.id}`);
  
  // Immediately push fresh telemetry data to new client
  socket.emit('telemetry_update', updateTelemetryData());

  socket.on('disconnect', () => {
    console.log(`[Socket.io] Client disconnected: ${socket.id}`);
  });
});

// Serve frontend client static build if present
const clientBuildPath = path.join(__dirname, '../client/dist');
app.use(express.static(clientBuildPath));

app.get('*', (req, res) => {
  if (!req.path.startsWith('/api')) {
    const indexPath = path.join(clientBuildPath, 'index.html');
    res.sendFile(indexPath, (err) => {
      if (err) {
        res.send('GasGuard Backend API Server Online on Port ' + PORT + '. Frontend is running on Vite Dev Server (Port 5173).');
      }
    });
  }
});

httpServer.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`🔥 GasGuard SCADA Backend Server running on port ${PORT}`);
  console.log(`📡 WebSockets Active (Socket.io)`);
  console.log(`🌐 API Docs: http://localhost:${PORT}/api/health`);
  console.log(`=======================================================`);
});
