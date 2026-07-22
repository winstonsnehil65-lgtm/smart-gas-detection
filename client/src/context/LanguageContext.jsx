import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

const translations = {
  en: {
    dashboard: "Live SCADA Dashboard",
    devices: "IoT Devices",
    alerts: "Alert Center",
    analytics: "AI Analytics & Reports",
    map: "Geofence Map",
    safety: "Safety Checklist",
    admin: "Admin Control",
    emergencyShutdown: "EMERGENCY SHUTDOWN",
    systemStatus: "System Telemetry",
    safe: "SAFE",
    warning: "WARNING",
    danger: "DANGER",
    simulateLeak: "Simulate Gas Leak",
    clearLeak: "Clear Leak State",
    gasPpm: "Gas PPM Level",
    temperature: "Temperature",
    humidity: "Humidity",
    voiceAssistant: "Voice Assistant",
    aiTroubleshooter: "AI Safety Bot"
  },
  es: {
    dashboard: "Panel SCADA en Vivo",
    devices: "Dispositivos IoT",
    alerts: "Centro de Alertas",
    analytics: "Analítica e Informes IA",
    map: "Mapa de Geocerca",
    safety: "Lista de Seguridad",
    admin: "Control Administrador",
    emergencyShutdown: "APAGADO DE EMERGENCIA",
    systemStatus: "Telemetría del Sistema",
    safe: "SEGURO",
    warning: "ADVERTENCIA",
    danger: "PELIGRO",
    simulateLeak: "Simular Fuga de Gas",
    clearLeak: "Limpiar Estado de Fuga",
    gasPpm: "Nivel de Gas PPM",
    temperature: "Temperatura",
    humidity: "Humedad",
    voiceAssistant: "Asistente de Voz",
    aiTroubleshooter: "Bot de Seguridad IA"
  },
  hi: {
    dashboard: "लाइव SCADA डैशबोर्ड",
    devices: "IoT उपकरण",
    alerts: "अलर्ट केंद्र",
    analytics: "AI विश्लेषण और रिपोर्ट",
    map: "जियोफेंस मानचित्र",
    safety: "सुरक्षा जांच सूची",
    admin: "एडमिन नियंत्रण",
    emergencyShutdown: "आपातकालीन शटडाउन",
    systemStatus: "सिस्टम टेलीमेट्री",
    safe: "सुरक्षित",
    warning: "चेतावनी",
    danger: "खतरा",
    simulateLeak: "गैस लीक का अनुकरण करें",
    clearLeak: "लीक स्थिति रीसेट करें",
    gasPpm: "गैस पीपीएम स्तर",
    temperature: "तापमान",
    humidity: "आर्द्रता",
    voiceAssistant: "वॉयस असिस्टेंट",
    aiTroubleshooter: "AI सुरक्षा बोट"
  },
  de: {
    dashboard: "Live SCADA Dashboard",
    devices: "IoT-Geräte",
    alerts: "Alarmzentrum",
    analytics: "KI-Analytik & Berichte",
    map: "Geofence-Karte",
    safety: "Sicherheits-Checkliste",
    admin: "Admin-Steuerung",
    emergencyShutdown: "NOT-AUS SCHALTUNG",
    systemStatus: "Systemtelemetrie",
    safe: "SICHER",
    warning: "WARNUNG",
    danger: "GEFAHR",
    simulateLeak: "Gasleck simulieren",
    clearLeak: "Leck zurücksetzen",
    gasPpm: "Gas-PPM-Wert",
    temperature: "Temperatur",
    humidity: "Luftfeuchtigkeit",
    voiceAssistant: "Sprachassistent",
    aiTroubleshooter: "KI-Sicherheits-Bot"
  },
  fr: {
    dashboard: "Tableau de Bord SCADA",
    devices: "Appareils IoT",
    alerts: "Centre d'Alertes",
    analytics: "Analytique IA & Rapports",
    map: "Carte de Géofencing",
    safety: "Liste de Sécurité",
    admin: "Panneau d'Administration",
    emergencyShutdown: "ARRÊT D'URGENCE",
    systemStatus: "Télémétrie Système",
    safe: "SÉCURISÉ",
    warning: "AVERTISSEMENT",
    danger: "DANGER",
    simulateLeak: "Simuler Fuite de Gaz",
    clearLeak: "Rétablir l'État",
    gasPpm: "Niveau Gaz PPM",
    temperature: "Température",
    humidity: "Humidité",
    voiceAssistant: "Assistant Vocal",
    aiTroubleshooter: "Bot de Sécurité IA"
  }
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState('en');

  const t = (key) => {
    return translations[lang]?.[key] || translations.en[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
