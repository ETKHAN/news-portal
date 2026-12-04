import { z } from "zod";
import { HttpError } from "@/lib/api";

const required = (label: string) => z.string(`${label} is required`).trim().min(1, `${label} is required`);

const email = required("Email").toLowerCase().pipe(z.email("Enter a valid email address"));

export const loginSchema = z.object({
  email,
  password: z.string("Password is required").min(1, "Password is required")
});

export const registerSchema = z.object({
  name: required("Name").pipe(z.string().min(2, "Name must be at least 2 characters").max(60)),
  email,
  password: z.string("Password is required").min(8, "Password must be at least 8 characters").max(72)
});

// Parse input or throw a 400 with the first problem.
export function parse<T extends z.ZodType>(schema: T, data: unknown): z.output<T> {
  const result = schema.safeParse(data);
  if (!result.success) throw new HttpError(400, result.error.issues[0].message);
  return result.data;
}
