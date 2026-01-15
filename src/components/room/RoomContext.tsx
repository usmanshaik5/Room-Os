"use client";

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

export type Mood = 'relaxed' | 'stressed' | 'focused' | 'tired';

interface RoomState {
  isDoorOpen: boolean;
  isCurtainOpen: boolean;
  isFanOn: boolean;
  isLightOn: boolean;
  isTvOn: boolean;
  currentChannel: number;
  mood: Mood;
  selectedBook: string | null;

  lastInteractionTime: number;
  interactionCount: number;
}

interface RoomContextType extends RoomState {
  toggleDoor: () => void;
  toggleCurtain: () => void;
  toggleFan: () => void;
  toggleLight: () => void;
  toggleTv: () => void;
  nextChannel: () => void;
  setMood: (mood: Mood) => void;
  selectBook: (id: string | null) => void;
  registerInteraction: () => void;
}

const RoomContext = createContext<RoomContextType | undefined>(undefined);

export const RoomProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<RoomState>({
    isDoorOpen: false,
    isCurtainOpen: false,
    isFanOn: true,
    isLightOn: true,
    isTvOn: true,
    currentChannel: 0,
    mood: 'relaxed',
    selectedBook: null,
    lastInteractionTime: Date.now(),
    interactionCount: 0,
  });

  const registerInteraction = useCallback(() => {
    const now = Date.now();
    setState(prev => {
      const timeDiff = now - prev.lastInteractionTime;
      const newCount = prev.interactionCount + 1;
      
      let newMood = prev.mood;
      if (newCount > 5 && timeDiff < 2000) {
        newMood = 'stressed';
      } else if (newCount > 10 && timeDiff < 5000) {
        newMood = 'focused';
      } else if (timeDiff > 10000 && prev.interactionCount > 0) {
        newMood = 'relaxed';
      }

      return {
        ...prev,
        lastInteractionTime: now,
        interactionCount: newCount,
        mood: newMood,
      };
    });
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setState(prev => {
        const idleTime = Date.now() - prev.lastInteractionTime;
        if (idleTime > 15000) {
          return { ...prev, mood: 'tired', interactionCount: 0 };
        }
        return prev;
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const toggleDoor = useCallback(() => {
    setState(prev => ({ ...prev, isDoorOpen: !prev.isDoorOpen }));
    registerInteraction();
  }, [registerInteraction]);

  const toggleCurtain = useCallback(() => {
    setState(prev => ({ ...prev, isCurtainOpen: !prev.isCurtainOpen }));
    registerInteraction();
  }, [registerInteraction]);

  const toggleFan = useCallback(() => {
    setState(prev => ({ ...prev, isFanOn: !prev.isFanOn }));
    registerInteraction();
  }, [registerInteraction]);

  const toggleLight = useCallback(() => {
    setState(prev => ({ ...prev, isLightOn: !prev.isLightOn }));
    registerInteraction();
  }, [registerInteraction]);

  const toggleTv = useCallback(() => {
    setState(prev => ({ ...prev, isTvOn: !prev.isTvOn }));
    registerInteraction();
  }, [registerInteraction]);

  const nextChannel = useCallback(() => {
    setState(prev => ({ ...prev, currentChannel: (prev.currentChannel + 1) % 4 }));
    registerInteraction();
  }, [registerInteraction]);

  const setMood = useCallback((mood: Mood) => {
    setState(prev => ({ ...prev, mood }));
  }, []);

  const selectBook = useCallback((id: string | null) => {
    setState(prev => ({ ...prev, selectedBook: id }));
    registerInteraction();
  }, [registerInteraction]);

  return (
    <RoomContext.Provider value={{
      ...state,
      toggleDoor,
      toggleCurtain,
      toggleFan,
      toggleLight,
      toggleTv,
      nextChannel,
      setMood,
      selectBook,
      registerInteraction,
    }}>
      {children}
    </RoomContext.Provider>
  );
};

export const useRoom = () => {
  const context = useContext(RoomContext);
  if (!context) throw new Error('useRoom must be used within a RoomProvider');
  return context;
};
