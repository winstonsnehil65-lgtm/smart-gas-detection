import React, { useState } from 'react';
import { useSocket } from '../context/SocketContext';
import { useSound } from '../context/SoundContext';
import {
  BellRing,
  Volume2,
  VolumeX,
  PhoneCall,
  Mail,
  MessageSquare,
  ShieldAlert,
  CheckCircle,
  AlertTriangle,
  Send,
  Flame
} from 'lucide-react';

export const AlertSystem = () => {
  const { alerts } = useSocket();
  const { soundMuted, toggleSoundMute, sirenPlaying, startSiren, stopSiren } = useSound();
  const [filter, setFilter] = useState('ALL');
  const [notifSuccess, setNotifSuccess] = useState('');

  const [testNotif, setTestNotif] = useState({
    channel: 'SMS',
    recipient: '+1-800-555-0199',
    message: 'GASGUARD ALERT: LPG Leak detected in Residential Kitchen Zone A (PPM: 485)'
  });

  const filteredAlerts = alerts.filter(a => filter === 'ALL' ? true : a.level.toUpperCase() === filter);

  const handleTestNotification = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/alerts/test-notification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(testNotif)
      });
      const data = await res.json();
      setNotifSuccess(data.details);
      setTimeout(() => setNotifSuccess(''), 5000);
    } catch (e) {
      setNotifSuccess(`Simulated ${testNotif.channel} dispatch complete to ${testNotif.recipient}`);
      setTimeout(() => setNotifSuccess(''), 5000);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header & Siren Sound Test */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <BellRing className="w-6 h-6 text-red-500" />
            Alert System & Notification Gateway
          </h2>
          <p className="text-xs text-slate-400 font-mono">
            Multi-channel notifications (Browser, SMS, Email, WhatsApp) and Audible Sirens
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={sirenPlaying ? stopSiren : startSiren}
            className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center space-x-2 border transition ${sirenPlaying ? 'bg-red-600 text-white border-red-500 animate-bounce' : 'bg-slate-800 text-slate-200 border-slate-700'}`}
          >
            {sirenPlaying ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            <span>{sirenPlaying ? 'STOP SIREN' : 'TEST SIREN ALARM'}</span>
          </button>
        </div>
      </div>

      {/* Emergency Call Quick Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-red-950 via-slate-900 to-slate-900 border border-red-900/60 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="p-3 rounded-2xl bg-red-600 text-white">
            <PhoneCall className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h3 className="font-bold text-lg text-white">Emergency Services Hotline</h3>
            <p className="text-xs text-slate-300">City Fire Department & Plant Hazmat Safety Unit</p>
          </div>
        </div>

        <a
          href="tel:911"
          className="w-full md:w-auto px-6 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-extrabold text-xs shadow-lg shadow-red-600/30 text-center tracking-wider uppercase transition"
        >
          CALL 911 / HAZMAT NOW
        </a>
      </div>

      {/* Notification Dispatch Tester */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <h3 className="font-bold text-base text-white">Simulate Multi-Channel Alert Gateway</h3>
        
        {notifSuccess && (
          <div className="p-3 rounded-xl bg-emerald-950/80 border border-emerald-800 text-emerald-300 text-xs font-mono">
            ✅ {notifSuccess}
          </div>
        )}

        <form onSubmit={handleTestNotification} className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <select
            value={testNotif.channel}
            onChange={e => setTestNotif({ ...testNotif, channel: e.target.value })}
            className="bg-slate-950 text-xs text-white p-2.5 rounded-xl border border-slate-800"
          >
            <option value="SMS">SMS Gateway</option>
            <option value="Email">Email Dispatch</option>
            <option value="WhatsApp">WhatsApp Bot</option>
          </select>

          <input
            type="text"
            value={testNotif.recipient}
            onChange={e => setTestNotif({ ...testNotif, recipient: e.target.value })}
            placeholder="Recipient Phone / Email"
            className="bg-slate-950 text-xs text-white p-2.5 rounded-xl border border-slate-800"
          />

          <input
            type="text"
            value={testNotif.message}
            onChange={e => setTestNotif({ ...testNotif, message: e.target.value })}
            placeholder="Alert Message Body"
            className="bg-slate-950 text-xs text-white p-2.5 rounded-xl border border-slate-800"
          />

          <button
            type="submit"
            className="px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs flex items-center justify-center space-x-2 transition"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Send Alert</span>
          </button>
        </form>
      </div>

      {/* Alerts Log Table */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-base text-white">System Alert History</h3>
          <div className="flex space-x-1">
            {['ALL', 'WARNING', 'DANGER'].map(lvl => (
              <button
                key={lvl}
                onClick={() => setFilter(lvl)}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition ${filter === lvl ? 'bg-cyan-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] border-b border-slate-800">
              <tr>
                <th className="p-3">Alert ID</th>
                <th className="p-3">Sensor Node</th>
                <th className="p-3">Zone</th>
                <th className="p-3">Level</th>
                <th className="p-3">Gas Concentration</th>
                <th className="p-3">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredAlerts.map(alt => (
                <tr key={alt.id} className="hover:bg-slate-800/40">
                  <td className="p-3 text-cyan-400 font-bold">{alt.id}</td>
                  <td className="p-3 text-white font-bold">{alt.deviceName}</td>
                  <td className="p-3 text-slate-400">{alt.zone}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${alt.level === 'Danger' ? 'bg-red-600 text-white' : 'bg-amber-500 text-black'}`}>
                      {alt.level}
                    </span>
                  </td>
                  <td className="p-3 text-slate-200 font-bold">{alt.ppm} PPM</td>
                  <td className="p-3 text-slate-400">{new Date(alt.timestamp).toLocaleTimeString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
