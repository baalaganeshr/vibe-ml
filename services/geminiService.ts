
import { type Message } from '../types';

const cannedResponses: { keywords: string[]; response: string; delay?: number }[] = [
  {
    keywords: ['predict', 'churn'],
    response: "Got it! To predict customer churn, I need to know which column represents whether a customer has churned or not. What is the name of the target column?",
  },
  {
    keywords: ['column is', 'churned', 'label is'],
    response: "Perfect! I'll train a model to predict customer churn using the 'churned' column. This will take a moment...",
  },
  {
      keywords: ['uploaded'],
      response: "Let's get started!"
  },
  {
    keywords: ['default'],
    response: "That's an interesting problem! Could you tell me more about what you'd like to achieve with this dataset?",
  },
];

async function* streamResponse(text: string, delay = 20) {
  const words = text.split(' ');
  for (const word of words) {
    yield word + ' ';
    await new Promise(resolve => setTimeout(resolve, delay));
  }
}

export const getChatStream = (
  userMessage: string,
  history: Message[],
  hasDataset: boolean
): AsyncGenerator<string, void, unknown> => {
  const lowerCaseMessage = userMessage.toLowerCase();
  
  if (!hasDataset && !lowerCaseMessage.includes('uploaded')) {
     return streamResponse("Please upload a CSV file first so I can help you build a model.");
  }
  
  let response = cannedResponses.find(r => r.keywords.includes('default'))!.response;

  for (const canned of cannedResponses) {
    if (canned.keywords.some(k => lowerCaseMessage.includes(k))) {
      response = canned.response;
      break;
    }
  }

  return streamResponse(response);
};
