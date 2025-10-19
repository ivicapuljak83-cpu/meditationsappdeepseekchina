export enum MeditationType {
  ACHTSAMKEIT = "Achtsamkeit",
  BODYSCAN = "Körperreise",
  LOVING_KINDNESS = "Loving-Kindness",
  VIPASSANA = "Vipassana",
  GESCHICHTE = "Meditative Geschichte",
  KI_GENERIERT = "KI-Generiert"
}

export enum MeditationGoal {
  STRESS = "Stress abbauen",
  FOKUS = "Fokus verbessern",
  SCHLAF = "Besser schlafen",
  BEZIEHUNGEN = "Beziehungen stärken"
}

export interface Meditation {
  id: string;
  title: string;
  type: MeditationType;
  duration: number; // in minutes
  description: string;
  goal: MeditationGoal[];
  audio?: string; // path to audio file, not used in this demo
  script?: string; // for AI-generated meditations
}

export interface UserProfile {
  name: string;
  experience: 'anfänger' | 'mittel' | 'fortgeschritten';
  goals: MeditationGoal[];
}

export type Screen = 'onboarding' | 'dashboard' | 'library' | 'player';