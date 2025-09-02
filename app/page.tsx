"use client";

import { useState } from "react";
import z from "zod/v4";

import { Chat } from "@/components/chat";
import { Message } from "./message-schema";

const dummyMessages: Message[] = [
  {
    content: "Hello! How can I help you today?",
    role: "assistant",
  },
  {
    content: "I need help with my Next.js project",
    role: "user",
  },
  {
    content:
      "I'd be happy to help! What specifically would you like to work on?",
    role: "assistant",
  },
];

const responseSchema = z.object({
  messages: z.array(Message),
});

export default function Home() {
  const [messages, setMessages] = useState<Message[]>(dummyMessages);

  return (
    <div className="flex flex-col h-screen max-w-4xl mx-auto">
      <div className="bg-white border-b p-4">
        <h1 className="text-xl font-semibold">AI Chat</h1>
      </div>

      <Chat
        messages={messages}
        onSendMessage={async (content: string) => {
          const userMessage: Message = {
            content,
            role: "user",
          };

          setMessages((prev) => [...prev, userMessage]);
          const response = await fetch("/api/chat", {
            method: "POST",
            body: JSON.stringify({ messages: [...messages, userMessage] }),
          });
          const responseBody = await response.json();
          const { messages: newMessages } = responseSchema.parse(responseBody);
          setMessages(newMessages);
        }}
      />
    </div>
  );
}
