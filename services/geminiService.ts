import { GoogleGenAI, Chat, Content, FunctionDeclaration, Type, GenerateContentResponse } from "@google/genai";
import { type Message, Sender, type GeminiStreamChunk, Dataset, TrainingResults } from '../types';

// Initialize the Gemini client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const startTrainingFunctionDeclaration: FunctionDeclaration = {
  name: 'startTraining',
  description: 'Starts the machine learning model training process once the user has confirmed the prediction target variable from the dataset.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      targetVariable: {
        type: Type.STRING,
        description: 'The column name from the dataset that the user wants to predict.',
      },
    },
    required: ['targetVariable'],
  },
};

const trainingResultsSchema = {
  type: Type.OBJECT,
  properties: {
    metrics: {
      type: Type.OBJECT,
      properties: {
        accuracy: { type: Type.NUMBER, description: "Model accuracy, between 0.0 and 1.0" },
        precision: { type: Type.NUMBER, description: "Model precision, between 0.0 and 1.0" },
        recall: { type: Type.NUMBER, description: "Model recall, between 0.0 and 1.0" },
        f1: { type: Type.NUMBER, description: "Model F1 score, between 0.0 and 1.0" },
        auc: { type: Type.NUMBER, description: "Area Under Curve (AUC), between 0.0 and 1.0" },
      },
      required: ['accuracy', 'precision', 'recall', 'f1', 'auc']
    },
    featureImportance: {
      type: Type.ARRAY,
      description: "List of features and their importance scores. Should sum to 1.0.",
      items: {
        type: Type.OBJECT,
        properties: {
          feature: { type: Type.STRING, description: "Name of the feature column." },
          importance: { type: Type.NUMBER, description: "Importance score, between 0.0 and 1.0." },
        },
        required: ['feature', 'importance']
      }
    },
    prCurve: {
      type: Type.ARRAY,
      description: "Points for the Precision-Recall curve. Should have at least 10 points.",
      items: {
        type: Type.OBJECT,
        properties: {
          recall: { type: Type.NUMBER },
          precision: { type: Type.NUMBER },
        },
        required: ['recall', 'precision']
      }
    },
    rocCurve: {
      type: Type.ARRAY,
      description: "Points for the ROC curve. Should have at least 10 points.",
      items: {
        type: Type.OBJECT,
        properties: {
          fpr: { type: Type.NUMBER },
          tpr: { type: Type.NUMBER },
        },
        required: ['fpr', 'tpr']
      }
    },
    trainingHistory: {
      type: Type.ARRAY,
      description: "Metrics for each training epoch. Generate for the number of epochs in hyperparameters.",
      items: {
        type: Type.OBJECT,
        properties: {
          epoch: { type: Type.INTEGER },
          accuracy: { type: Type.NUMBER },
          precision: { type: Type.NUMBER },
          recall: { type: Type.NUMBER },
          f1: { type: Type.NUMBER },
        },
        required: ['epoch', 'accuracy', 'precision', 'recall', 'f1']
      }
    },
    confusionMatrix: {
      type: Type.OBJECT,
      properties: {
        tp: { type: Type.INTEGER, description: "True Positives" },
        tn: { type: Type.INTEGER, description: "True Negatives" },
        fp: { type: Type.INTEGER, description: "False Positives" },
        fn: { type: Type.INTEGER, description: "False Negatives" },
      },
      required: ['tp', 'tn', 'fp', 'fn']
    },
    hyperparameters: {
      type: Type.OBJECT,
      properties: {
        epochs: { type: Type.INTEGER },
        learningRate: { type: Type.NUMBER },
        batchSize: { type: Type.INTEGER },
      },
      required: ['epochs', 'learningRate', 'batchSize']
    },
  },
  required: ['metrics', 'featureImportance', 'prCurve', 'rocCurve', 'trainingHistory', 'confusionMatrix', 'hyperparameters']
};

// A simple validator function to ensure the model's response has the expected structure.
const validateTrainingResults = (data: any): data is TrainingResults => {
    if (!data) return false;
    const hasMetrics = data.metrics && typeof data.metrics.accuracy === 'number';
    const hasFeatureImportance = Array.isArray(data.featureImportance);
    const hasRocCurve = Array.isArray(data.rocCurve);
    const hasTrainingHistory = Array.isArray(data.trainingHistory);
    const hasConfusionMatrix = data.confusionMatrix && typeof data.confusionMatrix.tp === 'number';
    const hasHyperparameters = data.hyperparameters && typeof data.hyperparameters.epochs === 'number';

    return hasMetrics && hasFeatureImportance && hasRocCurve && hasTrainingHistory && hasConfusionMatrix && hasHyperparameters;
}

export const generateTrainingResults = async (dataset: Dataset, targetVariable: string): Promise<TrainingResults> => {
    const featureCols = dataset.columns.filter(c => c !== targetVariable).join(', ');
    const prompt = `
        You are a machine learning model simulator.
        A user has uploaded a dataset named "${dataset.filename}" with ${dataset.rows} rows.
        The dataset has the following feature columns: ${featureCols}.
        The user wants to train a classification model to predict the target variable: "${targetVariable}".

        Generate a realistic, plausible-looking JSON object representing the training results.
        - The feature importance scores should be for the provided feature columns only and should sum up to 1.0.
        - The confusion matrix values should be reasonable for a dataset of this size (total samples for the matrix should be ~20% of ${dataset.rows}).
        - The training history should progress logically, with metrics generally improving over epochs.
        - All metrics should be between 0.0 and 1.0.
    `;

    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: 'gemini-2.5-pro',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: trainingResultsSchema,
            },
        });
        
        const jsonString = response.text || '';
        
        let parsedResult: any;
        try {
            parsedResult = JSON.parse(jsonString);
        } catch (parseError) {
            console.error("Failed to parse JSON response from Gemini:", parseError, "Raw response:", jsonString);
            throw new Error("The model generated an invalid data structure. Please try training again.");
        }
        
        if (!validateTrainingResults(parsedResult)) {
            console.error("Validation failed for parsed training results:", parsedResult);
            throw new Error("The model's output was incomplete or malformed. Key performance data is missing.");
        }

        return parsedResult as TrainingResults;

    } catch (error) {
        console.error("Error in generateTrainingResults pipeline:", error);
        if (error instanceof Error && (error.message.includes("invalid data structure") || error.message.includes("incomplete or malformed"))) {
            throw error;
        }
        throw new Error("The model failed to generate results. This might be a temporary API issue or a problem with the training prompt.");
    }
};

const getSystemInstruction = (hasDataset: boolean): string => {
    let instruction = "You are ML Buddy, an expert ML assistant. Guide users to build models. Be concise.";

    if (hasDataset) {
        instruction += "\nDataset is uploaded. Guide the user to select a target variable for prediction. When they confirm the target, you MUST call the `startTraining` function with the name of the target variable.";
    } else {
        instruction += "\nNo dataset is present. Ask the user to upload a CSV file. Suggest examples like predicting churn or forecasting sales.";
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
    }).filter(content => content.parts && content.parts.length > 0 && typeof content.parts[0] === 'object' && 'text' in content.parts[0] && typeof (content.parts[0] as any).text === 'string' && (content.parts[0] as any).text.trim() !== ''); // Filter out empty messages
};


export const getChatStream = async function* (
  userMessage: string,
  history: Message[],
  hasDataset: boolean
): AsyncGenerator<GeminiStreamChunk, void, unknown> {
  try {
    const formattedHistory = formatHistory(history);
    
    const config: any = {
      systemInstruction: getSystemInstruction(hasDataset),
    };

    if (hasDataset) {
      config.tools = [{ functionDeclarations: [startTrainingFunctionDeclaration] }];
    }

    const chat: Chat = ai.chats.create({
        model: 'gemini-2.5-pro',
        history: formattedHistory,
        config: config,
    });

    const stream = await chat.sendMessageStream({ message: userMessage });
    
    for await (const chunk of stream) {
        if (chunk.text) {
            yield { text: chunk.text || '' };
        }
        if (chunk.functionCalls) {
            for (const fc of chunk.functionCalls) {
                yield { functionCall: { name: fc.name || '', args: fc.args } };
            }
        }
    }

  } catch (error) {
    console.error("Gemini API call failed:", error);
    // Re-throw the error so the frontend can catch it and display a proper error message
    throw new Error("Sorry, I'm having trouble connecting to the AI. Please check your connection and try again.");
  }
};