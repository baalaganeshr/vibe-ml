
import React, { useState, memo } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Sender, type Message } from '../types';
import MLBuddyAvatar from './MLBuddyAvatar';
import AlertTriangleIcon from './icons/AlertTriangleIcon';
import CopyIcon from './icons/CopyIcon';
import CheckIcon from './icons/CheckIcon';

interface ChatMessageProps {
  message: Message;
  isStreaming: boolean;
  style?: React.CSSProperties;
}

const BlinkingCursor: React.FC = () => (
    <span className="inline-block w-1.5 h-4 bg-indigo-400 rounded-full animate-pulse ml-1 align-middle"></span>
);

const CopyButton: React.FC<{ text: string }> = ({ text }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className="p-1.5 text-zinc-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-md transition-all duration-200"
      title="Copy code"
    >
      {copied ? <CheckIcon className="w-3.5 h-3.5 text-green-400" /> : <CopyIcon className="w-3.5 h-3.5" />}
    </button>
  );
};

const ChatMessage: React.FC<ChatMessageProps> = memo(({ message, isStreaming, style }) => {
  const isUser = message.sender === Sender.User;
  const isError = message.isError ?? false;

  const getBubbleClasses = () => {
    if (isUser) {
        return 'bg-gradient-to-br from-indigo-600 to-blue-700 text-white rounded-2xl rounded-tr-sm shadow-lg shadow-indigo-500/10 border border-indigo-500/20';
    }
    if (isError) {
        return 'bg-red-950/30 border border-red-500/30 text-red-200 rounded-2xl rounded-tl-sm';
    }
    return 'bg-zinc-900/80 backdrop-blur-sm border border-white/5 text-zinc-200 rounded-2xl rounded-tl-sm shadow-sm';
  };

  return (
    <div 
        className={`flex items-start gap-4 mb-6 ${isUser ? 'flex-row-reverse' : ''} animate-fade-in group`}
        style={style}
    >
      {!isUser && (
        <div className="flex-shrink-0 mt-1">
            <MLBuddyAvatar className="w-8 h-8 rounded-full shadow-lg ring-1 ring-white/10" />
        </div>
      )}

      <div className={`relative max-w-[85%] sm:max-w-[80%] lg:max-w-[70%] ${isUser ? 'ml-auto' : 'mr-auto'}`}>
         {isError && (
              <div className="absolute -left-2 -top-2 p-1.5 bg-zinc-900 rounded-full border border-red-500/30 shadow-lg z-10">
                  <AlertTriangleIcon className="w-4 h-4 text-red-400" />
              </div>
          )}

        <div className={`px-5 py-4 overflow-hidden ${getBubbleClasses()}`}>
            {isUser ? (
                 <p className="whitespace-pre-wrap break-words text-[15px] leading-relaxed font-medium">
                    {message.text}
                 </p>
            ) : (
                <div className="prose prose-invert prose-sm max-w-none prose-p:leading-relaxed prose-pre:bg-black/30 prose-pre:border prose-pre:border-white/10 prose-pre:rounded-xl">
                    <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={{
                            code({node, inline, className, children, ...props}: any) {
                                const match = /language-(\w+)/.exec(className || '');
                                const codeText = String(children).replace(/\n$/, '');

                                return !inline ? (
                                <div className="relative group/code my-4 rounded-xl overflow-hidden bg-[#0d0d0d] border border-white/10 shadow-inner">
                                    <div className="flex items-center justify-between px-4 py-2 bg-white/[0.02] border-b border-white/5">
                                        <div className="flex items-center gap-2">
                                            <span className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/50"></span>
                                            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/20 border border-yellow-500/50"></span>
                                            <span className="w-2.5 h-2.5 rounded-full bg-green-500/20 border border-green-500/50"></span>
                                            <span className="ml-2 text-xs text-zinc-500 font-mono uppercase tracking-wider">{match ? match[1] : 'text'}</span>
                                        </div>
                                        <CopyButton text={codeText} />
                                    </div>
                                    <div className="p-4 overflow-x-auto custom-scrollbar">
                                        <code className={`${className} text-sm font-mono leading-relaxed`} {...props}>
                                            {children}
                                        </code>
                                    </div>
                                </div>
                                ) : (
                                <code className="px-1.5 py-0.5 rounded-md bg-white/10 text-indigo-200 text-sm font-mono border border-white/5" {...props}>
                                    {children}
                                </code>
                                );
                            },
                            table({children}) {
                                return (
                                <div className="overflow-x-auto my-4 rounded-lg border border-white/10 shadow-sm">
                                    <table className="min-w-full divide-y divide-white/10 text-sm">
                                        {children}
                                    </table>
                                </div>
                                );
                            },
                            thead({children}) {
                                return <thead className="bg-white/5 text-zinc-100 font-semibold">{children}</thead>;
                            },
                            tbody({children}) {
                                return <tbody className="divide-y divide-white/5 bg-transparent">{children}</tbody>;
                            },
                            tr({children}) {
                                return <tr className="transition-colors hover:bg-white/[0.02]">{children}</tr>;
                            },
                            th({children}) {
                                return <th className="px-4 py-3 text-left tracking-wider uppercase text-xs font-medium text-zinc-400">{children}</th>;
                            },
                            td({children}) {
                                return <td className="px-4 py-3 text-zinc-300 whitespace-nowrap">{children}</td>;
                            },
                            a({href, children}) {
                                return (
                                    <a href={href} target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:text-indigo-300 underline decoration-indigo-400/30 underline-offset-2 transition-colors">
                                        {children}
                                    </a>
                                );
                            },
                            ul({children}) {
                                return <ul className="list-disc pl-5 space-y-1 marker:text-zinc-500">{children}</ul>;
                            },
                            ol({children}) {
                                return <ol className="list-decimal pl-5 space-y-1 marker:text-zinc-500">{children}</ol>;
                            },
                            blockquote({children}) {
                                return <blockquote className="border-l-2 border-indigo-500/50 pl-4 italic text-zinc-400 my-4 bg-indigo-500/5 py-1 pr-2 rounded-r-md">{children}</blockquote>;
                            }
                        }}
                    >
                        {message.text + (isStreaming ? ' ' : '')}
                    </ReactMarkdown>
                     {isStreaming && <BlinkingCursor />}
                </div>
            )}
        </div>

        {/* Timestamp or Status (Optional, keeping it clean for now) */}
      </div>
    </div>
  );
});

export default ChatMessage;
