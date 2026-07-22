import React from 'react';
import {
  Flame,
  ShieldCheck,
  Cpu,
  Activity,
  Zap,
  BellRing,
  ArrowRight,
  CheckCircle,
  Radio,
  FileSpreadsheet
} from 'lucide-react';
import { useSocket } from '../context/SocketContext';

export const HomeLanding = ({ onNavigateDashboard, onNavigateAuth }) => {
  const { devices } = useSocket();

  return (
    <div className="space-y-16 py-6 px-4 max-w-7xl mx-auto">
      
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border border-slate-800 p-8 md:p-14 text-center space-y-6 shadow-2xl">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-800 text-cyan-400 text-xs font-mono">
          <Radio className="w-3.5 h-3.5 animate-pulse" />
          <span>Industrial SCADA Sensor Monitoring Platform</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-tight">
          Next-Gen <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent">Smart Gas Leak Detection</span> & Safety Core
        </h1>

        <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          Simulate and integrate real-time gas sensors (MQ-2, MQ-5, MQ-135) with ESP32, Arduino, and Raspberry Pi across Homes, Laboratories, Factories, and Hospitals.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={onNavigateDashboard}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-sm shadow-xl shadow-cyan-500/25 flex items-center justify-center space-x-2 transition transform active:scale-95"
          >
            <span>Live SCADA Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={onNavigateAuth}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-sm transition"
          >
            Get Started / Sign In
          </button>
        </div>

        {/* Real-time Hero Live Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-10 text-left border-t border-slate-800/80 max-w-4xl mx-auto">
          <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800">
            <span className="text-[11px] font-mono text-slate-400 uppercase">Active Sensors</span>
            <p className="text-2xl font-extrabold text-white mt-1">{devices.length} Nodes</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800">
            <span className="text-[11px] font-mono text-slate-400 uppercase">Latency Response</span>
            <p className="text-2xl font-extrabold text-cyan-400 mt-1">&lt; 150 ms</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800">
            <span className="text-[11px] font-mono text-slate-400 uppercase">AI Prediction Accuracy</span>
            <p className="text-2xl font-extrabold text-emerald-400 mt-1">94.8%</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800">
            <span className="text-[11px] font-mono text-slate-400 uppercase">Emergency Valve</span>
            <p className="text-2xl font-extrabold text-teal-400 mt-1">Automated</p>
          </div>
        </div>
      </div>

      {/* Sensor Compatibility Grid */}
      <div className="space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-white">Supported IoT Hardware & Sensors</h2>
          <p className="text-xs text-slate-400 font-mono">Plug-and-play integration via MQTT, WebSockets & REST API</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 hover:border-cyan-500/50 transition">
            <div className="w-10 h-10 rounded-xl bg-orange-950 text-orange-400 flex items-center justify-center">
              <Flame className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-lg text-white">MQ-2 (Smoke & LPG)</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Detects Liquefied Petroleum Gas, Iso-butane, Propane, Smoke, and Combustible Hydrogen gases in residential kitchens and medical vaults.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 hover:border-cyan-500/50 transition">
            <div className="w-10 h-10 rounded-xl bg-blue-950 text-cyan-400 flex items-center justify-center">
              <Activity className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-lg text-white">MQ-5 (Natural Gas / CNG)</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              High sensitivity to Methane (CH4) and Natural Gas pipelines in chemical laboratories, boiler rooms, and utility lines.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 hover:border-cyan-500/50 transition">
            <div className="w-10 h-10 rounded-xl bg-teal-950 text-teal-400 flex items-center justify-center">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-lg text-white">MQ-135 (Air Quality Index)</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Monitors Toxic Gases like Ammonia (NH3), Nitrides, Benzene, Carbon Monoxide (CO), and airborne hazardous vapors in industrial factories.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
