import { Meditation, MeditationType, MeditationGoal } from './types';

export const MEDITATION_LIBRARY: Meditation[] = [
  {
    id: '1',
    title: 'Atem-Achtsamkeit',
    type: MeditationType.ACHTSAMKEIT,
    duration: 10,
    description: 'Eine grundlegende Übung, um den Geist zu beruhigen, indem man sich auf den Atem konzentriert.',
    goal: [MeditationGoal.STRESS, MeditationGoal.FOKUS],
    audio: 'https://storage.googleapis.com/maker-suite-media/prompts-api-dev/sound/1701981333343.mp3',
    script: `Willkommen zu dieser 10-minütigen Atem-Achtsamkeitsmeditation.
    Finde eine bequeme Sitzposition. Schließe sanft deine Augen.
    Richte deine Aufmerksamkeit auf deinen Atem. Spüre, wie die Luft in deinen Körper ein- und ausströmt.
    Beobachte einfach nur, ohne etwas zu verändern.
    Wenn deine Gedanken abschweifen, bringe deine Aufmerksamkeit sanft zurück zu deinem Atem.
    (Stille für mehrere Minuten)
    Nimm nun wieder deine Umgebung wahr und öffne langsam deine Augen.`
  },
  {
    id: '2',
    title: 'Reise durch den Körper',
    type: MeditationType.BODYSCAN,
    duration: 15,
    description: 'Ein Bodyscan, um die Verbindung zum eigenen Körper zu stärken und Verspannungen zu lösen.',
    goal: [MeditationGoal.STRESS, MeditationGoal.SCHLAF],
    audio: 'https://storage.googleapis.com/maker-suite-media/prompts-api-dev/sound/1701981324002.mp3',
    script: `Hallo und herzlich willkommen zu dieser Körperreise.
    Lege dich bequem auf den Rücken. Schließe deine Augen.
    Richte deine Aufmerksamkeit auf deine Füße. Spüre die Zehen, die Sohlen, die Fersen.
    Wandere langsam mit deiner Aufmerksamkeit deine Beine hinauf, über die Waden, Knie, Oberschenkel.
    (Führe durch den gesamten Körper)
    Spüre nun deinen ganzen Körper als Einheit. Fühle dich geerdet und entspannt.
    Bleibe noch einen Moment in diesem Gefühl, bevor du langsam zurückkehrst.`
  },
  {
    id: '3',
    title: 'Wohlwollen für dich und andere',
    type: MeditationType.LOVING_KINDNESS,
    duration: 12,
    description: 'Kultiviere Mitgefühl und Wohlwollen für dich selbst und andere Menschen in deinem Leben.',
    goal: [MeditationGoal.BEZIEHUNGEN, MeditationGoal.STRESS],
    audio: 'https://storage.googleapis.com/maker-suite-media/prompts-api-dev/sound/1701981342777.mp3',
    script: `Beginnen wir diese Loving-Kindness Meditation.
    Setze dich aufrecht und bequem hin. Schließe die Augen.
    Richte deine Aufmerksamkeit auf dein Herz. Wiederhole innerlich die folgenden Sätze, zuerst für dich selbst:
    Möge ich glücklich sein. Möge ich gesund sein. Möge ich in Frieden leben.
    (Erweitere den Kreis auf geliebte Menschen, neutrale Personen und schließlich alle Lebewesen)
    Spüre die Wärme und das Wohlwollen in deinem Herzen.
    Trage dieses Gefühl mit in deinen Tag.`
  },
  {
    id: '4',
    title: 'Der stille Beobachter',
    type: MeditationType.VIPASSANA,
    duration: 20,
    description: 'Eine tiefere Praxis, um Gedanken und Gefühle ohne Anhaftung zu beobachten und Einsicht zu gewinnen.',
    goal: [MeditationGoal.FOKUS],
    audio: 'https://storage.googleapis.com/maker-suite-media/prompts-api-dev/sound/1701981348842.mp3',
    script: `Diese Vipassana-Meditation lädt dich ein, zum stillen Beobachter zu werden.
    Finde deine meditative Haltung. Konzentriere dich auf den Atem an der Nasenspitze.
    Was auch immer in deinem Bewusstsein auftaucht – ein Gedanke, ein Gefühl, eine Körperempfindung – nimm es wahr, benenne es innerlich ("Denken", "Fühlen") und kehre dann sanft zum Atem zurück.
    Du bist nicht deine Gedanken, du bist der Beobachter.
    (Längere Stille)
    Beende die Meditation langsam und mit Achtsamkeit.`
  },
    {
    id: '5',
    title: 'Der Zauberwald',
    type: MeditationType.GESCHICHTE,
    duration: 15,
    description: 'Eine entspannende, meditative Geschichte, die dich an einen Ort der Ruhe und Magie führt.',
    goal: [MeditationGoal.SCHLAF, MeditationGoal.STRESS],
    audio: 'https://storage.googleapis.com/maker-suite-media/prompts-api-dev/sound/1701981355067.mp3',
    script: `Schließe deine Augen und stelle dir vor, du stehst am Rande eines alten, friedlichen Waldes.
    Die Sonne scheint durch die Blätter und malt funkelnde Muster auf den weichen Moosboden.
    Du betrittst den Wald und ein Gefühl von tiefer Ruhe umhüllt dich.
    Du folgst einem kleinen Pfad, der dich tiefer in den Wald führt...
    (Detaillierte, bildhafte Beschreibung einer Reise durch den Wald)
    ...Am Ende deiner Reise fühlst du dich erfrischt, ruhig und voller neuer Energie.
    Kehre langsam zurück, wenn du bereit bist.`
  }
];