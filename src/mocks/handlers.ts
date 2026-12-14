import { http, HttpResponse } from 'msw';
import { loginPath, loginSchema, type Session } from '../features/auth/contract';
import { demoCredentials } from '../features/auth/demoCredentials';

const demoSession: Session = {
  user: { id: 'demo-admin', name: 'Administrador', email: demoCredentials.email },
};

export const handlers = [
  http.post(loginPath, async ({ request }) => {
    const body: unknown = await request.json().catch(() => null);
    const input = loginSchema.safeParse(body);
    if (!input.success) {
      return HttpResponse.json({ code: 'INVALID_INPUT' }, { status: 400 });
    }
    if (
      input.data.email !== demoCredentials.email ||
      input.data.password !== demoCredentials.password
    ) {
      return HttpResponse.json({ code: 'INVALID_CREDENTIALS' }, { status: 401 });
    }
    return HttpResponse.json(demoSession);
  }),
];
