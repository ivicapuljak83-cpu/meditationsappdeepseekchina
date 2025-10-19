
import React, { useState } from 'react';
import { Meditation, MeditationGoal } from '../types';
import { MEDITATION_LIBRARY } from '../constants';
import MeditationCard from './MeditationCard';

interface LibraryProps {
  onSelectMeditation: (meditation: Meditation) => void;
}

const Library: React.FC<LibraryProps> = ({ onSelectMeditation }) => {
  const [filter, setFilter] = useState<MeditationGoal | 'all'>('all');

  const filters: (MeditationGoal | 'all')[] = ['all', ...Object.values(MeditationGoal)];

  const filteredMeditations = filter === 'all'
    ? MEDITATION_LIBRARY
    : MEDITATION_LIBRARY.filter(m => m.goal.includes(filter));

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Bibliothek</h1>
        <p className="mt-1 text-slate-600 dark:text-slate-400">Entdecke alle verfügbaren Meditationen.</p>
      </header>

      <div className="flex space-x-2 overflow-x-auto pb-3">
        {filters.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${
              filter === f
                ? 'bg-sky-600 text-white'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            {f === 'all' ? 'Alle' : f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMeditations.map(meditation => (
          <MeditationCard key={meditation.id} meditation={meditation} onSelect={onSelectMeditation} />
        ))}
      </div>
    </div>
  );
};

export default Library;
