import { Paper, Stack, Text, Title } from '@mantine/core';

export function DashboardPage({ name }: { name: string }) {
  return (
    <Stack gap="lg">
      <Title order={1}>Painel</Title>
      <Paper withBorder p={{ base: 'lg', sm: 'xl' }} maw={640}>
        <Stack gap="xs">
          <Title order={2} size="h3">
            Boas-vindas, {name}!
          </Title>
          <Text>Você entrou na área privada do protótipo.</Text>
        </Stack>
      </Paper>
    </Stack>
  );
}
