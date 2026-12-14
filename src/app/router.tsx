import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  createBrowserRouter,
  Navigate,
  Outlet,
  useNavigate,
  useOutletContext,
} from 'react-router-dom';
import { notifications } from '@mantine/notifications';
import { AuthLayout } from '../components/layout/AuthLayout';
import { PrivateLayout } from '../components/layout/PrivateLayout';
import { StatusPage } from '../components/shared/StatusPage';
import type { Session } from '../features/auth/contract';
import { demoCredentials } from '../features/auth/demoCredentials';
import { InvalidCredentialsError, login } from '../features/auth/login';
import { LoginForm } from '../features/auth/LoginForm';
import { sessionStore } from '../features/auth/sessionStorage';
import { DashboardPage } from '../pages/DashboardPage';

interface SessionContext {
  session: Session | null;
  updateSession: (session: Session | null) => void;
}

function SessionRoute() {
  const [session, setSession] = useState(() => sessionStore.read());

  function updateSession(nextSession: Session | null) {
    sessionStore.write(nextSession);
    setSession(nextSession);
  }

  return <Outlet context={{ session, updateSession } satisfies SessionContext} />;
}

function LoginRoute() {
  const { session, updateSession } = useOutletContext<SessionContext>();
  const mutation = useMutation({ mutationFn: login });

  if (session) {
    return <Navigate to="/dashboard" replace />;
  }

  let error: string | undefined;
  if (mutation.isError) {
    error =
      mutation.error instanceof InvalidCredentialsError
        ? 'E-mail ou senha incorretos.'
        : 'Não foi possível entrar. Tente novamente.';
  }

  return (
    <AuthLayout>
      <LoginForm
        initialValues={demoCredentials}
        isPending={mutation.isPending}
        error={error}
        onSubmit={(input) =>
          mutation.mutate(input, {
            onSuccess: (nextSession) => {
              updateSession(nextSession);
              notifications.show({ message: 'Você entrou com sucesso.' });
            },
          })
        }
      />
    </AuthLayout>
  );
}

function DashboardRoute() {
  const { session, updateSession } = useOutletContext<SessionContext>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  return (
    <PrivateLayout
      onDashboard={() => navigate('/dashboard', { replace: true })}
      onLogout={() => {
        queryClient.clear();
        notifications.clean();
        updateSession(null);
      }}
    >
      <DashboardPage name={session.user.name} />
    </PrivateLayout>
  );
}

export const router = createBrowserRouter([
  {
    element: <SessionRoute />,
    errorElement: (
      <StatusPage
        title="Algo deu errado"
        message="Não foi possível carregar esta página."
        actionLabel="Voltar ao início"
        href="/"
      />
    ),
    children: [
      { index: true, element: <Navigate to="/login" replace /> },
      { path: '/login', element: <LoginRoute /> },
      { path: '/dashboard', element: <DashboardRoute /> },
      {
        path: '*',
        element: (
          <StatusPage
            title="Página não encontrada"
            message="Confira o endereço ou volte ao início."
            actionLabel="Voltar ao início"
            href="/"
          />
        ),
      },
    ],
  },
]);
