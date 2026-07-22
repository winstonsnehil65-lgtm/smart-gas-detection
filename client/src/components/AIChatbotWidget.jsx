import React, { useState } from 'react';
import { MessageSquareCode, X, Send, Bot, User } from 'lucide-react';

export const AIChatbotWidget = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: 'Hello! I am GasGuard AI Safety & Troubleshooting Assistant. Ask me anything about MQ sensor calibration, gas safety protocols, ESP32 wiring, or leak troubleshooting.'
    }
  ]);
  const [input, setInput] = useState('');

  if (!isOpen) return null;

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input.trim();
    setMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setInput('');

    // Generate intelligent AI response
    setTimeout(() => {
      let botAnswer = "For general gas safety: Ensure immediate ventilation, refrain from flipping electric switches, and close the main solenoid valve.";

      const q = userText.toLowerCase();
      if (q.includes('mq-2') || q.includes('mq2')) {
        botAnswer = "MQ-2 sensors detect LPG, Smoke, Propane, Hydrogen, and Methane. They output analog voltage (0-3.3V / 5V) proportional to PPM. Pre-heat requirement is 24-48 hours for new sensors, with calibration RL resistor usually set around 20kΩ.";
      } else if (q.includes('mq-5') || q.includes('mq5')) {
        botAnswer = "MQ-5 is highly sensitive to Natural Gas (CNG/Methane) and LPG. It has lower cross-sensitivity to alcohol and smoke compared to MQ-2, making it optimal for laboratory gas pipelines.";
      } else if (q.includes('esp32') || q.includes('wiring') || q.includes('arduino')) {
        botAnswer = "ESP32 Wiring Guide: Connect MQ Sensor VCC -> 5V, GND -> GND, AO (Analog Out) -> ESP32 GPIO 34 (ADC1_CH6). Note: ESP32 ADC max voltage is 3.3V, so use a voltage divider if operating sensor VCC at 5V.";
      } else if (q.includes('inhalation') || q.includes('first aid')) {
        botAnswer = "FIRST AID FOR GAS INHALATION: 1) Move victim to fresh air immediately. 2) Loosen tight clothing around neck. 3) Administer oxygen if trained. 4) Call Emergency Services (911). 5) Perform CPR if victim is non-responsive.";
      } else if (q.includes('mqtt') || q.includes('raspberry')) {
        botAnswer = "MQTT Payload Format for GasGuard: Publish JSON payload to topic 'gasguard/telemetry' with keys { deviceId: 'DEV-MQ2-101', ppm: 250, temp: 24.5, humidity: 50 } using port 1883 or 8883 (SSL).";
      }

      setMessages(prev => [...prev, { sender: 'bot', text: botAnswer }]);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 w-80 sm:w-96 bg-slate-900 border border-teal-500/40 rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[480px]">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-950 to-slate-900 p-3 border-b border-teal-800/60 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="p-1.5 rounded-lg bg-teal-900 text-teal-300">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-xs text-white">GasGuard AI Assistant</h4>
            <p className="text-[10px] text-teal-400">Troubleshooting & Safety Expert</p>
          </div>
        </div>
        <button onClick={onClose} className="text-slate-400 hover:text-white p-1">
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 p-3 overflow-y-auto space-y-3 bg-slate-950/60">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`flex items-start space-x-2 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {m.sender === 'bot' && (
              <div className="w-6 h-6 rounded-full bg-teal-900 text-teal-300 flex items-center justify-center text-[10px] shrink-0">
                AI
              </div>
            )}
            <div
              className={`p-2.5 rounded-xl text-xs max-w-[80%] leading-relaxed ${
                m.sender === 'user'
                  ? 'bg-cyan-600 text-white rounded-br-none'
                  : 'bg-slate-800 text-slate-200 border border-slate-700 rounded-bl-none'
              }`}
            >
              {m.text}
            </div>
            {m.sender === 'user' && (
              <div className="w-6 h-6 rounded-full bg-cyan-900 text-cyan-300 flex items-center justify-center text-[10px] shrink-0">
                You
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Quick Prompts */}
      <div className="p-2 bg-slate-900 border-t border-slate-800 flex overflow-x-auto gap-1 text-[10px]">
        {['MQ-2 vs MQ-5', 'ESP32 Wiring', 'First Aid', 'MQTT Format'].map(chip => (
          <button
            key={chip}
            onClick={() => setInput(chip)}
            className="px-2 py-0.5 rounded bg-slate-800 text-teal-400 border border-slate-700 whitespace-nowrap hover:bg-slate-700"
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSend} className="p-2.5 bg-slate-900 border-t border-slate-800 flex items-center space-x-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask AI safety question..."
          className="flex-1 bg-slate-950 text-xs text-white px-3 py-2 rounded-xl border border-slate-700 focus:outline-none focus:border-teal-500"
        />
        <button
          type="submit"
          className="p-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white transition shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>

    </div>
  );
};
