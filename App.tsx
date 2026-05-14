
import React, { useState, useCallback, useEffect } from 'react';
import SplitLayout from './components/SplitLayout';
import ChatPanel from './components/ChatPanel';
import PreviewPanel from './components/PreviewPanel';
import Header from './components/Header';
import { getChatStream } from './services/geminiService';
import { Sender, PanelState, type Message, type Dataset, type TrainingResults } from './types';

interface AppState {
  messages: Message[];
  panelState: PanelState;
  dataset: Dataset | null;
  targetVariable: string | null;
  trainingResults: TrainingResults | null;
}

const loadInitialState = (): AppState => {
  try {
    const serializedState = localStorage.getItem('ml-buddy-state');
    if (serializedState === null) {
      return {
        messages: [],
        panelState: PanelState.Upload,
        dataset: null,
        targetVariable: null,
        trainingResults: null,
      };
    }
    const state = JSON.parse(serializedState);
    return {
      messages: state.messages || [],
      panelState: state.panelState || PanelState.Upload,
      dataset: state.dataset || null,
      targetVariable: state.targetVariable || null,
      trainingResults: state.trainingResults || null,
    };
  } catch (err) {
    console.error("Error loading state from localStorage:", err);
    return {
      messages: [],
      panelState: PanelState.Upload,
      dataset: null,
      targetVariable: null,
      trainingResults: null,
    };
  }
};

const initialState = loadInitialState();

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>(initialState.messages);
  const [panelState, setPanelState] = useState<PanelState>(initialState.panelState);
  const [dataset, setDataset] = useState<Dataset | null>(initialState.dataset);
  const [targetVariable, setTargetVariable] = useState<string | null>(initialState.targetVariable);
  const [trainingResults, setTrainingResults] = useState<TrainingResults | null>(initialState.trainingResults);
  const [isStreaming, setIsStreaming] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  
  useEffect(() => {
    try {
      const stateToSave = {
        messages,
        panelState,
        dataset,
        targetVariable,
        trainingResults,
      };
      const serializedState = JSON.stringify(stateToSave);
      localStorage.setItem('ml-buddy-state', serializedState);
    } catch (err) {
      console.error("Error saving state to localStorage:", err);
    }
  }, [messages, panelState, dataset, targetVariable, trainingResults]);
  
  const handleChatScroll = useCallback((isPanelScrolled: boolean) => {
    setIsScrolled(isPanelScrolled);
  }, []);

  const handleSendMessage = useCallback(async (text: string) => {
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: Sender.User,
      text,
    };

    const historyForApi = [...messages];
    
    setIsStreaming(true);

    const aiMessage: Message = {
      id: `ai-${Date.now()}`,
      sender: Sender.AI,
      text: '',
    };
    setMessages([...messages, userMessage, aiMessage]);

    try {
      let currentAiText = '';
      const stream = getChatStream(text, historyForApi, dataset !== null);
      for await (const chunk of stream) {
        if (chunk.text) {
          currentAiText += chunk.text;
          setMessages(prev =>
            prev.map(msg =>
              msg.id === aiMessage.id ? { ...msg, text: currentAiText } : msg
            )
          );
        }
        
        if (chunk.functionCall?.name === 'startTraining') {
          const target = chunk.functionCall.args.targetVariable;
          setTargetVariable(target);
          const trainingMessageText = `Alright, I'll train a model to predict \`${target}\`.`;
          setMessages(prev =>
            prev.map(msg =>
              msg.id === aiMessage.id ? { ...msg, text: trainingMessageText } : msg
            )
          );
          setPanelState(PanelState.Training);
          // End the stream processing here as the function call is the final action
          break;
        }
      }
    } catch (error) {
      console.error('Error streaming response:', error);
      const errorMessage = error instanceof Error ? error.message : 'Sorry, something went wrong.';
      setMessages(prev =>
        prev.map(msg =>
          msg.id === aiMessage.id ? { ...msg, text: errorMessage, isError: true } : msg
        )
      );
    } finally {
      setIsStreaming(false);
    }
  }, [messages, dataset]);

  const handleFileUpload = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      const lines = text.split('\n');
      const headers = lines[0].split(',').map(h => h.trim());
      const previewData = lines.slice(1, 11).map(line => line.split(','));

      const newDataset: Dataset = {
        filename: file.name,
        rows: lines.length - 1,
        columns: headers,
        preview: previewData,
      };
      setDataset(newDataset);
      setPanelState(PanelState.Preview);
      setTargetVariable(null);
      setTrainingResults(null);

      const fileInfoMessage = `Loaded \`${file.name}\`. What do you want to predict? For example: "churn".`;
      
       const aiMessage: Message = {
        id: `ai-${Date.now()}`,
        sender: Sender.AI,
        text: fileInfoMessage,
      };
      setMessages(prev => [...prev, aiMessage]);
    };
    reader.readAsText(file);
  }, []);

  const handleTrainingComplete = useCallback((results: TrainingResults) => {
    setTrainingResults(results);
    setPanelState(PanelState.Results);
    
    const resultsMessage = `Model training complete. Accuracy: ${(results.metrics.accuracy * 100).toFixed(1)}%. The full report is ready.`;
    const aiMessage: Message = {
      id: `ai-${Date.now()}`,
      sender: Sender.AI,
      text: resultsMessage,
    };
    setMessages(prev => [...prev, aiMessage]);
  }, []);

  const handleFileUploadClick = useCallback(() => {
    // Triggers the file input click globally since the input lives inside ChatInput.
    // While querySelector is generally avoided, this is a clean way to trigger the unified
    // file selection flow without propagating complex ref chains up and down the component tree.
    const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
    if (fileInput) {
      fileInput.click();
    }
  }, []);

  return (
    <div className="h-screen w-screen flex flex-col bg-transparent text-slate-200 overflow-hidden">
      <Header isScrolled={isScrolled} />
      <main className="flex-grow min-h-0">
        <SplitLayout
          left={
            <ChatPanel
              messages={messages}
              onSendMessage={handleSendMessage}
              onFileUpload={handleFileUpload}
              isStreaming={isStreaming}
              hasDataset={!!dataset}
              onChatScroll={handleChatScroll}
            />
          }
          right={
            <PreviewPanel
              state={panelState}
              dataset={dataset}
              results={trainingResults}
              onTrainingComplete={handleTrainingComplete}
              targetVariable={targetVariable}
              onFileUploadClick={handleFileUploadClick}
            />
          }
        />
      </main>
    </div>
  );
};

export default App;
