import React, { useState } from 'react';
import { useSocket } from '../context/SocketContext';
import {
  LineChart,
  Brain,
  Download,
  FileSpreadsheet,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Layers
} from 'lucide-react';

export const AnalyticsAI = () => {
  const { devices } = useSocket();
  const [timeframe, setTimeframe] = useState('24h');

  // Simulated AI predictions
  const predictions = devices.map(d => {
    const risk = Math.min(98, Math.round((d.ppm / d.thresholds.warning) * 45 + (d.temp - 20) * 1.2));
    let gasType = "Ambient Composition";
    if (d.type.includes("MQ-2")) gasType = d.ppm > 400 ? "LPG / Propane Gas" : "Combustible Smoke Traces";
    else if (d.type.includes("MQ-5")) gasType = d.ppm > 400 ? "Natural Gas (Methane)" : "Clean Natural Line";
    else if (d.type.includes("MQ-135")) gasType = d.ppm > 400 ? "Ammonia (NH3) / CO" : "Air Quality Index";

    return {
      id: d.id,
      name: d.name,
      zone: d.zone,
      ppm: d.ppm,
      risk,
      gasType,
      action: risk > 65 ? "Immediate pipe joint inspection recommended within 24h" : "Nominal operational drift; calibrate next monthly cycle"
    };
  });

  const downloadCSV = () => {
    window.open('/api/analytics/export/csv', '_blank');
  };

  const downloadPDFSimulated = () => {
    alert('Generating PDF SCADA Telemetry Report... Download starting!');
  };

  return (
    <div className="space-y-6">
      
      {/* Header & Export Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Brain className="w-6 h-6 text-teal-400" />
            AI Gas Leak Prediction & Statistical Analytics
          </h2>
          <p className="text-xs text-slate-400 font-mono">
            Machine Learning hazard prediction, gas classification & downloadable reports
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={downloadCSV}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-teal-400 border border-slate-700 font-bold text-xs flex items-center space-x-2 transition"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={downloadPDFSimulated}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 text-white font-bold text-xs shadow-lg shadow-teal-600/20 flex items-center space-x-2 transition"
          >
            <Download className="w-4 h-4" />
            <span>Download PDF Report</span>
          </button>
        </div>
      </div>

      {/* AI Prediction Matrix Cards */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <h3 className="font-bold text-base text-white">AI Neural Risk & Predictive Maintenance Model</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {predictions.map(pred => (
            <div key={pred.id} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-bold text-sm text-white">{pred.name}</h4>
                  <p className="text-[11px] text-slate-400">{pred.zone}</p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 font-mono">LEAK RISK</span>
                  <p className={`text-lg font-black font-mono ${pred.risk > 65 ? 'text-red-400' : 'text-emerald-400'}`}>
                    {pred.risk}%
                  </p>
                </div>
              </div>

              <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${pred.risk > 65 ? 'bg-red-500' : pred.risk > 35 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                  style={{ width: `${pred.risk}%` }}
                />
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs font-mono bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                <div>
                  <span className="text-[10px] text-slate-500 block">GAS CLASSIFICATION</span>
                  <span className="text-cyan-400 font-bold">{pred.gasType}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block">PREDICTIVE ACTION</span>
                  <span className="text-slate-300 text-[11px] leading-tight block">{pred.action}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
