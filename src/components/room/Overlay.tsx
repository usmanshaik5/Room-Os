"use client";

import React from 'react';
import { useRoom, Mood } from './RoomContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Wind, 
  DoorClosed, 
  DoorOpen, 
  Sun, 
  Moon, 
  Lightbulb, 
  LightbulbOff,
  Book as BookIcon,
  Activity,
  Info,
  Tv,
  Shuffle
} from 'lucide-react';

export function Overlay() {
  const { 
    mood, 
    isDoorOpen, 
    isCurtainOpen, 
    isFanOn, 
    isLightOn, 
    isTvOn,
    currentChannel,
    toggleDoor, 
    toggleCurtain, 
    toggleFan, 
    toggleLight,
    toggleTv,
    nextChannel,
    setMood,
    interactionCount
  } = useRoom();

  const moods: Mood[] = ['relaxed', 'focused', 'stressed', 'tired'];

  const moodColors: Record<Mood, string> = {
    relaxed: 'text-orange-400',
    stressed: 'text-red-400',
    focused: 'text-blue-400',
    tired: 'text-zinc-500',
  };

  const moodLabels: Record<Mood, string> = {
    relaxed: 'Relaxed Atmosphere',
    stressed: 'High Activity detected',
    focused: 'Deep Focus Mode',
    tired: 'Idle / Low Energy',
  };

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-8 select-none">
      {/* Top Header */}
      <div className="flex justify-between items-start">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-black/40 backdrop-blur-md p-6 rounded-2xl border border-white/10 pointer-events-auto"
        >
          <div className="flex items-center gap-3 mb-1">
            <Activity size={18} className={moodColors[mood]} />
            <span className="text-xs font-bold uppercase tracking-widest text-white/50">Room Os State</span>
          </div>
          <h1 className={`text-xl font-bold ${moodColors[mood]} transition-colors duration-500`}>
            {moodLabels[mood]}
          </h1>
          <div className="mt-4 flex gap-4 text-[10px] text-white/40 font-mono">
            <div className="flex flex-col">
              <span>INTERACTIONS</span>
              <span className="text-white text-sm">{interactionCount}</span>
            </div>
            <div className="flex flex-col">
              <span>LATENCY</span>
              <span className="text-white text-sm">Real-time</span>
            </div>
          </div>

          <div className="mt-6 flex gap-2">
            {moods.map((m) => (
              <button
                key={m}
                onClick={() => setMood(m)}
                className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-tighter transition-all ${
                  mood === m 
                    ? 'bg-white text-black' 
                    : 'bg-white/5 text-white/40 hover:bg-white/10 hover:text-white/60'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col gap-2 pointer-events-auto"
        >
          <ControlButton 
            active={isLightOn} 
            onClick={toggleLight} 
            icon={isLightOn ? <Lightbulb size={20} /> : <LightbulbOff size={20} />} 
            label="Lights"
          />
          <ControlButton 
            active={isFanOn} 
            onClick={toggleFan} 
            icon={<Wind size={20} className={isFanOn ? "animate-spin" : ""} style={{ animationDuration: '3s' }} />} 
            label="Fan"
          />
          <ControlButton 
            active={isCurtainOpen} 
            onClick={toggleCurtain} 
            icon={isCurtainOpen ? <Sun size={20} /> : <Moon size={20} />} 
            label="Curtains"
          />
          <ControlButton 
            active={isTvOn} 
            onClick={toggleTv} 
            icon={<Tv size={20} />} 
            label="TV"
          />
          <AnimatePresence>
            {isTvOn && (
              <motion.div
                initial={{ opacity: 0, x: 20, scale: 0.8 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 20, scale: 0.8 }}
              >
                <ControlButton 
                  active={false} 
                  onClick={nextChannel} 
                  icon={<Shuffle size={20} />} 
                  label={`Channel ${currentChannel + 1}`}
                />
              </motion.div>
            )}
          </AnimatePresence>
          <ControlButton 
            active={isDoorOpen} 
            onClick={toggleDoor} 
            icon={isDoorOpen ? <DoorOpen size={20} /> : <DoorClosed size={20} />} 
            label="Door"
          />
        </motion.div>
      </div>

      {/* Bottom Footer */}
      <div className="flex justify-between items-end">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-black/40 backdrop-blur-md p-4 rounded-xl border border-white/10 flex items-center gap-4 pointer-events-auto"
        >
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs font-medium text-white/70">Built by Usman Shaik</span>
          {/* <span className="text-xs font-medium text-white/70">Engine: Three.js + R3F + Framer Motion</span> */}
        </motion.div>

        <div className="flex flex-col items-end gap-2">
          <p className="text-[20px] font-bold text-white uppercase tracking-[0.2em]">
           EAT CODE SLEEP REPEAT
          </p>
        </div>
      </div>
    </div>
  );
}

function ControlButton({ active, onClick, icon, label }: any) {
  return (
    <button 
      onClick={onClick}
      className={`group relative flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-300 ${
        active 
          ? 'bg-white text-black shadow-lg shadow-white/10' 
          : 'bg-black/40 text-white/50 border border-white/10 hover:border-white/30'
      }`}
    >
      {icon}
      <div className="absolute right-full mr-3 px-2 py-1 bg-black/80 rounded text-[10px] text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap uppercase tracking-wider">
        {label}
      </div>
    </button>
  );
}
