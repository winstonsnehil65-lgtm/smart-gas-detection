import React, { useEffect } from 'react';
import { useSocket } from '../context/SocketContext';
import { useSound } from '../context/SoundContext';
import {
  Flame,
  ShieldCheck,
  AlertTriangle,
  Radio,
  Thermometer,
  Droplets,
  Power,
  Zap,
  RefreshCw,
  Activity,
  Play,
  RotateCcw
} from 'lucide-react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export const LiveDashboard = () => {
  const { devices, systemState, simulateLeak, clearLeak, triggerEmergencyShutdown, resetEmergencyShutdown } = useSocket();
  const { startSiren, stopSiren, sirenPlaying } = useSound();

  const hasDanger = devices.some(d => d.status === 'Danger') || systemState.emergencyEvacuationTriggered;

  useEffect(() => {
    if (hasDanger) {
      startSiren();
    } else {
      stopSiren();
    }
  }, [hasDanger]);

  // Chart data setup
  const chartLabels = ['10s ago', '8s ago', '6s ago', '4s ago', '2s ago', 'NOW'];
  const colors = ['#06B6D4', '#10B981', '#F59E0B', '#EF4444'];

  const chartData = {
    labels: chartLabels,
    datasets: devices.map((dev, idx) => ({
      label: `${dev.name} (${dev.type.split(' ')[0]})`,
      data: [
        Math.max(80, dev.ppm - 30),
        Math.max(80, dev.ppm - 15),
        Math.max(80, dev.ppm - 25),
        Math.max(80, dev.ppm + 10),
        Math.max(80, dev.ppm - 5),
        dev.ppm
      ],
      borderColor: colors[idx % colors.length],
      backgroundColor: `${colors[idx % colors.length]}15`,
      fill: true,
      tension: 0.4
    }))
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: { color: '#94A3B8', font: { family: 'Fira Code', size: 11 } }
      },
      tooltip: { mode: 'index', intersect: false }
    },
    scales: {
      x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#64748B' } },
      y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#64748B' }, min: 50, max: 1200 }
    }
  };

  return (
    <div className="space-y-6">
      
      {/* SCADA Main Status Banner */}
      <div className={`p-6 rounded-2xl border transition-all duration-300 ${
        hasDanger
          ? 'bg-red-950/80 border-red-600 shadow-2xl shadow-red-900/50 animate-glow-red'
          : 'bg-slate-900 border-slate-800'
      }`}>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className={`p-3 rounded-2xl ${hasDanger ? 'bg-red-600 text-white animate-bounce' : 'bg-emerald-950 text-emerald-400 border border-emerald-800'}`}>
              {hasDanger ? <AlertTriangle className="w-8 h-8" /> : <ShieldCheck className="w-8 h-8" />}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">
                  OVERALL SCADA TELEMETRY STATUS
                </span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono ${hasDanger ? 'bg-red-600 text-white animate-pulse' : 'bg-emerald-950 text-emerald-400 border border-emerald-800'}`}>
                  {hasDanger ? 'CRITICAL LEAK DETECTED' : 'NOMINAL SAFE STATE'}
                </span>
              </div>
              <h2 className="text-2xl font-black text-white mt-1">
                {hasDanger ? 'DANGER: Gas Concentration Exceeds Threshold!' : 'All Facility Zones Operating Safely'}
              </h2>
            </div>
          </div>

          <div className="flex items-center space-x-3 w-full md:w-auto">
            {systemState.solenoidValveOpen ? (
              <button
                onClick={triggerEmergencyShutdown}
                className="w-full md:w-auto px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-lg shadow-red-600/30 transition uppercase tracking-wider"
              >
                EMERGENCY VALVE SHUTDOWN
              </button>
            ) : (
              <button
                onClick={resetEmergencyShutdown}
                className="w-full md:w-auto px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/30 transition uppercase tracking-wider"
              >
                RESTART VALVE OPERATIONAL
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Sensor Telemetry Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {devices.map((device) => {
          const isDanger = device.status === 'Danger';
          const isWarning = device.status === 'Warning';

          return (
            <div
              key={device.id}
              className={`p-5 rounded-2xl border transition duration-300 relative overflow-hidden ${
                isDanger
                  ? 'bg-red-950/40 border-red-600 shadow-xl shadow-red-950/50'
                  : isWarning
                  ? 'bg-amber-950/40 border-amber-500 shadow-xl shadow-amber-950/40'
                  : 'bg-slate-900 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-slate-400 uppercase font-bold">{device.microcontroller}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold font-mono ${
                    isDanger
                      ? 'bg-red-600 text-white animate-pulse'
                      : isWarning
                      ? 'bg-amber-500 text-black'
                      : 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                  }`}
                >
                  {device.status.toUpperCase()}
                </span>
              </div>

              <div className="mt-3 space-y-1">
                <h3 className="font-bold text-sm text-white truncate">{device.name}</h3>
                <p className="text-[11px] text-slate-400">{device.zone}</p>
              </div>

              <div className="mt-4 flex items-baseline justify-between border-t border-slate-800/80 pt-3">
                <div>
                  <span className="text-[10px] text-slate-400 font-mono">GAS CONCENTRATION</span>
                  <div className="flex items-baseline space-x-1">
                    <span className={`text-3xl font-extrabold font-mono ${isDanger ? 'text-red-400' : isWarning ? 'text-amber-400' : 'text-cyan-400'}`}>
                      {device.ppm}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">PPM</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-slate-400 font-mono">TEMP / HUMID</span>
                  <div className="flex items-center space-x-2 text-xs text-slate-300 font-mono mt-1">
                    <span className="flex items-center"><Thermometer className="w-3 h-3 text-amber-400 mr-0.5" />{device.temp}°C</span>
                    <span className="flex items-center"><Droplets className="w-3 h-3 text-cyan-400 mr-0.5" />{device.humidity}%</span>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="mt-4 flex items-center gap-2 pt-2 border-t border-slate-800/60">
                {isDanger ? (
                  <button
                    onClick={() => clearLeak(device.id)}
                    className="w-full py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-400 font-mono text-[11px] border border-slate-700 transition flex items-center justify-center space-x-1"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Clear Leak</span>
                  </button>
                ) : (
                  <button
                    onClick={() => simulateLeak(device.id, 850)}
                    className="w-full py-1.5 rounded-lg bg-red-950/60 hover:bg-red-900 text-red-400 font-mono text-[11px] border border-red-800/60 transition flex items-center justify-center space-x-1"
                  >
                    <Play className="w-3 h-3" />
                    <span>Inject Leak</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Real-time Streaming Chart */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-base text-white">Live Gas PPM Waveform</h3>
            <p className="text-xs text-slate-400 font-mono">Continuous Socket.io SCADA Stream</p>
          </div>
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-xs font-mono text-emerald-400">STREAMING</span>
          </div>
        </div>

        <div className="h-72 w-full">
          <Line data={chartData} options={chartOptions} />
        </div>
      </div>

      {/* Industrial Actuator & Solenoid Valve Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-sm text-white flex items-center gap-2">
              <Power className="w-4 h-4 text-cyan-400" />
              Solenoid Gas Valve Actuator
            </h4>
            <span className={`px-2.5 py-1 rounded text-xs font-bold font-mono ${systemState.solenoidValveOpen ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-red-950 text-red-400 border border-red-800'}`}>
              {systemState.solenoidValveOpen ? 'OPEN (FLOWING)' : 'CLOSED (ISOLATED)'}
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Automated magnetic cutoff valve situated at the main supply pipe. Closes instantly upon danger PPM threshold detection.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-sm text-white flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-teal-400" />
              Emergency Exhaust Ventilation
            </h4>
            <span className={`px-2.5 py-1 rounded text-xs font-bold font-mono ${systemState.exhaustFansActive ? 'bg-red-600 text-white animate-pulse' : 'bg-slate-800 text-slate-400'}`}>
              {systemState.exhaustFansActive ? 'ACTIVE (100% FAN SPEED)' : 'STANDBY MODE'}
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Industrial extraction blowers automatically purge flammable gases outside facility grounds when gas concentration rises.
          </p>
        </div>
      </div>

    </div>
  );
};
