import React, { useState, useEffect, useRef } from 'react';
import { Send, Menu, X, Bot, ShieldCheck, Lock, FileText } from 'lucide-react';
import { ChatMessage } from './ChatMessage';
import { FileUpload } from './FileUpload';
import { FileManager } from './FileManager';
import { ProgressIndicator } from './ProgressIndicator';
import { ChatSidebar } from './ChatSidebar';
import { Message, FileInfo, ChatSession, ProgressState, FailedFile } from '../types';

interface BotShieldChatbotProps {
  // API endpoints (optional)
  chatApiEndpoint?: string;
  list_filesApiEndpoint?: string;
  upload_filesApiEndpoint?: string;
  delete_fileApiEndpoint?: string;
  progressApiEndpoint?: string;

  // Customization
  botName?: string;
  botSubtitle?: string;
  emptyChatMessage?: string;
  emptyChatTitle?: string;
  initialQuestion?: string;
  // Add color theme props later
}

const getDefaultApiBaseUrl = () => {
  if (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
    return 'http://localhost:5005';
  }
  // For production, use same host (customize as needed)
  return `${window.location.protocol}//${window.location.hostname}${window.location.port ? ':' + window.location.port : ''}`;
};

export const BotShieldChatbot: React.FC<BotShieldChatbotProps> = ({
  chatApiEndpoint,
  list_filesApiEndpoint,
  upload_filesApiEndpoint,
  delete_fileApiEndpoint,
  progressApiEndpoint,
  botName = "BotShield",
  botSubtitle = "Ask questions about your documents",
  emptyChatMessage = "Start a conversation by asking a question about your documents.",
  emptyChatTitle = "No messages yet",
  initialQuestion,
}) => {
  const apiBaseUrl = getDefaultApiBaseUrl();

  // Use provided endpoint or fallback to default
  const chatApi = chatApiEndpoint || `${apiBaseUrl}/chat`;
  const listFilesApi = list_filesApiEndpoint || `${apiBaseUrl}/list_files`;
  const uploadFilesApi = upload_filesApiEndpoint || `${apiBaseUrl}/upload`;
  const deleteFileApi = delete_fileApiEndpoint || `${apiBaseUrl}/delete_file`;
  const progressApi = progressApiEndpoint || `${apiBaseUrl}/progress`;

  const [chats, setChats] = useState<ChatSession[]>([]);
  const [currentChatId, setCurrentChatId] = useState<string>('');
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<FileInfo[]>([]);
  const [progress, setProgress] = useState<ProgressState>({ total: 0, processed: 0, current: '', done_files: [], pending_files: [] });
  const [failedFiles, setFailedFiles] = useState<FailedFile[]>([]);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const [leftSidebarOpen, setLeftSidebarOpen] = useState(true);
  const [rightSidebarOpen, setRightSidebarOpen] = useState(true);
  const didInit = useRef(false);

  // Chat session persistence
  function loadChats(): ChatSession[] {
    try {
      const raw = localStorage.getItem('botshield_chat_sessions');
      if (!raw) return [];
      const arr = JSON.parse(raw);
      return arr.map((c: any) => ({ ...c, createdAt: new Date(c.createdAt), updatedAt: new Date(c.updatedAt) }));
    } catch (e) {
      console.error('BotShield: Error loading chats:', e);
      return [];
    }
  }

  function saveChats(chatsToSave: ChatSession[]) {
    try {
      localStorage.setItem('botshield_chat_sessions', JSON.stringify(chatsToSave));
    } catch (e) {
      console.error('BotShield: Error saving chats:', e);
    }
  }

  // Load chats from localStorage on mount
  useEffect(() => {
    if (didInit.current) return;
    didInit.current = true;
    const loaded = loadChats();
    if (loaded.length > 0) {
      setChats(loaded);
      const savedChatId = localStorage.getItem('botshield_current_chat_id');
      if (savedChatId && loaded.some(c => c.id === savedChatId)) {
        setCurrentChatId(savedChatId);
      } else {
        setCurrentChatId(loaded[0].id);
      }
    } else {
      handleNewChat();
    }
  }, []);

  // Save chats to localStorage whenever they change
  useEffect(() => {
    saveChats(chats);
  }, [chats]);

  // Save currentChatId to localStorage whenever it changes
  useEffect(() => {
    if (currentChatId) {
      localStorage.setItem('botshield_current_chat_id', currentChatId);
    }
  }, [currentChatId]);
  
  // Auto-scroll to bottom when new messages arrive or when typing indicator appears
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chats, isTyping]);

  // Poll for progress updates
  useEffect(() => {
    const pollProgress = async () => {
      try {
        const response = await fetch(progressApi);
        const data = await response.json();
        setProgress(data);
        setFailedFiles(data.failed_files || []);
      } catch (error) {
        console.error('BotShield: Error polling progress:', error);
      }
    };

    pollProgress();
    const interval = setInterval(pollProgress, 2000); 
    return () => clearInterval(interval);
  }, [progressApi]);

  // Fetch all uploaded files on mount
  const fetchFiles = async () => {
    try {
      const res = await fetch(listFilesApi);
      if (res.ok) {
        const files = await res.json();
        setUploadedFiles(files.map((file: any) => ({
          ...file,
          uploadedAt: new Date(file.uploadedAt),
        })));
      }
    } catch (error) {
      console.error('BotShield: Error fetching uploaded files:', error);
    }
  };

  useEffect(() => {
    fetchFiles();
  }, [listFilesApi]);


  const handleNewChat = () => {
    const newChat: ChatSession = {
      id: Date.now().toString(),
      name: 'New Chat',
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setChats(prev => [newChat, ...prev]);
    setCurrentChatId(newChat.id);
  };

  const handleSelectChat = (id: string) => {
    setCurrentChatId(id);
  };

  const handleRenameChat = (id: string, newName: string) => {
    setChats(prev => prev.map(c => c.id === id ? { ...c, name: newName, updatedAt: new Date() } : c));
  };

  const handleDeleteChat = (id: string) => {
    const remaining = chats.filter(c => c.id !== id);
    setChats(remaining);
    if (currentChatId === id) {
      if (remaining.length > 0) {
        setCurrentChatId(remaining[0].id);
      } else {
        handleNewChat();
      }
    }
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading || !currentChatId) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isUser: true,
      timestamp: new Date(),
    };
    
    const currentChat = chats.find(c => c.id === currentChatId);
    let newName = currentChat?.name || 'New Chat';
    if (currentChat && currentChat.messages.length === 0) {
        const trimmed = inputValue.trim();
        if (trimmed.length > 0) {
            const periodIdx = trimmed.indexOf('.') !== -1 ? trimmed.indexOf('.') : 30;
            newName = trimmed.slice(0, Math.min(periodIdx, 30));
            if (newName.length < trimmed.length) newName += '...';
        }
    }

    setChats(prev => prev.map(c => c.id === currentChatId ? { ...c, name: newName, messages: [...c.messages, userMessage], updatedAt: new Date() } : c));
    setInputValue('');
    setIsLoading(true);
    setIsTyping(true);

    try {
      const response = await fetch(chatApi, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: inputValue }),
      });

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: data.answer,
        isUser: false,
        timestamp: new Date(),
        sources: data.sources,
        contextQuality: data.context_quality,
        contextLength: data.context_length,
      };

      setChats(prev => prev.map(c => c.id === currentChatId ? { ...c, messages: [...c.messages, botMessage], updatedAt: new Date() } : c));
    } catch (error: any) {
      console.error('BotShield: Error sending message:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: error?.message || 'Sorry, I encountered an error. Please try again.',
        isUser: false,
        timestamp: new Date(),
      };
      setChats(prev => prev.map(c => c.id === currentChatId ? { ...c, messages: [...c.messages, errorMessage], updatedAt: new Date() } : c));
    } finally {
      setIsLoading(false);
      setIsTyping(false);
    }
  };
  
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleFileUpload = async (files: File[]) => {
    for (const file of files) {
      const formData = new FormData();
      formData.append('file', file);
      try {
        const res = await fetch(uploadFilesApi, {
          method: 'POST',
          body: formData,
        });
        const data = await res.json();
        if (res.ok && !data.error) {
          // Refresh file list after successful upload
          fetchFiles();
        } else {
          const errorMsg = data.error || data.warning || 'File upload failed';
          console.error('BotShield: File upload failed', errorMsg);
          alert(`File upload failed: ${errorMsg}`);
        }
      } catch (error) {
        console.error('BotShield: Error uploading file:', error);
        alert('Error uploading file: ' + error);
      }
    }
  };

  const handleFileDelete = async (fileName: string) => {
    try {
      const res = await fetch(`${deleteFileApi}?file_name=${encodeURIComponent(fileName)}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        // Refresh file list after successful delete
        fetchFiles();
      } else {
        console.error('BotShield: File deletion failed', await res.text());
      }
    } catch (error) {
      console.error('BotShield: Error deleting file:', error);
    }
  };

  const currentChat = chats.find(c => c.id === currentChatId);

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 to-blue-50 font-sans">
      {/* Left Sidebar: File/Docs */}
      <div className={`transition-all duration-300 ${leftSidebarOpen ? 'w-80' : 'w-0'} bg-white/80 backdrop-blur border-r border-gray-200 flex flex-col shadow-lg z-20`}>
        <div className={`flex items-center justify-between p-4 border-b border-gray-200 ${leftSidebarOpen ? '' : 'hidden'}`}>
          <h1 className="text-2xl font-bold text-gray-900">{botName}</h1>
          <button onClick={() => setLeftSidebarOpen(false)} className="p-1 rounded hover:bg-gray-100"><X className="h-5 w-5" /></button>
        </div>
        <button
          className={`absolute top-4 left-0 z-30 bg-primary-600 text-white rounded-r-lg p-2 shadow-lg transition-all duration-300 ${leftSidebarOpen ? 'hidden' : ''}`}
          onClick={() => setLeftSidebarOpen(true)}
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className={`${leftSidebarOpen ? '' : 'hidden'} flex-1 flex flex-col overflow-y-auto`}> 
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Upload Documents</h2>
            <FileUpload onUpload={handleFileUpload} />
            <span className="block text-xs text-gray-400 mt-2" title="Your files are processed locally and never uploaded to a server.">🔒 Files are private & local</span>
          </div>
          <div className="p-6 border-b border-gray-200">
            <ProgressIndicator progress={progress} failedFiles={failedFiles} />
          </div>
          <div className="flex-1 p-6 overflow-y-auto">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Uploaded Files</h2>
            <FileManager 
              files={uploadedFiles} 
              onDelete={handleFileDelete}
              progress={progress}
              failedFiles={failedFiles}
            />
          </div>
        </div>
      </div>
      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col relative bg-white/70 backdrop-blur rounded-xl shadow-xl m-4 overflow-hidden">
        <div className="bg-gradient-to-r from-primary-100 to-blue-100 border-b border-gray-200 p-6 flex items-center justify-between shadow-sm relative">
          <div className="flex items-center space-x-4">
            <div className="bg-primary-600 rounded-full p-2 shadow-md flex items-center justify-center relative">
              <Bot className="h-8 w-8 text-white" />
              <span title="Private & Secure">
                <ShieldCheck className="h-5 w-5 text-green-400 absolute -bottom-1 -right-1 bg-white rounded-full border border-white" />
              </span>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900 flex items-center space-x-2">
                <span>{currentChat?.name || 'Chat'}</span>
                <span className="inline-flex items-center px-2 py-0.5 rounded bg-green-100 text-green-800 text-xs font-semibold ml-2">
                  <Lock className="h-4 w-4 mr-1 text-green-500" /> Private & Secure
                </span>
              </h2>
              <p className="text-sm text-gray-600">{botSubtitle}</p>
            </div>
          </div>
          <button
            className="md:hidden p-2 rounded hover:bg-gray-100"
            onClick={() => setRightSidebarOpen(v => !v)}
            title="Toggle chat sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
        <div className="bg-green-50 border-b border-green-200 text-green-800 text-xs flex items-center px-6 py-2 space-x-2">
          <ShieldCheck className="h-4 w-4 text-green-500" />
          <span>Your chats and files are processed <b>locally</b>. Nothing leaves your device.</span>
        </div>
        <div className="flex-1 overflow-y-auto p-8 space-y-4 bg-gradient-to-br from-white to-blue-50">
          {currentChat?.messages.length === 0 ? (
            <div className="text-center text-gray-400 mt-20">
              <FileText className="mx-auto h-12 w-12 mb-4" />
              <h3 className="text-lg font-medium">{emptyChatTitle}</h3>
              <p className="text-sm">{emptyChatMessage}</p>
            </div>
          ) : (
            currentChat?.messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))
          )}
          {isTyping && (
            <div className="chat-message bot-message animate-pulse">
              <div className="flex items-start space-x-3">
                <div className="flex-1">
                  <div className="typing-indicator">
                    <span>AI is typing</span>
                    <div className="typing-dot"></div>
                    <div className="typing-dot" style={{ animationDelay: '0.2s' }}></div>
                    <div className="typing-dot" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>
        <div className="bg-white/90 border-t border-gray-200 p-6 flex items-center space-x-4 shadow-inner">
          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask a question about your documents..."
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none min-h-[48px] max-h-40 transition-all duration-200 shadow-sm"
            rows={1}
            disabled={isLoading}
            title="Your chat is private and never leaves your device."
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isLoading}
            className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-md"
          >
            <Send className="h-5 w-5" />
          </button>
        </div>
      </div>
      {/* Right Sidebar: Chat Sessions */}
      <div className={`transition-all duration-300 ${rightSidebarOpen ? 'w-72' : 'w-0'} bg-white/80 backdrop-blur border-l border-gray-200 flex flex-col shadow-lg z-20`}>
        <div className={`flex items-center justify-between p-4 border-b border-gray-200 ${rightSidebarOpen ? '' : 'hidden'}`}>
          <span className="text-lg font-bold text-gray-900">Chats</span>
          <button onClick={() => setRightSidebarOpen(false)} className="p-1 rounded hover:bg-gray-100"><X className="h-5 w-5" /></button>
        </div>
        <button
          className={`absolute top-4 right-0 z-30 bg-primary-600 text-white rounded-l-lg p-2 shadow-lg transition-all duration-300 ${rightSidebarOpen ? 'hidden' : ''}`}
          onClick={() => setRightSidebarOpen(true)}
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className={`${rightSidebarOpen ? '' : 'hidden'} flex-1 overflow-y-auto`}> 
          <ChatSidebar
            chats={chats}
            currentChatId={currentChatId}
            onSelectChat={handleSelectChat}
            onNewChat={handleNewChat}
            onRenameChat={handleRenameChat}
            onDeleteChat={handleDeleteChat}
          />
        </div>
      </div>
    </div>
  );
}; 