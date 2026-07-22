import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useSocket } from '../context/SocketContext';
import {
  Home,
  LayoutDashboard,
  Cpu,
  BellRing,
  LineChart,
  MapPin,
  ClipboardCheck,
  ShieldCheck,
  Power
} from 'lucide-react';

export const Sidebar = ({ activeTab, setActiveTab }) => {
  const { t } = useLanguage();
  const { alerts, triggerEmergencyShutdown, resetEmergencyShutdown, systemState } = useSocket();

  const unackCount = alerts.filter(a => !a.acknowledged).length;

  const navItems = [
    { id: 'landing', label: 'Homepage', icon: Home },
    { id: 'dashboard', label: t('dashboard'), icon: LayoutDashboard },
    { id: 'devices', label: t('devices'), icon: Cpu },
    { id: 'alerts', label: t('alerts'), icon: BellRing, badge: unackCount > 0 ? unackCount : null },
    { id: 'analytics', label: t('analytics'), icon: LineChart },
    { id: 'map', label: t('map'), icon: MapPin },
    { id: 'safety', label: t('safety'), icon: ClipboardCheck },
    { id: 'admin', label: t('admin'), icon: ShieldCheck },
  ];

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col justify-between hidden md:flex min-h-[calc(100vh-4rem)]">
      <div className="p-4 space-y-1">
        <div className="px-3 py-2 text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">
          Navigation Control
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition duration-200 ${
                isActive
                  ? 'bg-gradient-to-r from-cyan-600/30 to-blue-600/20 text-cyan-400 border border-cyan-500/30 font-semibold shadow-md'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-red-600 text-white animate-pulse">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Emergency Valve Master Switch */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/60">
        <div className="p-3 rounded-xl bg-red-950/40 border border-red-900/60 text-center space-y-2">
          <div className="flex items-center justify-center space-x-2 text-red-400 text-xs font-extrabold uppercase tracking-wide">
            <Power className="w-4 h-4 animate-pulse" />
            <span>Master Valve Control</span>
          </div>
          
          {systemState.solenoidValveOpen ? (
            <button
              onClick={triggerEmergencyShutdown}
              className="w-full py-2 rounded-lg bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-lg shadow-red-600/30 transition transform active:scale-95 uppercase tracking-wider"
            >
              CLOSE VALVE NOW
            </button>
          ) : (
            <button
              onClick={resetEmergencyShutdown}
              className="w-full py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/30 transition transform active:scale-95 uppercase tracking-wider"
            >
              REOPEN VALVE
            </button>
          )}

          <p className="text-[10px] text-slate-400">
            {systemState.solenoidValveOpen ? 'Solenoid Valve: OPEN' : 'Solenoid Valve: CLOSED (ISOLATED)'}
          </p>
        </div>
      </div>
    </aside>
  );
};
