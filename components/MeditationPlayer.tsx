import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Meditation } from '../types';
import { ChevronLeftIcon, ClockIcon, BrainIcon, PlayIcon, PauseIcon, LoaderIcon } from './icons';

// --- Hilfsfunktionen für die Audioverarbeitung ---

// Dekodiert einen Base64-String in ein Uint8Array.
function decode(base64: string): Uint8Array {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

// Erstellt einen AudioBuffer aus rohen PCM-Daten.
async function decodePcmAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}


// --- React Komponente ---

interface MeditationPlayerProps {
  meditation: Meditation;
  onBack: () => void;
}

const MeditationPlayer: React.FC<MeditationPlayerProps> = ({ meditation, onBack }) => {
  const audioContextRef = useRef<AudioContext | null>(null);
  const audioBufferRef = useRef<AudioBuffer | null>(null);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);
  const animationFrameRef = useRef<number>(0);
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isReady, setIsReady] = useState(false);
  
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Refs zur Verfolgung des Wiedergabestatus
  const playbackStartTimeRef = useRef(0); // Zeitpunkt im AudioContext, an dem die Wiedergabe startete
  const pauseOffsetRef = useRef(0); // Zeit, die bereits abgespielt wurde, bevor pausiert wurde


  // Lade- und Dekodierlogik
  useEffect(() => {
    let isActive = true;

    const setupAudio = async () => {
      if (!meditation.audio) {
        setIsLoading(false);
        setDuration(meditation.duration * 60);
        return;
      }
      
      setIsLoading(true);
      setIsReady(false);
      
      // Initialisiere AudioContext nur einmal
      if (!audioContextRef.current) {
         const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
         audioContextRef.current = new AudioContext({ sampleRate: 24000 });
      }
      const audioContext = audioContextRef.current;
      
      try {
        let buffer: AudioBuffer;
        if (meditation.audio.startsWith('data:audio/pcm;base64,')) {
            const base64Data = meditation.audio.split(',')[1];
            const pcmData = decode(base64Data);
            // Gemini TTS liefert 24kHz, 1-Kanal (Mono) Audio
            buffer = await decodePcmAudioData(pcmData, audioContext, 24000, 1);
        } else {
            const response = await fetch(meditation.audio);
            const arrayBuffer = await response.arrayBuffer();
            buffer = await audioContext.decodeAudioData(arrayBuffer);
        }

        if (isActive) {
            audioBufferRef.current = buffer;
            setDuration(buffer.duration);
            setIsLoading(false);
            setIsReady(true);
        }
      } catch (error) {
          console.error("Fehler beim Laden oder Dekodieren des Audios:", error);
          if (isActive) {
              setIsLoading(false);
          }
      }
    };
    
    setupAudio();

    return () => {
      isActive = false;
      // Stoppe jegliche laufende Wiedergabe und Animation beim Verlassen
      if (sourceRef.current) {
        sourceRef.current.stop();
        sourceRef.current.disconnect();
      }
      cancelAnimationFrame(animationFrameRef.current);
      // Setze Status zurück
      setIsPlaying(false);
      setCurrentTime(0);
      pauseOffsetRef.current = 0;
    };
  }, [meditation]);
  
  const updateProgress = useCallback(() => {
      if (isPlaying && audioContextRef.current && audioBufferRef.current) {
          const elapsedTime = audioContextRef.current.currentTime - playbackStartTimeRef.current;
          const newCurrentTime = pauseOffsetRef.current + elapsedTime;
          
          if (newCurrentTime >= duration) {
              setCurrentTime(duration);
              setIsPlaying(false);
              pauseOffsetRef.current = 0; // Reset for replay
          } else {
              setCurrentTime(newCurrentTime);
              animationFrameRef.current = requestAnimationFrame(updateProgress);
          }
      }
  }, [isPlaying, duration]);

  const play = () => {
    if (!isReady || isPlaying || !audioContextRef.current || !audioBufferRef.current) return;
    
    const audioContext = audioContextRef.current;
    
    // Stelle sicher, dass der Kontext läuft (wichtig nach Autoplay-Blockern)
    if (audioContext.state === 'suspended') {
        audioContext.resume();
    }

    const source = audioContext.createBufferSource();
    source.buffer = audioBufferRef.current;
    source.connect(audioContext.destination);
    
    // Starte von der letzten Pause-Position
    source.start(0, pauseOffsetRef.current);
    
    sourceRef.current = source;
    playbackStartTimeRef.current = audioContext.currentTime;
    setIsPlaying(true);
    
    animationFrameRef.current = requestAnimationFrame(updateProgress);
  };
  
  const pause = () => {
      if (!isPlaying || !audioContextRef.current) return;
      
      const elapsedTime = audioContextRef.current.currentTime - playbackStartTimeRef.current;
      pauseOffsetRef.current += elapsedTime;
      
      if(sourceRef.current) {
          sourceRef.current.stop();
          sourceRef.current.disconnect();
      }
      
      cancelAnimationFrame(animationFrameRef.current);
      setIsPlaying(false);
  };


  const togglePlayPause = () => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  };

  const formatTime = (seconds: number) => {
    if (isNaN(seconds) || seconds < 0) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };
  
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  const renderPlayButton = () => {
    if (isLoading) {
        return <LoaderIcon className="w-8 h-8 animate-spin" />;
    }
    if (isPlaying) {
        return <PauseIcon className="w-8 h-8" />;
    }
    return <PlayIcon className="w-8 h-8 ml-1" />;
  }

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 flex flex-col">
      <header className="p-4 flex items-center sticky top-0 bg-slate-100/80 dark:bg-slate-900/80 backdrop-blur-sm z-10">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
          <ChevronLeftIcon className="w-6 h-6 text-slate-600 dark:text-slate-300" />
        </button>
        <div className="flex-1 text-center">
            <h1 className="text-xl font-bold text-slate-800 dark:text-white truncate px-2">{meditation.title}</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">{meditation.type}</p>
        </div>
        <div className="w-8"></div> {/* Spacer */}
      </header>

      <main className="flex-grow flex flex-col p-4 md:p-8 pb-0">
        <div className="flex-grow bg-white dark:bg-slate-800 rounded-2xl shadow-md p-6 overflow-y-auto">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Skript</h2>
            {meditation.script ? (
                <div className="prose prose-slate dark:prose-invert whitespace-pre-wrap text-slate-600 dark:text-slate-300">
                    {meditation.script}
                </div>
            ) : (
                <div className="text-center text-slate-500 dark:text-slate-400 py-10">
                    <BrainIcon className="mx-auto h-12 w-12 text-slate-400" />
                    <p className="mt-4">Für diese Meditation ist kein Skript verfügbar.</p>
                </div>
            )}
        </div>
      </main>
      
      <footer className="sticky bottom-0 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm p-4 border-t border-slate-200 dark:border-slate-700">
        <div className="max-w-xl mx-auto">
            <div className="flex justify-between items-center text-sm text-slate-500 dark:text-slate-400 mb-2">
                <span>{formatTime(currentTime)}</span>
                <div className="flex items-center">
                    <ClockIcon className="w-4 h-4 mr-1" />
                    <span>{formatTime(duration)}</span>
                </div>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                <div className="bg-sky-600 h-2 rounded-full" style={{ width: `${progress}%` }}></div>
            </div>
            <div className="flex items-center justify-center mt-4">
                <button 
                    onClick={togglePlayPause}
                    disabled={!isReady || isLoading}
                    className="bg-sky-600 text-white rounded-full h-16 w-16 flex items-center justify-center shadow-lg hover:bg-sky-700 transition-transform hover:scale-105 disabled:bg-slate-400 disabled:cursor-not-allowed disabled:scale-100"
                >
                    {renderPlayButton()}
                </button>
            </div>
        </div>
      </footer>
    </div>
  );
};

export default MeditationPlayer;