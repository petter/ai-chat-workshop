import { useEffect, useRef } from "react";

import type { Message } from "@/app/message-schema";
import { ChatMessage } from "./chat-message";
import { ChatInput } from "./chat-input";

interface Props {
  messages: Message[];
  onSendMessage: (content: string) => void;
}
export function Chat({ messages, onSendMessage }: Props) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // biome-ignore lint/correctness/useExhaustiveDependencies: when messages change we want to scroll to the newest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div>
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: messages don't change order
          <ChatMessage key={i} message={message} />
        ))}
        <div ref={messagesEndRef} />
      </div>

      <ChatInput onSendMessage={onSendMessage} />
    </div>
  );
}
