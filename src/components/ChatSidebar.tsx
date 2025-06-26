import React, { useState } from 'react';
import { ChatSession } from '../types';

interface ChatSidebarProps {
  chats: ChatSession[];
  currentChatId: string;
  onSelectChat: (id: string) => void;
  onNewChat: () => void;
  onRenameChat: (id: string, newName: string) => void;
  onDeleteChat: (id: string) => void;
}

export const ChatSidebar: React.FC<ChatSidebarProps> = ({ chats, currentChatId, onSelectChat, onNewChat, onRenameChat, onDeleteChat }) => {
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState('');

  const formatTime = (date: Date | string) => {
    const d = (date instanceof Date) ? date : new Date(date);
    if (isNaN(d.getTime())) return '';
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
  };

  const handleRename = (id: string) => {
    onRenameChat(id, renameValue.trim() || 'Untitled Chat');
    setRenamingId(null);
  };

  return (
    <div className="w-full bg-white border-r border-gray-200 flex flex-col h-full">
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <span className="text-lg font-bold text-gray-900">Chats</span>
        <button
          className="px-2 py-1 bg-primary-600 text-white rounded hover:bg-primary-700"
          onClick={onNewChat}
          title="New Chat"
        >
          +
        </button>
      </div>
      <div className="flex-1 overflow-y-auto">
        {chats.length === 0 ? (
          <div className="text-center text-gray-400 mt-8">No chats yet</div>
        ) : (
          <ul>
            {chats.map(chat => {
              const lastMessage = chat.messages && chat.messages.length > 0 ? chat.messages[chat.messages.length - 1] : null;
              return (
                <li
                  key={chat.id}
                  className={`flex flex-col px-4 py-2 cursor-pointer hover:bg-gray-100 ${chat.id === currentChatId ? 'bg-primary-50' : ''}`}
                  onClick={() => onSelectChat(chat.id)}
                >
                  <div className="flex items-center">
                    {renamingId === chat.id ? (
                      <input
                        className="flex-1 border rounded px-2 py-1 text-sm"
                        value={renameValue}
                        autoFocus
                        onChange={e => setRenameValue(e.target.value)}
                        onBlur={() => handleRename(chat.id)}
                        onKeyDown={e => {
                          if (e.key === 'Enter') {
                            handleRename(chat.id);
                          }
                        }}
                      />
                    ) : (
                      <>
                        <span className="flex-1 truncate text-sm font-medium" title={chat.name}>{chat.name}</span>
                        <button
                          className="ml-2 text-xs text-gray-400 hover:text-primary-600"
                          onClick={e => {
                            e.stopPropagation();
                            setRenamingId(chat.id);
                            setRenameValue(chat.name);
                          }}
                          title="Rename"
                        >✏️</button>
                        <button
                          className="ml-1 text-xs text-gray-400 hover:text-red-500"
                          onClick={e => {
                            e.stopPropagation();
                            onDeleteChat(chat.id);
                          }}
                          title="Delete"
                        >🗑️</button>
                      </>
                    )}
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs text-gray-500 truncate max-w-[120px]">
                      {lastMessage ? (lastMessage.text.length > 30 ? lastMessage.text.slice(0, 30) + '...' : lastMessage.text) : 'No messages yet'}
                    </span>
                    <span className="text-xs text-gray-400 ml-2">
                      {chat.updatedAt ? formatTime(chat.updatedAt) : ''}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}; 