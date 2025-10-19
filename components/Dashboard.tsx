import React, { useState } from 'react';
import { UserProfile, Meditation, MeditationType } from '../types';
import { MEDITATION_LIBRARY } from '../constants';
import MeditationCard from './MeditationCard';
import { SparklesIcon, LoaderIcon } from './icons';
import { generateMeditationScript, generateMeditationStory, generateSpeech } from '../services/geminiService';

interface DashboardProps {
  profile: UserProfile;
  onSelectMeditation: (meditation: Meditation) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ profile, onSelectMeditation }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState('');
  const [aiTopic, setAiTopic] = useState('');
  const [aiDuration, setAiDuration] = useState(10);
  const [error, setError] = useState<string | null>(null);

  // Recommend meditations based on user's goals
  const recommendedMeditations = MEDITATION_LIBRARY.filter(m =>
    m.goal.some(g => profile.goals.includes(g))
  ).slice(0, 3);
  
  const storyMeditations = MEDITATION_LIBRARY.filter(m => m.type === MeditationType.GESCHICHTE);


  const handleGenerate = async (type: 'übung' | 'geschichte') => {
      if (!aiTopic.trim() || isGenerating) return;

      setIsGenerating(true);
      setError(null);
      let script = '';
      let title = aiTopic;
      let description = `Eine für dich persönlich generierte Meditation zum Thema "${aiTopic}".`;

      try {
        if (type === 'übung') {
          setGenerationStep('Skript wird generiert...');
          script = await generateMeditationScript(profile, aiDuration, aiTopic);
        } else {
          title = `Geschichte: ${aiTopic}`;
          description = `Eine für dich persönlich generierte Geschichte zum Thema "${aiTopic}".`;
          setGenerationStep('Geschichte wird verfasst...');
          script = await generateMeditationStory(profile, aiTopic);
        }
        
        setGenerationStep('Audio wird generiert...');
        const base64Audio = await generateSpeech(script);

        const newMeditation: Meditation = {
          id: `ai-${Date.now()}`,
          title: title,
          type: MeditationType.KI_GENERIERT,
          duration: aiDuration,
          description: description,
          goal: [],
          script: script,
          // WICHTIG: Korrekter Präfix für rohe PCM-Daten
          audio: `data:audio/pcm;base64,${base64Audio}`
        };

        onSelectMeditation(newMeditation);

      } catch (e) {
        setError('Deine Auszeit konnte nicht generiert werden. Bitte versuche es erneut.');
        console.error(e);
      } finally {
        setIsGenerating(false);
        setGenerationStep('');
      }
  };

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Willkommen zurück, {profile.name}!</h1>
        <p className="mt-1 text-slate-600 dark:text-slate-400">Bereit für einen Moment der Ruhe?</p>
      </header>
      
      {/* AI Generator Section */}
      <section className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
        <div className="flex items-center">
            <div className="bg-sky-100 dark:bg-sky-900/50 text-sky-600 dark:text-sky-400 rounded-full p-3 mr-4">
                <SparklesIcon className="h-6 w-6" />
            </div>
            <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Deine KI-gestützte Auszeit</h2>
                <p className="text-slate-500 dark:text-slate-400">Erstelle eine Übung oder Geschichte nach Wunsch.</p>
            </div>
        </div>

        <div className="mt-6 space-y-4">
            <div>
                <label htmlFor="topic" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Thema oder Gefühl</label>
                <input
                    type="text"
                    id="topic"
                    value={aiTopic}
                    onChange={(e) => setAiTopic(e.target.value)}
                    placeholder="z.B. Morgenroutine, Loslassen, Selbstliebe"
                    className="mt-1 w-full px-4 py-3 bg-slate-50 dark:bg-slate-700/50 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none"
                />
            </div>
            <div>
                <label htmlFor="duration" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Dauer für geführte Übung (in Minuten)</label>
                 <input
                    type="range"
                    id="duration"
                    min="5"
                    max="30"
                    step="1"
                    value={aiDuration}
                    onChange={(e) => setAiDuration(parseInt(e.target.value, 10))}
                    className="mt-2 w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer"
                />
                <div className="text-center text-sm text-slate-500 dark:text-slate-400 mt-1">{aiDuration} min</div>
            </div>
        </div>
        
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            onClick={() => handleGenerate('übung')}
            disabled={isGenerating || !aiTopic.trim()}
            className="w-full bg-sky-600 text-white font-semibold py-3 rounded-lg hover:bg-sky-700 disabled:bg-slate-400 dark:disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
          >
            {isGenerating ? (
              <>
                <LoaderIcon className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" />
                <span>{generationStep || 'Generiere...'}</span>
              </>
            ) : (
              'Geführte Übung'
            )}
          </button>
          <button
            onClick={() => handleGenerate('geschichte')}
            disabled={isGenerating || !aiTopic.trim()}
            className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-lg hover:bg-indigo-700 disabled:bg-slate-400 dark:disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
          >
            {isGenerating ? (
              <>
                <LoaderIcon className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" />
                <span>{generationStep || 'Generiere...'}</span>
              </>
            ) : (
              'Kurze Geschichte'
            )}
          </button>
        </div>
        {error && <p className="mt-4 text-center text-sm text-red-500">{error}</p>}
      </section>

      {/* Recommended Section */}
      {recommendedMeditations.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Für dich empfohlen</h2>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recommendedMeditations.map(meditation => (
                    <MeditationCard key={meditation.id} meditation={meditation} onSelect={onSelectMeditation} />
                ))}
            </div>
          </section>
      )}

      {/* Story Section */}
      {storyMeditations.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Meditative Geschichten</h2>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {storyMeditations.map(meditation => (
                    <MeditationCard key={meditation.id} meditation={meditation} onSelect={onSelectMeditation} />
                ))}
            </div>
          </section>
      )}
    </div>
  );
};

export default Dashboard;