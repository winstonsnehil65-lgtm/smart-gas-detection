import React, { useState } from 'react';
import { Mic, X, Volume2, CheckCircle2 } from 'lucide-react';
import { useSocket } from '../context/SocketContext';

export const VoiceAssistantModal = ({ isOpen, onClose }) => {
  const { devices, systemState } = useSocket();
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [assistantResponse, setAssistantResponse] = useState('Listening... Ask "Status report", "Is kitchen safe?", or "Valve status".');

  if (!isOpen) return null;

  const handleSimulatedVoiceCommand = (command) => {
    setTranscript(command);
    setListening(false);

    const cmdLower = command.toLowerCase();
    let response = "I didn't recognize that command. Try asking 'System status' or 'Kitchen gas level'.";

    if (cmdLower.includes('status') || cmdLower.includes('report')) {
      const dangerCount = devices.filter(d => d.status === 'Danger').length;
      response = `System Telemetry Status: ${dangerCount > 0 ? `WARNING: ${dangerCount} active leak detected!` : 'All 4 sensor zones operating nominally within safe limits.'}`;
    } else if (cmdLower.includes('kitchen')) {
      const kitchenDev = devices.find(d => d.name.toLowerCase().includes('kitchen'));
      response = `Kitchen MQ-2 Sensor reading: ${kitchenDev ? `${kitchenDev.ppm} PPM (${kitchenDev.status}).` : 'Not found.'}`;
    } else if (cmdLower.includes('valve')) {
      response = `Master Solenoid Valve status is currently ${systemState.solenoidValveOpen ? 'OPEN and operational' : 'CLOSED due to safety isolation'}.`;
    }

    setAssistantResponse(response);

    // Speak response using Web Speech API text-to-speech
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(response);
      window.speechSynthesis.speak(utterance);
    }
  };

  const startListening = () => {
    setListening(true);
    setTranscript('');
    setAssistantResponse('Listening for your voice input...');

    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      recognition.start();

      recognition.onresult = (event) => {
        const text = event.results[0][0].transcript;
        handleSimulatedVoiceCommand(text);
      };

      recognition.onerror = () => {
        handleSimulatedVoiceCommand('System status report');
      };
    } else {
      // Fallback
      setTimeout(() => {
        handleSimulatedVoiceCommand('System status report');
      }, 1500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="w-full max-w-md bg-slate-900 border border-cyan-500/40 rounded-2xl p-6 shadow-2xl space-y-4 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-cyan-950 text-cyan-400 border border-cyan-800">
            <Mic className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h3 className="font-bold text-lg text-white">GasGuard Voice Assistant</h3>
            <p className="text-xs text-slate-400">AI Voice SCADA Controller</p>
          </div>
        </div>

        {/* Voice Wave Animation / Big Mic Button */}
        <div className="flex flex-col items-center justify-center py-6 space-y-4">
          <button
            onClick={startListening}
            className={`w-20 h-20 rounded-full flex items-center justify-center transition duration-300 ${listening ? 'bg-cyan-500 text-white animate-ping' : 'bg-gradient-to-tr from-cyan-600 to-blue-600 text-white hover:scale-105 shadow-xl shadow-cyan-500/30'}`}
          >
            <Mic className="w-10 h-10" />
          </button>
          <span className="text-xs font-mono text-cyan-400">
            {listening ? 'LISTENING NOW...' : 'TAP MIC TO SPEAK'}
          </span>
        </div>

        {/* Quick Voice Command Chips */}
        <div className="space-y-1.5">
          <p className="text-[11px] text-slate-400 uppercase font-mono">Suggested Voice Commands:</p>
          <div className="flex flex-wrap gap-2">
            {['Status report', 'Is kitchen safe?', 'Check valve status'].map(cmd => (
              <button
                key={cmd}
                onClick={() => handleSimulatedVoiceCommand(cmd)}
                className="px-2.5 py-1 text-xs rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition"
              >
                "{cmd}"
              </button>
            ))}
          </div>
        </div>

        {/* Assistant Response Box */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
          {transcript && (
            <p className="text-xs text-cyan-400 font-mono">You: "{transcript}"</p>
          )}
          <div className="flex items-start space-x-2 text-slate-200 text-sm">
            <Volume2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
            <p className="leading-snug">{assistantResponse}</p>
          </div>
        </div>

      </div>
    </div>
  );
};
