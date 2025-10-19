
import React, { useState } from 'react';
import { UserProfile, MeditationGoal } from '../types';
import { BrainIcon } from './icons';

interface OnboardingProps {
  onComplete: (profile: UserProfile) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [experience, setExperience] = useState<'anfänger' | 'mittel' | 'fortgeschritten' | null>(null);
  const [goals, setGoals] = useState<MeditationGoal[]>([]);

  const handleGoalToggle = (goal: MeditationGoal) => {
    setGoals(prev => 
      prev.includes(goal) ? prev.filter(g => g !== goal) : [...prev, goal]
    );
  };

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const handleSubmit = () => {
    if (name && experience && goals.length > 0) {
      onComplete({ name, experience, goals });
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Willkommen bei AuraMind</h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400">Wie dürfen wir dich nennen?</p>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Dein Name"
              className="mt-4 w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none"
            />
            <button
              onClick={nextStep}
              disabled={!name}
              className="mt-6 w-full bg-sky-600 text-white font-semibold py-3 rounded-lg hover:bg-sky-700 disabled:bg-slate-400 disabled:cursor-not-allowed transition-colors"
            >
              Weiter
            </button>
          </div>
        );
      case 2:
        return (
          <div>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Deine Erfahrung</h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400">Wie vertraut bist du mit Meditation?</p>
            <div className="mt-4 space-y-3">
              {(['anfänger', 'mittel', 'fortgeschritten'] as const).map(level => (
                <button
                  key={level}
                  onClick={() => setExperience(level)}
                  className={`w-full text-left p-4 border rounded-lg transition-all ${experience === level ? 'bg-sky-100 dark:bg-sky-900 border-sky-500 ring-2 ring-sky-500' : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600'}`}
                >
                  {level.charAt(0).toUpperCase() + level.slice(1)}
                </button>
              ))}
            </div>
             <div className="flex justify-between mt-6">
              <button onClick={prevStep} className="text-slate-600 dark:text-slate-400 font-semibold py-3 px-4 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">Zurück</button>
              <button onClick={nextStep} disabled={!experience} className="bg-sky-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-sky-700 disabled:bg-slate-400 disabled:cursor-not-allowed transition-colors">Weiter</button>
            </div>
          </div>
        );
      case 3:
        return (
          <div>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Deine Ziele</h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400">Was möchtest du erreichen? (Mehrfachauswahl)</p>
            <div className="mt-4 space-y-3">
              {Object.values(MeditationGoal).map(goal => (
                <button
                  key={goal}
                  onClick={() => handleGoalToggle(goal)}
                  className={`w-full text-left p-4 border rounded-lg transition-all ${goals.includes(goal) ? 'bg-sky-100 dark:bg-sky-900 border-sky-500 ring-2 ring-sky-500' : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600'}`}
                >
                  {goal}
                </button>
              ))}
            </div>
            <div className="flex justify-between mt-6">
              <button onClick={prevStep} className="text-slate-600 dark:text-slate-400 font-semibold py-3 px-4 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">Zurück</button>
              <button onClick={handleSubmit} disabled={goals.length === 0} className="bg-emerald-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-emerald-700 disabled:bg-slate-400 disabled:cursor-not-allowed transition-colors">Abschließen</button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const progress = (step / 3) * 100;

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
            <BrainIcon className="mx-auto h-12 w-12 text-sky-600" />
        </div>
        <div className="bg-slate-50 dark:bg-slate-800/50 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
          {renderStep()}
        </div>
        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 mt-8">
          <div className="bg-sky-600 h-2 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
