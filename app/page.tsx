"use client";

import { useEffect, useRef, useState } from "react";

import { ChatInput } from "../components/chat-input";
import { ChatMessage } from "../components/chat-message";
import type { Message } from "../types/chat";

const dummyMessages: Message[] = [
  {
    id: "1",
    content: "Hello! How can I help you today?",
    role: "agent",
    timestamp: new Date(Date.now() - 5 * 60 * 1000),
  },
  {
    id: "2",
    content: "I need help with my Next.js project",
    role: "user",
    timestamp: new Date(Date.now() - 3 * 60 * 1000),
  },
  {
    id: "3",
    content:
      "I'd be happy to help! What specifically would you like to work on?",
    role: "agent",
    timestamp: new Date(Date.now() - 2 * 60 * 1000),
  },
];

export default function Home() {
  const [messages, setMessages] = useState<Message[]>(dummyMessages);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // biome-ignore lint/correctness/useExhaustiveDependencies: when messages change we want to scroll to the newest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex flex-col h-screen max-w-4xl mx-auto">
      <div className="bg-white border-b p-4">
        <h1 className="text-xl font-semibold">AI Chat</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}
        <div ref={messagesEndRef} />
      </div>

      <ChatInput
        onSendMessage={(content: string) => {
          const userMessage: Message = {
            id: Date.now().toString(),
            content,
            role: "user",
            timestamp: new Date(),
          };

          setMessages((prev) => [...prev, userMessage]);

          setTimeout(() => {
            const aiMessage: Message = {
              id: (Date.now() + 1).toString(),
              content:
                "This is a dummy AI response. In a real implementation, this would be connected to an AI service.",
              role: "agent",
              timestamp: new Date(),
            };
            setMessages((prev) => [...prev, aiMessage]);
          }, 1000);
        }}
      />
    </div>
  );
}
