import { NextResponse } from "next/server";
import z from "zod";

import { Message } from "@/app/message-schema";

const requestBody = z.object({
  messages: z.array(Message),
});

export async function POST(request: Request) {
  const body = await request.json();
  const { messages } = requestBody.parse(body);
  try {
    // Change me
    const responseMessage = messages.at(-1)?.content ?? "";

    return NextResponse.json({
      messages: [
        ...messages,
        { role: "assistant", content: responseMessage },
      ] satisfies Message[],
    });
  } catch (e) {
    return NextResponse.json({
      error: (e as Error).message,
    });
  }
}
