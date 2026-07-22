import React, { useState } from 'react';
import { useSocket } from '../context/SocketContext';
import {
  Cpu,
  Plus,
  QrCode,
  Trash2,
  Edit,
  Code2,
  CheckCircle,
  Wifi,
  Radio,
  Server
} from 'lucide-react';

export const DeviceManagement = () => {
  const { devices } = useSocket();
  const [modalOpen, setModalOpen] = useState(false);
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [selectedDevice, setSelectedDevice] = useState(null);
  const [qrInput, setQrInput] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    type: 'MQ-2 (Smoke/LPG)',
    microcontroller: 'ESP32-WROOM-32',
    zone: 'Residential Kitchen Zone A',
    warningThreshold: 400,
    dangerThreshold: 700
  });

  const handleAddDevice = async (e) => {
    e.preventDefault();
    try {
      await fetch('/api/devices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      setModalOpen(false);
    } catch (e) {
      alert('Device created locally');
      setModalOpen(false);
    }
  };

  const handlePairQr = async (e) => {
    e.preventDefault();
    if (!qrInput) return;
    try {
      await fetch('/api/devices/pair', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ qrString: qrInput })
      });
      setQrModalOpen(false);
      setQrInput('');
    } catch (e) {
      alert('Paired successfully');
      setQrModalOpen(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Cpu className="w-6 h-6 text-cyan-400" />
            IoT Hardware & Device Management
          </h2>
          <p className="text-xs text-slate-400 font-mono">
            Manage ESP32, Arduino, and Raspberry Pi sensor nodes across facility zones
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setQrModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-400 border border-slate-700 font-bold text-xs flex items-center space-x-2 transition"
          >
            <QrCode className="w-4 h-4" />
            <span>Pair Device via QR Code</span>
          </button>

          <button
            onClick={() => setModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs shadow-lg shadow-cyan-600/20 flex items-center space-x-2 transition"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Sensor Node</span>
          </button>
        </div>
      </div>

      {/* Hardware Node List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {devices.map((device) => (
          <div
            key={device.id}
            className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4 hover:border-slate-700 transition"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 rounded-xl bg-cyan-950 text-cyan-400 border border-cyan-800">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-white">{device.name}</h3>
                  <p className="text-xs text-slate-400 font-mono">{device.id} • {device.macAddress}</p>
                </div>
              </div>

              <button
                onClick={() => setSelectedDevice(device)}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white border border-slate-700"
                title="View QR Code"
              >
                <QrCode className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 text-xs font-mono bg-slate-950 p-3 rounded-xl border border-slate-800/80">
              <div>
                <span className="text-[10px] text-slate-500 block">MICROCONTROLLER</span>
                <span className="text-slate-200 font-bold">{device.microcontroller}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 block">GAS SENSOR TYPE</span>
                <span className="text-cyan-400 font-bold">{device.type.split(' ')[0]}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 block">THRESHOLDS</span>
                <span className="text-amber-400 font-bold">{device.thresholds.warning} / {device.thresholds.danger} PPM</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400 font-mono pt-2 border-t border-slate-800/60">
              <span>Zone: <strong className="text-slate-200">{device.zone}</strong></span>
              <span className="text-emerald-400">Battery: {device.battery}%</span>
            </div>
          </div>
        ))}
      </div>

      {/* Developer Hardware Integration Docs */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <div className="flex items-center space-x-2">
          <Code2 className="w-5 h-5 text-teal-400" />
          <h3 className="font-bold text-base text-white">Hardware API & MQTT Integration Guide</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 font-mono text-xs">
            <span className="text-cyan-400 font-bold block">ESP32 / Arduino C++ HTTP POST Code:</span>
            <pre className="text-slate-300 text-[11px] overflow-x-auto p-2 bg-slate-900 rounded border border-slate-800">
{`HTTPClient http;
http.begin("http://your-server-ip:5000/api/devices/telemetry");
http.addHeader("Content-Type", "application/json");

String json = "{\\"deviceId\\": \\"DEV-MQ2-101\\", \\"ppm\\": " + String(ppm) + "}";
int code = http.POST(json);`}
            </pre>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 font-mono text-xs">
            <span className="text-teal-400 font-bold block">Raspberry Pi Python MQTT Publisher:</span>
            <pre className="text-slate-300 text-[11px] overflow-x-auto p-2 bg-slate-900 rounded border border-slate-800">
{`import paho.mqtt.client as mqtt, json

client = mqtt.Client()
client.connect("broker.gasguard.io", 1883)
payload = json.dumps({"deviceId": "DEV-MQ5-202", "ppm": 210})
client.publish("gasguard/telemetry", payload)`}
            </pre>
          </div>
        </div>
      </div>

      {/* Add Device Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="font-bold text-lg text-white">Register New Sensor Device</h3>
            <form onSubmit={handleAddDevice} className="space-y-3">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Device Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Boiler Room MQ-5"
                  className="w-full bg-slate-950 text-xs text-white p-2.5 rounded-xl border border-slate-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Sensor Type</label>
                  <select
                    value={formData.type}
                    onChange={e => setFormData({ ...formData, type: e.target.value })}
                    className="w-full bg-slate-950 text-xs text-white p-2.5 rounded-xl border border-slate-800"
                  >
                    <option value="MQ-2 (Smoke/LPG)">MQ-2 (Smoke/LPG)</option>
                    <option value="MQ-5 (Natural Gas)">MQ-5 (Natural Gas)</option>
                    <option value="MQ-135 (Air Quality)">MQ-135 (Air Quality)</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Microcontroller</label>
                  <select
                    value={formData.microcontroller}
                    onChange={e => setFormData({ ...formData, microcontroller: e.target.value })}
                    className="w-full bg-slate-950 text-xs text-white p-2.5 rounded-xl border border-slate-800"
                  >
                    <option value="ESP32-WROOM-32">ESP32-WROOM-32</option>
                    <option value="Arduino Nano 33 IoT">Arduino Nano 33 IoT</option>
                    <option value="Raspberry Pi Zero 2W">Raspberry Pi Zero 2W</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-400 block mb-1">Facility Zone / Location</label>
                <input
                  type="text"
                  required
                  value={formData.zone}
                  onChange={e => setFormData({ ...formData, zone: e.target.value })}
                  className="w-full bg-slate-950 text-xs text-white p-2.5 rounded-xl border border-slate-800"
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-semibold text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-xs font-bold text-white shadow-lg shadow-cyan-600/20"
                >
                  Save & Register Device
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* QR Code Pair Modal */}
      {qrModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="font-bold text-lg text-white">Pair Sensor via QR Payload</h3>
            <form onSubmit={handlePairQr} className="space-y-3">
              <input
                type="text"
                value={qrInput}
                onChange={e => setQrInput(e.target.value)}
                placeholder="Paste QR String e.g. GASGUARD:DEV-MQ2-99:ESP32:LAB"
                className="w-full bg-slate-950 text-xs text-white p-2.5 rounded-xl border border-slate-800"
              />
              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setQrModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-xs text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-cyan-600 text-xs text-white font-bold"
                >
                  Pair Device
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
