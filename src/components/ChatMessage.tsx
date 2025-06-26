import React from 'react';
import { Clock, FileText, AlertCircle, CheckCircle, Info, HelpCircle } from 'lucide-react';
import { Message } from '../types';

interface ChatMessageProps {
  message: Message;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const formatTime = (date: Date | string) => {
    const d = (date instanceof Date) ? date : new Date(date);
    if (isNaN(d.getTime())) return '';
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
  };

  const getContextQualityInfo = () => {
    if (!message.contextQuality) return null;

    const qualityConfig = {
      excellent: {
        icon: CheckCircle,
        color: 'text-green-600',
        bgColor: 'bg-green-50',
        borderColor: 'border-green-200',
        label: 'Complete Answer',
        description: 'Based on highly relevant information'
      },
      good: {
        icon: Info,
        color: 'text-blue-600',
        bgColor: 'bg-blue-50',
        borderColor: 'border-blue-200',
        label: 'Partial Answer',
        description: 'Based on relevant information (may be incomplete)'
      },
      weak: {
        icon: HelpCircle,
        color: 'text-yellow-600',
        bgColor: 'bg-yellow-50',
        borderColor: 'border-yellow-200',
        label: 'Limited Information',
        description: 'Based on weakly relevant information'
      },
      irrelevant: {
        icon: AlertCircle,
        color: 'text-orange-600',
        bgColor: 'bg-orange-50',
        borderColor: 'border-orange-200',
        label: 'Context Issue',
        description: 'Retrieved information seems irrelevant'
      },
      no_relevant_info: {
        icon: AlertCircle,
        color: 'text-red-600',
        bgColor: 'bg-red-50',
        borderColor: 'border-red-200',
        label: 'No Information',
        description: 'No relevant information found'
      }
    };

    const config = qualityConfig[message.contextQuality];
    const IconComponent = config.icon;

    return (
      <div className={`mt-3 p-3 ${config.bgColor} ${config.borderColor} border rounded-lg`}>
        <div className="flex items-center space-x-2 mb-1">
          <IconComponent className={`h-4 w-4 ${config.color}`} />
          <span className={`text-sm font-medium ${config.color}`}>{config.label}</span>
        </div>
        <p className="text-xs text-gray-600">{config.description}</p>
        {message.contextLength && (
          <p className="text-xs text-gray-500 mt-1">
            Context length: {message.contextLength.toLocaleString()} characters
          </p>
        )}
      </div>
    );
  };

  return (
    <div className={`chat-message ${message.isUser ? 'user-message' : 'bot-message'}`}>
      <div className="flex items-start space-x-3">
        <div className="flex-1">
          <p className="whitespace-pre-wrap">{message.text}</p>
          
          {getContextQualityInfo()}
          
          {message.sources && message.sources.length > 0 && (
            <div className="mt-3 p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <FileText className="h-4 w-4 text-gray-500" />
                <span className="text-sm font-medium text-gray-700">Sources:</span>
              </div>
              <div className="space-y-1">
                {message.sources.map((source, index) => (
                  <div key={index} className="text-xs text-gray-600">
                    • {source.source}
                    {typeof source.chunk === 'number' && !isNaN(source.chunk)
                      ? ` (section ${source.chunk + 1})`
                      : ''}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        
        <div className={`flex items-center space-x-1 text-xs ${message.isUser ? 'text-white/80' : 'text-gray-500'}`}>
          <Clock className="h-3 w-3" />
          <span>{formatTime(message.timestamp)}</span>
        </div>
      </div>
    </div>
  );
}; 