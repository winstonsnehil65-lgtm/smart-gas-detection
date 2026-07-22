import React, { useState } from 'react';
import { ClipboardCheck, HeartPulse, ShieldAlert, CheckSquare, Square, AlertOctagon } from 'lucide-react';

export const SafetyChecklist = () => {
  const [items, setItems] = useState([
    { id: 1, text: "Verify Master Solenoid Shut-Off Valve opens and closes smoothly.", checked: true, category: "Maintenance" },
    { id: 2, text: "Check MQ-2/MQ-5 sensor calibration voltage (0.4V to 3.3V).", checked: true, category: "Sensors" },
    { id: 3, text: "Inspect exhaust ventilation fans and duct airflow velocity.", checked: false, category: "Ventilation" },
    { id: 4, text: "Confirm emergency siren horn output level (>85 dB).", checked: true, category: "Audible Alarm" },
    { id: 5, text: "Validate SMS & WhatsApp gateway dispatch to safety manager phone numbers.", checked: false, category: "Notifications" },
    { id: 6, text: "Ensure emergency oxygen kit and first aid respirators are stocked.", checked: true, category: "First Aid" }
  ]);

  const toggleCheck = (id) => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, checked: !i.checked } : i));
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <ClipboardCheck className="w-6 h-6 text-emerald-400" />
          Safety Checklist & Emergency Protocol
        </h2>
        <p className="text-xs text-slate-400 font-mono">
          Gas safety compliance verification & emergency action procedures
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Compliance Checklist */}
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <h3 className="font-bold text-base text-white">Daily Operational Safety Audit</h3>
          
          <div className="space-y-2">
            {items.map(item => (
              <div
                key={item.id}
                onClick={() => toggleCheck(item.id)}
                className={`p-3 rounded-xl border flex items-center space-x-3 cursor-pointer transition ${
                  item.checked ? 'bg-slate-950/80 border-slate-800 text-slate-300' : 'bg-slate-800/40 border-slate-700 text-white'
                }`}
              >
                {item.checked ? (
                  <CheckSquare className="w-5 h-5 text-emerald-400 shrink-0" />
                ) : (
                  <Square className="w-5 h-5 text-slate-500 shrink-0" />
                )}
                <span className={`text-xs ${item.checked ? 'line-through text-slate-500' : 'font-medium'}`}>
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* First Aid & Evacuation Guidelines */}
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center space-x-2 text-red-400">
            <HeartPulse className="w-5 h-5" />
            <h3 className="font-bold text-base text-white">Gas Inhalation First Aid Protocols</h3>
          </div>

          <div className="space-y-3 text-xs text-slate-300">
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <span className="font-bold text-cyan-400">1. Immediate Evacuation</span>
              <p>Escort victim out of the contaminated room into open fresh air. Do not turn electrical switches on or off during evacuation.</p>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <span className="font-bold text-amber-400">2. Airway & Oxygenation</span>
              <p>Loosen tight collars or belts. If victim is breathing with difficulty, administer medical-grade emergency oxygen mask.</p>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <span className="font-bold text-red-400">3. Emergency Services Notification</span>
              <p>Dial 911 or plant emergency hotline. State exact gas type (LPG, Natural Gas, Carbon Monoxide) and victim condition.</p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
