
import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Sender, type Message } from '../types';
import MLBuddyAvatar from './MLBuddyAvatar';
import AlertTriangleIcon from './icons/AlertTriangleIcon';

interface ChatMessageProps {
  message: Message;
  isStreaming: boolean;
  style?: React.CSSProperties;
}

const BlinkingCursor: React.FC = () => (
    <span className="inline-block w-0.5 h-5 bg-indigo-400 animate-pulse ml-1 translate-y-0.5"></span>
);

const ChatMessage: React.FC<ChatMessageProps> = ({ message, isStreaming, style }) => {
  const isUser = message.sender === Sender.User;
  const isError = message.isError ?? false;
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(message.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getBubbleClasses = () => {
    if (isUser) {
        return 'bg-gradient-to-br from-indigo-600 to-blue-600 text-white shadow-lg shadow-indigo-500/20 rounded-t-2xl rounded-l-2xl rounded-br-sm';
    }
    if (isError) {
        return 'bg-red-900/20 border border-red-500/30 text-red-300 rounded-2xl';
    }
    return 'bg-zinc-900/50 backdrop-blur-sm border border-white/5 text-slate-200 shadow-xl rounded-t-2xl rounded-r-2xl rounded-bl-sm group-hover:bg-zinc-900/80 transition-colors duration-300';
  };
  
  return (
    <div 
        className={`group flex items-start gap-4 ${isUser ? 'justify-end' : ''} animate-fade-in`}
        style={style}
    >
      {!isUser && (
        <div className="flex-shrink-0 mt-1">
            <MLBuddyAvatar />
        </div>
      )}

      <div className={`relative flex flex-col max-w-md sm:max-w-lg lg:max-w-2xl ${isUser ? 'items-end' : 'items-start'}`}>
        <div className={`relative px-6 py-4 text-[15px] leading-relaxed ${getBubbleClasses()}`}>
          {isError && (
              <div className="absolute -left-2 -top-2 p-1 bg-[#141414] rounded-full border border-red-500/30">
                  <AlertTriangleIcon className="w-4 h-4 text-red-400" />
              </div>
          )}

          {isUser ? (
            <p className="whitespace-pre-wrap break-words font-medium tracking-wide">
              {message.text}
            </p>
          ) : (
            <div className="prose prose-invert prose-sm max-w-none prose-p:leading-relaxed prose-pre:bg-black/30 prose-pre:border prose-pre:border-white/10 prose-pre:rounded-xl">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  table: ({node, ...props}) => <div className="overflow-x-auto my-4 rounded-lg border border-white/10"><table className="min-w-full divide-y divide-white/10" {...props} /></div>,
                  thead: ({node, ...props}) => <thead className="bg-white/5" {...props} />,
                  th: ({node, ...props}) => <th className="px-4 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider" {...props} />,
                  td: ({node, ...props}) => <td className="px-4 py-3 text-sm text-slate-300 whitespace-nowrap" {...props} />,
                  p: ({node, ...props}) => <p className="mb-4 last:mb-0" {...props} />,
                  a: ({node, ...props}) => <a className="text-blue-400 hover:underline" target="_blank" rel="noopener noreferrer" {...props} />,
                }}
              >
                {message.text}
              </ReactMarkdown>
              {isStreaming && !isError && <BlinkingCursor />}
            </div>
          )}
        </div>

        {/* Copy Button for AI messages */}
        {!isUser && !isError && (
            <div className="absolute -bottom-8 left-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <button
                    onClick={handleCopy}
                    className="flex items-center gap-1.5 px-2 py-1 text-xs font-medium text-slate-500 hover:text-slate-300 transition-colors"
                >
                    {copied ? (
                        <>
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-500"><polyline points="20 6 9 17 4 12"></polyline></svg>
                            <span className="text-green-500">Copied</span>
                        </>
                    ) : (
                        <>
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                            <span>Copy</span>
                        </>
                    )}
                </button>
            </div>
        )}
      </div>
    </div>
  );
};

export default ChatMessage;
