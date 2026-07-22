import React from 'react';

export const Footer = () => {
  return (
    <footer className="w-full bg-slate-950 border-t border-slate-900 py-6 px-4 text-center text-xs text-slate-500 font-mono">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <span className="text-slate-400 font-bold">GasGuard SCADA System</span> © 2026. All rights reserved.
        </div>
        <div className="flex items-center space-x-4">
          <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-cyan-400">MQ-2 / MQ-5 / MQ-135 Ready</span>
          <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-emerald-400">ESP32 / Arduino / RPi</span>
          <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-teal-400">AI ML Predictor v3.2</span>
        </div>
      </div>
    </footer>
  );
};
