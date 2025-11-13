import React, { useState, useCallback, useEffect } from 'react';
import SplitLayout from './components/SplitLayout';
import ChatPanel from './components/ChatPanel';
import PreviewPanel from './components/PreviewPanel';
import Header from './components/Header';
import { getChatStream } from './services/geminiService';
import { Sender, PanelState, type Message, type Dataset, type TrainingResults } from './types';

const loadInitialState = () => {
  try {
    const serializedState = localStorage.getItem('vibe-ml-state');
    if (serializedState === null) {
      // Return default state if nothing is stored
      return {
        messages: [{
          id: '1',
          sender: Sender.AI,
          text: "Hi! I'm your ML assistant. Upload a CSV file to get started.",
          timestamp: new Date().toISOString(),
        }],
        panelState: PanelState.Upload,
        dataset: null,
        trainingResults: null,
      };
    }
    const state = JSON.parse(serializedState);
    // Validate and provide defaults for parts of the state that might be missing
    return {
      messages: state.messages || [],
      panelState: state.panelState || PanelState.Upload,
      dataset: state.dataset || null,
      trainingResults: state.trainingResults || null,
    };
  } catch (err) {
    console.error("Error loading state from localStorage:", err);
    // Return default state on error
    return {
      messages: [{
        id: '1',
        sender: Sender.AI,
        text: "Hi! I'm your ML assistant. Upload a CSV file to get started.",
        timestamp: new Date().toISOString(),
      }],
      panelState: PanelState.Upload,
      dataset: null,
      trainingResults: null,
    };
  }
};

const initialState = loadInitialState();

const App: React.FC = () => {
  const getInitialMessages = (): Message[] => {
    if (initialState.dataset) {
      return [{
        id: '1',
        sender: Sender.AI,
        text: `Welcome back! I see you have \`${initialState.dataset.filename}\` loaded. What would you like to do with it? For example, you can ask me to "predict customer churn".`,
        timestamp: new Date().toISOString(),
      }];
    }
    // loadInitialState already provides a default initial message
    return initialState.messages;
  };

  const [messages, setMessages] = useState<Message[]>(getInitialMessages());
  const [panelState, setPanelState] = useState<PanelState>(initialState.panelState);
  const [dataset, setDataset] = useState<Dataset | null>(initialState.dataset);
  const [trainingResults, setTrainingResults] = useState<TrainingResults | null>(initialState.trainingResults);
  const [isStreaming, setIsStreaming] = useState(false);
  
  // Effect to save app state to localStorage
  useEffect(() => {
    try {
      const stateToSave = {
        messages,
        panelState,
        dataset,
        trainingResults,
      };
      const serializedState = JSON.stringify(stateToSave);
      localStorage.setItem('vibe-ml-state', serializedState);
    } catch (err) {
      console.error("Error saving state to localStorage:", err);
    }
  }, [messages, panelState, dataset, trainingResults]);
  
  const handleSendMessage = useCallback(async (text: string) => {
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: Sender.User,
      text,
      timestamp: new Date().toISOString(),
    };

    const historyForApi = [...messages]; // History before new messages
    
    setIsStreaming(true);

    const aiMessage: Message = {
      id: `ai-${Date.now()}`,
      sender: Sender.AI,
      text: '',
      timestamp: new Date().toISOString(),
    };
    setMessages([...messages, userMessage, aiMessage]);

    try {
      const stream = getChatStream(text, historyForApi, dataset !== null);
      for await (const chunk of stream) {
        // Use functional update here to avoid race conditions with other state updaters
        setMessages(prev =>
          prev.map(msg =>
            msg.id === aiMessage.id ? { ...msg, text: msg.text + chunk } : msg
          )
        );
        
        if (chunk.includes("I'll train a model")) {
            setPanelState(PanelState.Training);
        }
      }
    } catch (error) {
      console.error('Error streaming response:', error);
      setMessages(prev =>
        prev.map(msg =>
          msg.id === aiMessage.id ? { ...msg, text: 'Sorry, something went wrong.' } : msg
        )
      );
    } finally {
      setIsStreaming(false);
    }
  }, [messages, dataset]);

  const handleFileUpload = useCallback((file: File) => {
    // In a real app, you would parse the CSV properly. Here we mock it.
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      const lines = text.split('\n');
      const headers = lines[0].split(',');
      const previewData = lines.slice(1, 11).map(line => line.split(','));

      const newDataset: Dataset = {
        filename: file.name,
        rows: lines.length - 1,
        columns: headers,
        preview: previewData,
      };
      setDataset(newDataset);
      setPanelState(PanelState.Preview);

      const fileInfoMessage = `I see you have uploaded \`${file.name}\`. It has ${newDataset.rows} rows and ${newDataset.columns.length} columns: ${newDataset.columns.slice(0, 5).join(', ')}... What would you like to predict?`;
      
       const aiMessage: Message = {
        id: `ai-${Date.now()}`,
        sender: Sender.AI,
        text: fileInfoMessage,
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [...prev, aiMessage]);
    };
    reader.readAsText(file);
  }, []);

  const handleTrainingComplete = useCallback((results: TrainingResults) => {
    setTrainingResults(results);
    setPanelState(PanelState.Results);
    
    const resultsMessage = `Done! Your model achieved ${Math.round(results.metrics.accuracy * 100)}% accuracy. Here are the results.`;
    const aiMessage: Message = {
      id: `ai-${Date.now()}`,
      sender: Sender.AI,
      text: resultsMessage,
      timestamp: new Date().toISOString(),
    };
    setMessages(prev => [...prev, aiMessage]);
  }, []);

  const showSuggestions = !dataset && messages.filter(m => m.sender === Sender.User).length === 0;

  return (
    <div className="h-screen w-screen flex flex-col bg-slate-50 dark:bg-slate-950 dark:bg-grid-pattern text-slate-800 dark:text-slate-200">
      <Header />
      <main className="flex-grow min-h-0">
        <SplitLayout
          left={
            <ChatPanel
              messages={messages}
              onSendMessage={handleSendMessage}
              onFileUpload={handleFileUpload}
              isStreaming={isStreaming}
              showSuggestions={showSuggestions}
            />
          }
          right={
            <PreviewPanel
              state={panelState}
              dataset={dataset}
              results={trainingResults}
              onTrainingComplete={handleTrainingComplete}
            />
          }
        />
      </main>
    </div>
  );
};

export default App;