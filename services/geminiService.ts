
import { GoogleGenAI } from "@google/genai";
import { fileToBase64 } from "../utils/fileUtils";

if (!process.env.API_KEY) {
  console.warn("API key for Gemini is not set. Please configure the process.env.API_KEY environment variable.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
const modelName = "gemini-2.5-flash";

export const transcribeAudio = async (audioFile: File): Promise<string> => {
  if (!process.env.API_KEY) throw new Error("API_KEY environment variable not set.");
  
  try {
    const base64Audio = await fileToBase64(audioFile);

    const audioPart = {
      inlineData: {
        mimeType: audioFile.type || 'audio/mpeg',
        data: base64Audio,
      },
    };

    const textPart = {
      text: "Transcribe this audio recording accurately. Provide the full transcript as plain text.",
    };
    
    const response = await ai.models.generateContent({
      model: modelName,
      contents: { parts: [audioPart, textPart] },
    });

    return response.text;
  } catch (error) {
    console.error("Error during transcription:", error);
    throw new Error("Failed to communicate with the transcription service.");
  }
};

export const summarizeText = async (transcript: string): Promise<string> => {
  if (!process.env.API_KEY) throw new Error("API_KEY environment variable not set.");

  if (!transcript || transcript.trim().length === 0) {
    return "The transcript was empty, so no summary could be generated.";
  }

  const prompt = `You are an expert summarizer. Your task is to provide a concise, high-level summary of the following transcript. Focus on extracting the main points, key decisions, and action items. The summary should be well-structured, easy to read, and presented in clear paragraphs.

TRANSCRIPT:
---
${transcript}
---
END OF TRANSCRIPT

Please provide the summary now.`;

  try {
    const response = await ai.models.generateContent({
        model: modelName,
        contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error during summarization:", error);
    throw new Error("Failed to communicate with the summarization service.");
  }
};
