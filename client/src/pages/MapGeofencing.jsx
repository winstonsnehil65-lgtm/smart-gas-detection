import React from 'react';
import { useSocket } from '../context/SocketContext';
import { MapPin, ShieldAlert, Navigation, Compass, Flame } from 'lucide-react';

export const MapGeofencing = () => {
  const { devices } = useSocket();

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <MapPin className="w-6 h-6 text-cyan-400" />
            Geofence & Facility Location Map
          </h2>
          <p className="text-xs text-slate-400 font-mono">
            Spatial monitoring of active sensor nodes and nearest emergency responder routes
          </p>
        </div>

        <div className="flex items-center space-x-2 text-xs font-mono px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300">
          <Compass className="w-4 h-4 text-cyan-400" />
          <span>GEOFENCE RADIUS: 500 Meters</span>
        </div>
      </div>

      {/* Simulated Interactive Map Container */}
      <div className="relative w-full h-96 rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden flex flex-col justify-between p-6 scada-grid-bg">
        
        {/* Top Overlay Badge */}
        <div className="flex items-center justify-between z-10">
          <div className="px-3 py-1.5 rounded-xl bg-slate-950/90 border border-slate-800 text-xs font-mono text-cyan-400 flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span>GPS GEOSPATIAL NODE STREAM</span>
          </div>

          <div className="px-3 py-1.5 rounded-xl bg-red-950/90 border border-red-800 text-xs font-mono text-red-400 flex items-center space-x-2">
            <Flame className="w-3.5 h-3.5" />
            <span>NEAREST FIRE STATION: 1.2 KM (EST 3 MINS)</span>
          </div>
        </div>

        {/* Sensor Node Markers Visualized on Map Canvas */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-auto z-10">
          {devices.map((device, idx) => {
            const isDanger = device.status === 'Danger';
            return (
              <div
                key={device.id}
                className={`p-4 rounded-xl border transition ${
                  isDanger
                    ? 'bg-red-950/80 border-red-600 animate-bounce text-white shadow-xl shadow-red-900/50'
                    : 'bg-slate-950/80 border-slate-800 text-slate-200'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <MapPin className={`w-4 h-4 ${isDanger ? 'text-white' : 'text-cyan-400'}`} />
                  <span className="font-bold text-xs truncate">{device.name}</span>
                </div>
                <p className="text-[10px] text-slate-400 mt-1 font-mono">{device.location.lat.toFixed(4)}, {device.location.lng.toFixed(4)}</p>
                <div className="mt-2 text-xs font-mono font-extrabold">
                  {device.ppm} PPM ({device.status})
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Legend */}
        <div className="flex items-center justify-between text-xs font-mono text-slate-400 z-10 border-t border-slate-800/80 pt-3">
          <span className="flex items-center"><span className="w-3 h-3 rounded-full bg-emerald-500 mr-1.5" /> Safe Zone</span>
          <span className="flex items-center"><span className="w-3 h-3 rounded-full bg-amber-500 mr-1.5" /> Warning Perimeter</span>
          <span className="flex items-center"><span className="w-3 h-3 rounded-full bg-red-600 mr-1.5" /> Active Danger Leak</span>
        </div>

      </div>

    </div>
  );
};
