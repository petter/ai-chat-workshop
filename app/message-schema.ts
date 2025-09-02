import z from "zod/v4";

export type Message = z.output<typeof Message>;
export const Message = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string(),
});
