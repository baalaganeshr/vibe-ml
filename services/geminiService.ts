import { GoogleGenAI, Chat, Content } from "@google/genai";
import { type Message, Sender } from '../types';

// Initialize the Gemini client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const getSystemInstruction = (hasDataset: boolean): string => {
    let instruction = "You are Vibe, a friendly and expert machine learning assistant. Your goal is to help users build, train, and understand ML models through a natural language conversation. Be concise and helpful. Use markdown for formatting when appropriate.";

    if (hasDataset) {
        instruction += "\nThe user has uploaded a dataset. Guide them through selecting a prediction target, configuring, and training a model. When they confirm a target column (e.g., 'the column is churned'), respond with a message that includes the exact phrase \"I'll train a model\" to trigger the training UI. Do not add any punctuation or text after this phrase if you use it.";
    } else {
        instruction += "\nThe user has not uploaded a dataset yet. Guide them to upload a CSV file to begin the process. Explain what kind of ML problems they can solve, like churn prediction, sales forecasting, or lead scoring.";
    }
    return instruction;
};

// Function to map our app's Message format to Gemini's Content format
const formatHistory = (history: Message[]): Content[] => {
    return history.map((msg): Content => {
        // The sender 'ai' from our app maps to the 'model' role in Gemini
        const role = msg.sender === Sender.AI ? 'model' : 'user';
        return {
            role: role,
            parts: [{ text: msg.text }],
        };
    }).filter(content => 'text' in content.parts[0] && content.parts[0].text.trim() !== ''); // Filter out empty messages
};


export const getChatStream = async function* (
  userMessage: string,
  history: Message[],
  hasDataset: boolean
): AsyncGenerator<string, void, unknown> {
  try {
    const formattedHistory = formatHistory(history);
    
    const chat: Chat = ai.chats.create({
        model: 'gemini-2.5-pro',
        history: formattedHistory,
        config: {
            systemInstruction: getSystemInstruction(hasDataset),
        },
    });

    const stream = await chat.sendMessageStream({ message: userMessage });
    
    for await (const chunk of stream) {
        if (chunk.text) {
            yield chunk.text;
        }
    }

  } catch (error) {
    console.error("Gemini API call failed:", error);
    yield "Sorry, I'm having trouble connecting to my brain right now. Please try again in a moment.";
  }
};
