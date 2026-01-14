import { Button, Container, Stack, Text, Title } from '@mantine/core'
import type { ErrorComponentProps } from '@tanstack/react-router'

export function DefaultCatchBoundary({ error }: ErrorComponentProps) {
  return (
    <Container size="sm" py="xl">
      <Stack gap="md" align="center">
        <Title order={1}>Oops! Something went wrong</Title>
        <Text c="dimmed">{error.message}</Text>
        <Button
          component="a"
          href="/"
          variant="filled"
          onClick={() => window.location.reload()}
        >
          Reload Page
        </Button>
      </Stack>
    </Container>
  )
}
