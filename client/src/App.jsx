import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { SoundProvider } from './context/SoundContext';
import { SocketProvider } from './context/SocketContext';

import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { Footer } from './components/Footer';

import { HomeLanding } from './pages/HomeLanding';
import { LiveDashboard } from './pages/LiveDashboard';
import { DeviceManagement } from './pages/DeviceManagement';
import { AlertSystem } from './pages/AlertSystem';
import { AnalyticsAI } from './pages/AnalyticsAI';
import { MapGeofencing } from './pages/MapGeofencing';
import { SafetyChecklist } from './pages/SafetyChecklist';
import { AdminPanel } from './pages/AdminPanel';
import { AuthModal } from './pages/AuthModal';

import { VoiceAssistantModal } from './components/VoiceAssistantModal';
import { AIChatbotWidget } from './components/AIChatbotWidget';

export function AppContent() {
  const [activeTab, setActiveTab] = useState('landing');
  const [voiceOpen, setVoiceOpen] = useState(false);
  const [chatbotOpen, setChatbotOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 scada-grid-bg">
      <Navbar
        onOpenVoice={() => setVoiceOpen(true)}
        onOpenChatbot={() => setChatbotOpen(true)}
        onNavigateToAuth={() => setAuthOpen(true)}
      />

      <div className="flex-1 flex">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        <main className="flex-1 p-4 md:p-8 max-w-7xl mx-auto w-full">
          {activeTab === 'landing' && (
            <HomeLanding
              onNavigateDashboard={() => setActiveTab('dashboard')}
              onNavigateAuth={() => setAuthOpen(true)}
            />
          )}

          {activeTab === 'dashboard' && <LiveDashboard />}
          {activeTab === 'devices' && <DeviceManagement />}
          {activeTab === 'alerts' && <AlertSystem />}
          {activeTab === 'analytics' && <AnalyticsAI />}
          {activeTab === 'map' && <MapGeofencing />}
          {activeTab === 'safety' && <SafetyChecklist />}
          {activeTab === 'admin' && <AdminPanel />}
        </main>
      </div>

      <Footer />

      {/* Modals & Floating Widgets */}
      <VoiceAssistantModal isOpen={voiceOpen} onClose={() => setVoiceOpen(false)} />
      <AIChatbotWidget isOpen={chatbotOpen} onClose={() => setChatbotOpen(false)} />
      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <LanguageProvider>
          <SoundProvider>
            <SocketProvider>
              <AppContent />
            </SocketProvider>
          </SoundProvider>
        </LanguageProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}
