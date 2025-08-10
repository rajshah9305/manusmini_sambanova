import React, { useState, useRef, useEffect } from 'react';
import { Send, Loader2, AlertCircle } from 'lucide-react';
import { Button } from '../ui/Button';
import { MessageBubble } from './MessageBubble';
import { ProgressTracker } from './ProgressTracker';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

interface ProgressStep {
  step: number;
  status: 'pending' | 'executing' | 'completed' | 'failed';
  message: string;
  progress: number;
  action?: string;
  plan?: {
    plan: Array<{ description: string }>;
  };
}

interface ChatInterfaceProps {
  messages: Message[];
  isLoading: boolean;
  progress: ProgressStep | null;
  onSendMessage: (message: string) => void;
  onStopTask?: () => void;
}

export function ChatInterface({ 
  messages, 
  isLoading, 
  progress, 
  onSendMessage, 
  onStopTask 
}: ChatInterfaceProps) {
  const [inputMessage, setInputMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, progress]);

  const handleSubmit = async () => {
    if (!inputMessage.trim() || isSubmitting) return;
    
    setIsSubmitting(true);
    try {
      await onSendMessage(inputMessage.trim());
      setInputMessage('');
    } catch (error) {
      console.error('Failed to send message:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full text-gray-500">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">🤖</span>
              </div>
              <h3 className="text-lg font-medium mb-2">Welcome to ManusMini</h3>
              <p className="text-sm max-w-md">
                I&apos;m your autonomous AI agent. Describe what you&apos;d like me to work on, 
                and I&apos;ll plan and execute the task step by step.
              </p>
              <div className="mt-6 space-y-2 text-xs text-left max-w-sm mx-auto">
                <div className="p-3 bg-white rounded-lg border">
                  <strong>Try asking:</strong>
                  <ul className="mt-2 space-y-1 text-gray-600">
                    <li>• &ldquo;Research the latest AI trends and create a summary&rdquo;</li>
                    <li>• &ldquo;Analyze this data and provide insights&rdquo;</li>
                    <li>• &ldquo;Create a business plan for a coffee shop&rdquo;</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <>
            {messages.map((message) => (
              <MessageBubble
                key={message.id}
                message={message}
                isUser={message.role === 'user'}
              />
            ))}
            
            {/* Progress Tracker */}
            {progress && (
              <div className="mt-4">
                <ProgressTracker progress={progress} />
              </div>
            )}
            
            {/* Loading Indicator */}
            {isLoading && !progress && (
              <div className="flex items-center space-x-2 text-gray-500">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="text-sm">AI agent is thinking...</span>
              </div>
            )}
          </>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t bg-white p-4">
        <div className="flex space-x-2">
          <div className="flex-1 relative">
            <textarea
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Describe what you'd like me to work on..."
              className="w-full p-3 pr-12 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              rows={Math.min(Math.max(inputMessage.split('\n').length, 1), 4)}
              disabled={isSubmitting}
            />
            
            {/* Character count */}
            <div className="absolute bottom-2 right-2 text-xs text-gray-400">
              {inputMessage.length}/2000
            </div>
          </div>
          
          <div className="flex flex-col space-y-2">
            <Button
              onClick={handleSubmit}
              disabled={!inputMessage.trim() || isSubmitting}
              size="lg"
              className="h-12"
            >
              {isSubmitting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
            </Button>
            
            {isLoading && onStopTask && (
              <Button
                onClick={onStopTask}
                variant="outline"
                size="sm"
                className="text-red-600 border-red-300 hover:bg-red-50"
              >
                <AlertCircle className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
        
        {/* Input hints */}
        <div className="mt-2 text-xs text-gray-500 flex items-center justify-between">
          <span>Press Enter to send, Shift+Enter for new line</span>
          {inputMessage.length > 1800 && (
            <span className="text-orange-500">
              {2000 - inputMessage.length} characters remaining
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
