
import React, { useState, useEffect } from 'react';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import Library from './components/Library';
import MeditationPlayer from './components/MeditationPlayer';
import { UserProfile, Meditation } from './types';
import { HomeIcon, BookOpenIcon, BrainIcon } from './components/icons';

type ActiveView = 'dashboard' | 'library';

const App: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  const [selectedMeditation, setSelectedMeditation] = useState<Meditation | null>(null);
  
  useEffect(() => {
    // Attempt to load profile from localStorage
    const savedProfile = localStorage.getItem('auraMindProfile');
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    }
  }, []);

  const handleOnboardingComplete = (userProfile: UserProfile) => {
    setProfile(userProfile);
    localStorage.setItem('auraMindProfile', JSON.stringify(userProfile));
  };
  
  const handleSelectMeditation = (meditation: Meditation) => {
    setSelectedMeditation(meditation);
  };
  
  const handleBackFromPlayer = () => {
    setSelectedMeditation(null);
  };

  if (!profile) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }
  
  if (selectedMeditation) {
      return <MeditationPlayer meditation={selectedMeditation} onBack={handleBackFromPlayer} />
  }

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard profile={profile} onSelectMeditation={handleSelectMeditation} />;
      case 'library':
        return <Library onSelectMeditation={handleSelectMeditation} />;
      default:
        return <Dashboard profile={profile} onSelectMeditation={handleSelectMeditation} />;
    }
  };

  const NavItem: React.FC<{ view: ActiveView; label: string; icon: React.ReactNode }> = ({ view, label, icon }) => (
    <button
      onClick={() => setActiveView(view)}
      className={`flex flex-col items-center justify-center space-y-1 w-full py-2 rounded-md transition-colors ${activeView === view ? 'text-sky-600 dark:text-sky-400' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'}`}
    >
      {icon}
      <span className="text-xs font-medium">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col">
        <header className="flex items-center p-4 border-b border-slate-200 dark:border-slate-800 sticky top-0 bg-slate-50/80 dark:bg-slate-900/80 backdrop-blur-sm z-10">
            <BrainIcon className="w-7 h-7 text-sky-600" />
            <h1 className="text-xl font-bold ml-2 text-slate-800 dark:text-white">AuraMind</h1>
        </header>

      <main className="flex-grow pb-20">
        {renderContent()}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-t border-slate-200 dark:border-slate-700 p-2 shadow-t-lg">
        <div className="max-w-md mx-auto flex justify-around">
          <NavItem view="dashboard" label="Home" icon={<HomeIcon className="w-6 h-6" />} />
          <NavItem view="library" label="Bibliothek" icon={<BookOpenIcon className="w-6 h-6" />} />
        </div>
      </nav>
    </div>
  );
};

export default App;
