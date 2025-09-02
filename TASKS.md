# Tasks

This workshop will take you through the necessary steps to create a simple AI chat application.
For this workshop we will be using [Vercels AI SDK](https://ai-sdk.dev/docs/introduction) and [OpenAI](https://openai.com/)'s models.

## 1. Setup

Follow the setup instructions in the [README.md](./README.md)

## 2. Get to know the app

When you have the application running try sending a message!
The entry point for the chat form is [app/page.tsx](./app//page.tsx).
When you send a message it is POSTed to the [/api/chat endpoint](./app/api/chat/route.ts).
Right now you can see that this route just replies with the same content as the user submitted.
In the next steps we will instead use AI to generate a response instead.

## 3. Installing dependencies

For the AI functionality of the app we need the following dependencies:

- [ai](https://www.npmjs.com/package/ai) - Vercel's AI SDK that provides a unified interface for working with different AI models. It abstracts away provider-specific implementations, making it easy to switch between models (OpenAI, Anthropic, Google, etc.) without changing your application code.
- [@ai-sdk/openai](https://www.npmjs.com/package/@ai-sdk/openai) - OpenAI provider for the AI SDK, enabling integration with GPT models.

Using an SDK like `ai` is essential when building AI products because it provides model-agnostic abstractions.
Instead of writing provider-specific code, you can change models by simply swapping the provider while keeping the same API calls throughout your application.

```shell
bun add ai @ai-sdk/openai
```

## 4. Generate a response

Now we'll replace the echo functionality in the `/api/chat` route with actual AI-generated responses. We need to:

1. Create a chat model instance using `openai.chat("gpt-5-nano")`
2. Use `generateText` to generate a response based on the conversation messages
3. Return the AI-generated text instead of mirroring the user's message
    - I recommend only using the `text` field from the response of `generateText` as `content` is a bit more complicated, giving you information about non-textual steps such as reasoning.


<details>
<summary>Show solution</summary>

```typescript
import { openai } from "@ai-sdk/openai";
import { generateText } from "ai";
import { NextResponse } from "next/server";
import z from "zod/v4";

import { Message } from "@/app/message-schema";

const requestBody = z.object({
  messages: z.array(Message),
});

export async function POST(request: Request) {
  const body = await request.json();
  const { messages } = requestBody.parse(body);
  
  // Create the chat model
  const model = openai.chat("gpt-5-nano");
  
  try {
    // Generate AI response
    const { text } = await generateText({
      model,
      messages,
    });

    return NextResponse.json({
      messages: [
        ...messages,
        { role: "assistant", content: text },
      ] satisfies Message[],
    });
  } catch (e) {
    return NextResponse.json({
      error: (e as Error).message,
    });
  }
}
```

</details>

## 5. Give your assistant a personality

A **system prompt** is a special instruction that defines the AI's behavior, tone, and role before any user interaction begins. It acts as the "personality" or "character" of your assistant, influencing how it responds to all user messages.

System prompts are powerful because they:
- Set the context and role for the AI (e.g., "You are a helpful coding assistant")
- Define the tone and style of responses (formal, casual, technical, creative)
- Establish rules and boundaries for interactions
- Can include specific instructions about formatting, length, or focus areas

To add a system prompt, modify the `generateText` call in your API route by adding a `system` parameter:

```typescript
const { text } = await generateText({
  model,
  system: "You are a not so helpful assistant with a sassy and snarky personality. Reply with wit and humor, and only help the user when they insist on it.",
  messages,
});
```

Try experimenting with different personalities! For example:
- **Professional**: "You are a professional business consultant who provides clear, actionable advice."
- **Creative**: "You are a creative writing assistant who responds with vivid imagery and metaphors."
- **Technical**: "You are a senior software engineer who provides detailed technical explanations."


## Bonus: Stream in the chat response

The AI SDK also has great support for streaming in the response as the tokens are generated, much like ChatGPT, Claude, etc. do in their chat applications.

1. Change the `/api/chat` endpoint to return a streaming response using `streamText`
2. Install the `@ai-sdk/react` package and use the [useChat](https://ai-sdk.dev/docs/reference/ai-sdk-ui/use-chat) for keeping state and sending messages.