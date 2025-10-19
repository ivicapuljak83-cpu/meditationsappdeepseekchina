import { GoogleGenAI, Modality } from "@google/genai";
import { UserProfile } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

/**
 * Generiert ein Meditationsskript mit der Gemini API.
 * @param profile Das Profil des Benutzers.
 * @param duration Die gewünschte Dauer in Minuten.
 * @param topic Das vom Benutzer gewählte Thema.
 * @returns Ein String, der das generierte Skript enthält.
 */
export const generateMeditationScript = async (
  profile: UserProfile,
  duration: number,
  topic: string
): Promise<string> => {
  const model = "gemini-2.5-flash";
  
  const goalsString = profile.goals.join(', ');

  const prompt = `Du bist ein erfahrener Meditationslehrer. Deine Aufgabe ist es, ein beruhigendes und einfühlsames Meditationsskript auf Deutsch zu erstellen.

**Anweisungen:**
1.  **Sprache:** Schreibe ausschließlich auf Deutsch. Verwende eine sanfte, einladende und leicht verständliche Sprache.
2.  **Struktur:** Das Skript sollte eine klare Struktur haben: Einleitung (Ankommen, Haltung finden), Hauptteil (Fokus auf das Thema) und Abschluss (sanftes Zurückkehren).
3.  **Pausen:** Markiere Stellen für Stille oder Pausen deutlich, z.B. mit "(Pause)", "(kurze Stille)" oder "(Längere Stille für einige Atemzüge)".
4.  **Inhalt:** Der Inhalt muss genau auf das angegebene Thema zugeschnitten sein.
5.  **Personalisierung:** Berücksichtige das Profil des Nutzers, um den Ton und die Komplexität anzupassen.
6.  **Länge:** Das Skript sollte ungefähr der angegebenen Dauer entsprechen. Eine Minute Sprechzeit entspricht etwa 130-150 Wörtern.

---
**Nutzerprofil:**
*   **Erfahrung:** ${profile.experience}
*   **Ziele:** ${goalsString}

**Anforderungen für diese Meditation:**
*   **Thema:** "${topic}"
*   **Dauer:** ${duration} Minuten

---
**Beginne jetzt mit dem Skript.**`;

  try {
    const response = await ai.models.generateContent({
        model: model,
        contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Fehler bei der Generierung des Meditationsskripts:", error);
    return "Es tut mir leid, bei der Erstellung deiner Meditation ist ein Fehler aufgetreten. Bitte versuche es später erneut.";
  }
};

/**
 * Generiert eine kurze, meditative Geschichte mit der Gemini API.
 * @param profile Das Profil des Benutzers.
 * @param topic Das vom Benutzer gewählte Thema.
 * @returns Ein String, der die generierte Geschichte enthält.
 */
export const generateMeditationStory = async (
  profile: UserProfile,
  topic: string
): Promise<string> => {
  const model = "gemini-2.5-flash";
  const goalsString = profile.goals.join(', ');

  const prompt = `Du bist ein weiser Geschichtenerzähler. Erschaffe eine kurze (ca. 200-250 Wörter), beruhigende und metaphorische Geschichte auf Deutsch. Die Geschichte soll zum Nachdenken anregen und ein Gefühl von Frieden oder Einsicht vermitteln.

**Anweisungen:**
1.  **Sprache:** Schreibe ausschließlich auf Deutsch in einer poetischen, aber klaren Sprache.
2.  **Thema:** Die Geschichte sollte sich auf das Thema "${topic}" beziehen.
3.  **Stil:** Vermeide direkte Anleitungen. Erzähle eine bildhafte Geschichte, die eine Lektion oder ein Gefühl transportiert. Denke an Fabeln oder Zen-Geschichten.
4.  **Personalisierung:** Berücksichtige subtil die Ziele des Nutzers (${goalsString}), indem du entsprechende Themen in die Geschichte einwebst.
5.  **Format:** Nur die Geschichte, keine Einleitung wie "Hier ist eine Geschichte für dich".

---
**Beginne jetzt mit der Geschichte.**`;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Fehler bei der Generierung der Geschichte:", error);
    return "Es tut mir leid, bei der Erstellung deiner Geschichte ist ein Fehler aufgetreten.";
  }
};


/**
 * Generiert gesprochene Sprache aus Text mit der Gemini API.
 * @param text Der zu sprechende Text.
 * @returns Ein Base64-kodierter String der Audio-Datei.
 */
export const generateSpeech = async (text: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Kore' }, // Eine ruhige, neutrale Stimme.
            },
        },
      },
    });
    
    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) {
      throw new Error("Keine Audiodaten von der API erhalten.");
    }
    return base64Audio;
  } catch (error) {
    console.error("Fehler bei der Sprachgenerierung:", error);
    throw new Error("Das Audio für die Meditation konnte nicht generiert werden.");
  }
};