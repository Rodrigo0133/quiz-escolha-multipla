import z from "zod";

export const form = z.object({
  id: z.string(),
  questions: z.array(z.record(z.string(), z.unknown())),
});

export type FormType = z.infer<typeof form>;
