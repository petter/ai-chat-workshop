import { NextResponse } from "next/server";
import z from "zod";

import { Message } from "@/app/message-schema";

const requestBody = z.object({
  messages: z.array(Message),
});

export async function POST(request: Request) {
  const body = await request.json();
  const { messages } = requestBody.parse(body);
  const lastMessage = messages.at(-1);

  return NextResponse.json({
    messages: [
      ...messages,
      {
        content: lastMessage?.content ?? "",
        role: "assistant",
      } satisfies Message,
    ],
  });
}
