import { type LoginInput, loginPath, sessionSchema } from './contract';

export class InvalidCredentialsError extends Error {}

export async function login(input: LoginInput) {
  const response = await fetch(loginPath, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });

  if (response.status === 401) {
    throw new InvalidCredentialsError();
  }
  if (!response.ok) {
    throw new Error(`Login failed (${response.status})`);
  }

  const data: unknown = await response.json();
  return sessionSchema.parse(data);
}
