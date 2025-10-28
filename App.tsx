
import React, { useState, useCallback, useEffect, useRef } from 'react';
import SplitLayout from './components/SplitLayout';
import ChatPanel from './components/ChatPanel';
import PreviewPanel from './components/PreviewPanel';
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
  const [messages, setMessages] = useState<Message[]>(initialState.messages);
  const [panelState, setPanelState] = useState<PanelState>(initialState.panelState);
  const [dataset, setDataset] = useState<Dataset | null>(initialState.dataset);
  const [trainingResults, setTrainingResults] = useState<TrainingResults | null>(initialState.trainingResults);
  const [isStreaming, setIsStreaming] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const savedTheme = localStorage.getItem('vibe-ml-theme');
    if (savedTheme) {
        return savedTheme as 'light' | 'dark';
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  
  const conversationHistory = useRef<Message[]>(messages);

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
  
  // Effect to manage dark mode class and save theme to localStorage
  useEffect(() => {
    if (theme === 'dark') {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('vibe-ml-theme', theme);
  }, [theme]);

  useEffect(() => {
    conversationHistory.current = messages;
  }, [messages]);

  const handleToggleTheme = useCallback(() => {
      setTheme(prev => prev === 'light' ? 'dark' : 'light');
  }, []);

  const handleSendMessage = useCallback(async (text: string) => {
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: Sender.User,
      text,
      timestamp: new Date().toISOString(),
    };
    setMessages(prev => [...prev, userMessage]);
    setIsStreaming(true);

    const aiMessage: Message = {
      id: `ai-${Date.now()}`,
      sender: Sender.AI,
      text: '',
      timestamp: new Date().toISOString(),
    };
    setMessages(prev => [...prev, aiMessage]);

    try {
      const stream = getChatStream(text, conversationHistory.current, dataset !== null);
      for await (const chunk of stream) {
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
  }, [dataset]);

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
      handleSendMessage(fileInfoMessage);
    };
    reader.readAsText(file);
  }, [handleSendMessage]);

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

  return (
    <div className="h-screen w-screen bg-gray-50 dark:bg-gray-900 font-sans text-gray-800 dark:text-gray-200">
      <SplitLayout
        left={
          <ChatPanel
            messages={messages}
            onSendMessage={handleSendMessage}
            onFileUpload={handleFileUpload}
            isStreaming={isStreaming}
            theme={theme}
            onToggleTheme={handleToggleTheme}
          />
        }
        right={
          <PreviewPanel
            state={panelState}
            dataset={dataset}
            results={trainingResults}
            onTrainingComplete={handleTrainingComplete}
            theme={theme}
          />
        }
      />
    </div>
  );
};

export default App;
