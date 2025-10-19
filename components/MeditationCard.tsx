
import React from 'react';
import { Meditation } from '../types';
import { PlayIcon } from './icons';

interface MeditationCardProps {
  meditation: Meditation;
  onSelect: (meditation: Meditation) => void;
}

const MeditationCard: React.FC<MeditationCardProps> = ({ meditation, onSelect }) => {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md overflow-hidden hover:shadow-lg hover:scale-[1.02] transition-all duration-300 cursor-pointer border border-slate-200 dark:border-slate-700" onClick={() => onSelect(meditation)}>
      <div className="p-6">
        <div className="flex justify-between items-start">
            <div>
                <div className="tracking-wide text-sm text-sky-500 font-semibold">{meditation.type}</div>
                <p className="block mt-1 text-lg leading-tight font-bold text-black dark:text-white">{meditation.title}</p>
                <p className="mt-2 text-slate-500 dark:text-slate-400 text-sm">{meditation.duration} min</p>
            </div>
            <div className="bg-sky-100 dark:bg-sky-900/50 text-sky-600 dark:text-sky-400 rounded-full p-3">
                <PlayIcon className="h-5 w-5" />
            </div>
        </div>
      </div>
    </div>
  );
};

export default MeditationCard;
