import { type ReactNode, useRef } from 'react';
import { IconLayoutDashboard, IconLogout } from '@tabler/icons-react';
import { AppShell, Burger, Button, Group, NavLink, Text } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';

interface PrivateLayoutProps {
  children: ReactNode;
  onDashboard: () => void;
  onLogout: () => void;
}

export function PrivateLayout({ children, onDashboard, onLogout }: PrivateLayoutProps) {
  const [opened, { toggle, close }] = useDisclosure();
  const menuButton = useRef<HTMLButtonElement>(null);
  const main = useRef<HTMLElement>(null);

  return (
    <AppShell
      header={{ height: 64 }}
      navbar={{ width: 232, breakpoint: 'sm', collapsed: { mobile: !opened } }}
      padding={{ base: 'md', sm: 'xl' }}
      onKeyDown={(event) => {
        if (opened && event.key === 'Escape') {
          close();
          menuButton.current?.focus();
        }
      }}
    >
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between" wrap="nowrap">
          <Group gap="sm" wrap="nowrap">
            <Burger
              ref={menuButton}
              opened={opened}
              onClick={toggle}
              hiddenFrom="sm"
              size="sm"
              aria-label={opened ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={opened}
              aria-controls="private-navigation"
            />
            <Text fw={600}>Área privada</Text>
          </Group>
          <Button
            variant="default"
            leftSection={<IconLogout size={16} aria-hidden="true" />}
            onClick={onLogout}
          >
            Sair
          </Button>
        </Group>
      </AppShell.Header>
      <AppShell.Navbar
        id="private-navigation"
        aria-label="Navegação principal"
        p="sm"
        visibleFrom={opened ? undefined : 'sm'}
      >
        <NavLink
          component="button"
          type="button"
          active
          aria-current="page"
          label="Painel"
          leftSection={<IconLayoutDashboard size={18} aria-hidden="true" />}
          onClick={() => {
            close();
            onDashboard();
            main.current?.focus();
          }}
        />
      </AppShell.Navbar>
      <AppShell.Main ref={main} tabIndex={-1} bg="var(--mantine-color-default-hover)">
        {children}
      </AppShell.Main>
    </AppShell>
  );
}
