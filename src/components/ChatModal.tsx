import React, { useState } from 'react';
import { 
  X, 
  Send, 
  ShieldCheck, 
  MessageSquare, 
  User, 
  CheckCheck, 
  MapPin, 
  Sparkles,
  ArrowLeft
} from 'lucide-react';
import { ChatThread, ChatMessage, UserProfile } from '../types';

interface ChatModalProps {
  threads: ChatThread[];
  messages: Record<string, ChatMessage[]>;
  activeThreadId: string | null;
  setActiveThreadId: (id: string | null) => void;
  onSendMessage: (threadId: string, text: string) => void;
  onClose: () => void;
  user: UserProfile;
}

export const ChatModal: React.FC<ChatModalProps> = ({
  threads,
  messages,
  activeThreadId,
  setActiveThreadId,
  onSendMessage,
  onClose,
  user,
}) => {
  const [inputText, setInputText] = useState('');

  const currentThread = threads.find((t) => t.id === activeThreadId) || threads[0];
  const currentMessages = currentThread ? messages[currentThread.id] || [] : [];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !currentThread) return;

    onSendMessage(currentThread.id, inputText.trim());
    setInputText('');
  };

  const quickReplies = [
    'Is the price negotiable?',
    'Where in Harare/Bulawayo can we meet?',
    'Can you send extra pictures or video?',
    'Is payment via ZiG / EcoCash accepted?',
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/75 backdrop-blur-md">
      <div className="relative w-full max-w-4xl h-[85vh] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
        
        {/* Left Side: Threads Navigation */}
        <div className={`w-full md:w-80 border-r border-slate-200 dark:border-slate-800 flex flex-col bg-slate-50 dark:bg-slate-900/50 ${activeThreadId ? 'hidden md:flex' : 'flex'}`}>
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <MessageSquare className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <h2 className="font-bold text-sm text-slate-900 dark:text-white">In-App Messages</h2>
            </div>
            <button onClick={onClose} className="md:hidden p-1 text-slate-400">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Threads List */}
          <div className="flex-1 overflow-y-auto divide-y divide-slate-200 dark:divide-slate-800/60">
            {threads.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-400">
                No active conversations yet. Click "Chat Seller" on any listing to start messaging!
              </div>
            ) : (
              threads.map((thread) => {
                const isSelected = thread.id === currentThread?.id;
                return (
                  <div
                    key={thread.id}
                    onClick={() => setActiveThreadId(thread.id)}
                    className={`p-3.5 flex items-start space-x-3 cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-emerald-50 dark:bg-emerald-950/50 border-l-4 border-emerald-500'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    <img
                      src={thread.listingImage || thread.sellerAvatar}
                      alt={thread.listingTitle}
                      className="w-11 h-11 rounded-xl object-cover shrink-0"
                      referrerPolicy="no-referrer"
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="font-bold text-xs text-slate-900 dark:text-white truncate">
                          {thread.sellerName}
                        </span>
                        <span className="text-[10px] text-slate-400">{thread.lastMessageTime}</span>
                      </div>

                      <div className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 truncate">
                        {thread.listingTitle}
                      </div>

                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                        {thread.lastMessage}
                      </p>
                    </div>

                    {thread.unreadCount > 0 && (
                      <span className="bg-emerald-600 text-white font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center shrink-0">
                        {thread.unreadCount}
                      </span>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Side: Chat Conversation Stream */}
        {currentThread ? (
          <div className={`flex-1 flex flex-col h-full bg-white dark:bg-slate-900 ${!activeThreadId ? 'hidden md:flex' : 'flex'}`}>
            
            {/* Conversation Header */}
            <div className="p-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/80">
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setActiveThreadId(null)}
                  className="md:hidden p-1 text-slate-500"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>

                <img
                  src={currentThread.sellerAvatar}
                  alt={currentThread.sellerName}
                  className="w-9 h-9 rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />

                <div>
                  <div className="flex items-center space-x-1 font-bold text-xs text-slate-900 dark:text-white">
                    <span>{currentThread.sellerName}</span>
                    {currentThread.isSellerVerified && (
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                    )}
                  </div>
                  <div className="text-[11px] text-slate-500 truncate max-w-xs">
                    Re: <span className="font-semibold text-emerald-600 dark:text-emerald-400">{currentThread.listingTitle}</span> (${currentThread.listingPriceUSD.toLocaleString()})
                  </div>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50/50 dark:bg-slate-950/40">
              {currentMessages.map((msg) => {
                const isMe = msg.senderId === user.id || msg.senderId === 'user-current';

                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl p-3 text-xs shadow-xs ${
                        isMe
                          ? 'bg-emerald-600 text-white rounded-br-none'
                          : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 rounded-bl-none'
                      }`}
                    >
                      <p className="leading-relaxed">{msg.text}</p>
                      <div className={`text-[9px] mt-1 text-right ${isMe ? 'text-emerald-200' : 'text-slate-400'}`}>
                        {msg.timestamp}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quick Suggestions Chips */}
            <div className="px-3 py-2 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-x-auto scrollbar-none flex space-x-2">
              {quickReplies.map((reply, idx) => (
                <button
                  key={idx}
                  onClick={() => setInputText(reply)}
                  className="bg-slate-100 dark:bg-slate-800 hover:bg-emerald-100 dark:hover:bg-emerald-950 text-slate-700 dark:text-slate-300 hover:text-emerald-700 text-[11px] font-medium py-1 px-2.5 rounded-full whitespace-nowrap transition-colors border border-slate-200 dark:border-slate-700"
                >
                  {reply}
                </button>
              ))}
            </div>

            {/* Input Form Footer */}
            <form onSubmit={handleSend} className="p-3 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center space-x-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Type your message to seller..."
                className="flex-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
              />
              <button
                type="submit"
                disabled={!inputText.trim()}
                className="bg-emerald-600 hover:bg-emerald-700 text-white p-2.5 rounded-xl transition-all disabled:opacity-40"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center p-8 text-center text-xs text-slate-400">
            Select a conversation on the left to start messaging.
          </div>
        )}

      </div>
    </div>
  );
};
