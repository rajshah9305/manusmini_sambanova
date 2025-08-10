'use client'

import { useState } from 'react'
import { ChatInterface } from '@/components/chat/ChatInterface'

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async (message: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: message,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `I received your message: "${message}". This is a demo response. In the full application, I would process your request and provide intelligent assistance.`,
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsLoading(false);
    }, 2000);
  };

  const handleStopTask = () => {
    setIsLoading(false);
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center text-gray-900 mb-8">
          ManusMini AI Services
        </h1>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          AI-powered document processing and intelligent chat services for your business needs.
        </p>
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg h-[600px]">
          <ChatInterface
            messages={messages}
            isLoading={isLoading}
            progress={null}
            onSendMessage={handleSendMessage}
            onStopTask={handleStopTask}
          />
        </div>
      </div>
    </main>
  )
}
