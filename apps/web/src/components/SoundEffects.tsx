"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

import { Toast } from "./Toast";

type SoundEffectsContextValue = {
  audioEnabled: boolean;
  toggleAudio: () => void;
};

const SoundEffectsContext = createContext<SoundEffectsContextValue | null>(null);

export function useSoundEffects() {
  const soundEffects = useContext(SoundEffectsContext);
  if (soundEffects === null) {
    throw new Error("useSoundEffects must be used within SoundEffectsProvider.");
  }
  return soundEffects;
}

export function SoundEffectsProvider({ children }: Readonly<{ children: ReactNode }>) {
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [notification, setNotification] = useState<string | undefined>();
  const audioEnabledRef = useRef(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const notificationTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showNotification = useCallback((message: string) => {
    setNotification(message);
    if (notificationTimeoutRef.current !== null) {
      clearTimeout(notificationTimeoutRef.current);
    }
    notificationTimeoutRef.current = setTimeout(() => {
      setNotification(undefined);
      notificationTimeoutRef.current = null;
    }, 3200);
  }, []);

  const getAudioContext = useCallback(() => {
    if (audioContextRef.current === null) {
      audioContextRef.current = new window.AudioContext();
    }
    return audioContextRef.current;
  }, []);

  const playClickSound = useCallback(() => {
    if (!audioEnabledRef.current) return;
    const context = getAudioContext();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const now = context.currentTime;
    oscillator.type = "triangle";
    oscillator.frequency.setValueAtTime(620, now);
    oscillator.frequency.exponentialRampToValueAtTime(120, now + 0.04);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.04);
  }, [getAudioContext]);

  const playStampSound = useCallback(() => {
    if (!audioEnabledRef.current) return;
    const context = getAudioContext();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const now = context.currentTime;
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(150, now);
    oscillator.frequency.exponentialRampToValueAtTime(40, now + 0.12);
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.12);
  }, [getAudioContext]);

  const playPaperSound = useCallback(() => {
    if (!audioEnabledRef.current) return;
    const context = getAudioContext();
    const bufferSize = Math.floor(context.sampleRate * 0.05);
    const buffer = context.createBuffer(1, bufferSize, context.sampleRate);
    const channelData = buffer.getChannelData(0);
    for (let index = 0; index < bufferSize; index += 1) {
      channelData[index] = Math.random() * 2 - 1;
    }
    const noise = context.createBufferSource();
    noise.buffer = buffer;
    const filter = context.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 1400;
    const gain = context.createGain();
    const now = context.currentTime;
    gain.gain.setValueAtTime(0.04, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(context.destination);
    noise.start(now);
  }, [getAudioContext]);

  const toggleAudio = useCallback(() => {
    const nextEnabled = !audioEnabledRef.current;
    audioEnabledRef.current = nextEnabled;
    setAudioEnabled(nextEnabled);
    showNotification(nextEnabled ? "Mechanical Sound Effects Enabled" : "Sound Effects Muted");
  }, [showNotification]);

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const soundType = event.target.closest<HTMLElement>("[data-fx]")?.dataset.fx;
      if (soundType === "stamp") {
        playStampSound();
      } else if (soundType === "paper") {
        playPaperSound();
      } else if (event.target.closest("button, a")) {
        playClickSound();
      }
    }

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [playClickSound, playPaperSound, playStampSound]);

  useEffect(() => () => {
    if (notificationTimeoutRef.current !== null) {
      clearTimeout(notificationTimeoutRef.current);
    }
    const context = audioContextRef.current;
    if (context !== null && context.state !== "closed") {
      void context.close();
    }
  }, []);

  return (
    <SoundEffectsContext.Provider value={{ audioEnabled, toggleAudio }}>
      {children}
      <Toast message={notification} />
    </SoundEffectsContext.Provider>
  );
}
