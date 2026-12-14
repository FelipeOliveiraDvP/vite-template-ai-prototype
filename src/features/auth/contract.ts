import { z } from 'zod';

export const loginPath = '/api/auth/login';

export const loginSchema = z.object({
  email: z.email({ error: 'Informe um e-mail válido.' }),
  password: z.string().min(1, { error: 'Informe a senha.' }),
});

export const sessionSchema = z.object({
  user: z.object({ id: z.string(), name: z.string(), email: z.email() }),
});

export type LoginInput = z.input<typeof loginSchema>;
export type Session = z.infer<typeof sessionSchema>;
