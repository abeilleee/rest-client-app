import { z } from 'zod';

const emailErrorMessage = 'Please use a valid email';
const passwordErrorMessage = 'Please use a correct password';

export const signScheme = z.object({
  email: z.email(emailErrorMessage).min(1, emailErrorMessage),
  password: z
    .string()
    .min(8, passwordErrorMessage)
    .regex(/\p{L}/u, passwordErrorMessage)
    .regex(/\p{N}/u, passwordErrorMessage)
    .regex(/[^\p{L}\p{N}]/u, passwordErrorMessage),
});

export const restRequestSchema = z.object({
  url: z.url(),
  method: z.enum(['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'HEAD', 'OPTIONS']),
  headers: z.record(z.string(), z.string()).optional(),
  body: z.unknown().optional(),
});

export type SignFormData = z.infer<typeof signScheme>;
export type RestRequestValidated = z.infer<typeof restRequestSchema>;
