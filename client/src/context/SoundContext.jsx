import React, { createContext, useContext, useState, useEffect, useRef } from 'react';

const SoundContext = createContext();

export const SoundProvider = ({ children }) => {
  const [soundMuted, setSoundMuted] = useState(false);
  const [sirenPlaying, setSirenPlaying] = useState(false);
  
  const audioCtxRef = useRef(null);
  const oscRef = useRef(null);
  const gainRef = useRef(null);
  const sweepIntervalRef = useRef(null);

  const initAudio = () => {
    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      audioCtxRef.current = new AudioCtx();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
  };

  const startSiren = () => {
    if (soundMuted || sirenPlaying) return;
    try {
      initAudio();
      const ctx = audioCtxRef.current;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(600, ctx.currentTime);

      gain.gain.setValueAtTime(0.15, ctx.currentTime);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();

      oscRef.current = osc;
      gainRef.current = gain;
      setSirenPlaying(true);

      // Pitch sweep loop (600Hz -> 1100Hz -> 600Hz)
      let high = false;
      sweepIntervalRef.current = setInterval(() => {
        if (oscRef.current && ctx) {
          const targetFreq = high ? 600 : 1150;
          oscRef.current.frequency.exponentialRampToValueAtTime(targetFreq, ctx.currentTime + 0.4);
          high = !high;
        }
      }, 500);
    } catch (e) {
      console.log('Audio Context start siren error:', e);
    }
  };

  const stopSiren = () => {
    if (sweepIntervalRef.current) {
      clearInterval(sweepIntervalRef.current);
      sweepIntervalRef.current = null;
    }
    if (oscRef.current) {
      try {
        oscRef.current.stop();
        oscRef.current.disconnect();
      } catch (e) {}
      oscRef.current = null;
    }
    setSirenPlaying(false);
  };

  const toggleSoundMute = () => {
    setSoundMuted(prev => {
      const next = !prev;
      if (next) stopSiren();
      return next;
    });
  };

  const playBeep = (freq = 880, duration = 0.15) => {
    if (soundMuted) return;
    try {
      initAudio();
      const ctx = audioCtxRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {}
  };

  return (
    <SoundContext.Provider value={{ soundMuted, toggleSoundMute, sirenPlaying, startSiren, stopSiren, playBeep }}>
      {children}
    </SoundContext.Provider>
  );
};

export const useSound = () => useContext(SoundContext);
