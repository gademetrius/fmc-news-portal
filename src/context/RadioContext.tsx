'use client';

import React, { createContext, useState, useContext, useRef, ReactNode } from 'react';

// --- TypeScript Definitions ---
type RadioContextType = {
  isPlaying: boolean;
  togglePlayPause: () => void;
  audioRef: React.RefObject<HTMLAudioElement>;
};

// --- Context Creation ---
const RadioContext = createContext<RadioContextType | undefined>(undefined);

// --- Custom Hook for easy consumption ---
export const useRadio = () => {
  const context = useContext(RadioContext);
  if (context === undefined) {
    throw new Error('useRadio must be used within a RadioProvider');
  }
  return context;
};

// --- Provider Component ---
interface RadioProviderProps {
  children: ReactNode;
}

export const RadioProvider = ({ children }: RadioProviderProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const streamUrl = "https://sv15.hdradios.net:7806/stream";

  const togglePlayPause = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play().catch(error => console.error("Radio play failed:", error));
    }
  };

  const value = {
    isPlaying,
    togglePlayPause,
    audioRef,
  };

  return (
    <RadioContext.Provider value={value}>
      {children}
      {/* The single, hidden audio element for the entire app */}
      <audio
        ref={audioRef}
        src={streamUrl}
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        style={{ display: 'none' }}
      />
    </RadioContext.Provider>
  );
};
