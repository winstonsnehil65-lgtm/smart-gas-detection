import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useSound } from '../context/SoundContext';
import { useSocket } from '../context/SocketContext';
import {
  Flame,
  Volume2,
  VolumeX,
  Sun,
  Moon,
  Globe,
  User,
  LogOut,
  ShieldAlert,
  Radio,
  Mic,
  MessageSquareCode
} from 'lucide-react';

export const Navbar = ({ onOpenVoice, onOpenChatbot, onNavigateToAuth }) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang, t } = useLanguage();
  const { soundMuted, toggleSoundMute, sirenPlaying } = useSound();
  const { connected, systemState } = useSocket();
  const [profileOpen, setProfileOpen] = useState(false);

  const hasDanger = systemState.emergencyEvacuationTriggered || systemState.activeLeakCount > 0;

  return (
    <header className={`sticky top-0 z-40 w-full transition-colors duration-300 ${hasDanger ? 'bg-red-950/95 border-b border-red-600/50 animate-glow-red' : 'bg-slate-900/90 dark:bg-slate-900/90 bg-white/90 border-b border-slate-800 dark:border-slate-800 border-slate-200'} backdrop-blur-md`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & SCADA Brand */}
          <div className="flex items-center space-x-3">
            <div className="relative p-2 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 shadow-lg shadow-cyan-500/20">
              <Flame className="w-6 h-6 text-white animate-pulse" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent">
                  GASGUARD
                </span>
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800/60">
                  SCADA v3.2
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-mono tracking-wide uppercase">
                Smart Leak Detection & AI Telemetry
              </p>
            </div>
          </div>

          {/* Telemetry Pulse Badge */}
          <div className="hidden md:flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700">
            <Radio className={`w-3.5 h-3.5 ${connected ? 'text-emerald-400 animate-pulse' : 'text-amber-400'}`} />
            <span className="text-xs font-mono text-slate-300">
              {connected ? 'SOCKET: ONLINE (200ms)' : 'LOCAL SIMULATOR'}
            </span>
          </div>

          {/* Controls & Quick Actions */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            
            {/* Voice Assistant Trigger */}
            <button
              onClick={onOpenVoice}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-400 border border-slate-700 transition"
              title={t('voiceAssistant')}
            >
              <Mic className="w-4 h-4" />
            </button>

            {/* AI Safety Chatbot Trigger */}
            <button
              onClick={onOpenChatbot}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-teal-400 border border-slate-700 transition"
              title={t('aiTroubleshooter')}
            >
              <MessageSquareCode className="w-4 h-4" />
            </button>

            {/* Siren Mute / Unmute */}
            <button
              onClick={toggleSoundMute}
              className={`p-2 rounded-lg border transition ${sirenPlaying ? 'bg-red-600 text-white border-red-500 animate-bounce' : soundMuted ? 'bg-slate-800 text-slate-400 border-slate-700' : 'bg-emerald-950 text-emerald-400 border-emerald-800'}`}
              title={soundMuted ? 'Unmute Audio Siren' : 'Mute Siren'}
            >
              {soundMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            {/* Language Selector */}
            <div className="relative">
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                className="bg-slate-800 text-xs font-mono text-slate-200 border border-slate-700 rounded-lg px-2 py-1.5 focus:outline-none focus:border-cyan-500 cursor-pointer"
              >
                <option value="en">EN 🇺🇸</option>
                <option value="es">ES 🇪🇸</option>
                <option value="hi">HI 🇮🇳</option>
                <option value="de">DE 🇩🇪</option>
                <option value="fr">FR 🇫🇷</option>
              </select>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition"
              title="Toggle Dark / Light Mode"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-cyan-400" />}
            </button>

            {/* User Profile */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center space-x-2 p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 transition"
                >
                  <div className="w-7 h-7 rounded-full bg-cyan-600 flex items-center justify-center text-xs font-bold text-white">
                    {user.name.charAt(0)}
                  </div>
                  <span className="hidden sm:inline text-xs font-medium text-slate-200">{user.name}</span>
                </button>

                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-xl bg-slate-900 border border-slate-800 shadow-2xl p-2 z-50">
                    <div className="px-3 py-2 border-b border-slate-800">
                      <p className="text-xs font-semibold text-white">{user.name}</p>
                      <p className="text-[11px] text-slate-400 truncate">{user.email}</p>
                      <span className="inline-block mt-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800">
                        ROLE: {user.role.toUpperCase()}
                      </span>
                    </div>
                    <button
                      onClick={() => { logout(); setProfileOpen(false); }}
                      className="w-full mt-2 flex items-center space-x-2 px-3 py-2 text-xs text-red-400 hover:bg-red-950/40 rounded-lg transition"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Log Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={onNavigateToAuth}
                className="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-xs font-semibold text-white transition shadow-lg shadow-cyan-600/20"
              >
                Sign In
              </button>
            )}

          </div>

        </div>
      </div>
    </header>
  );
};
