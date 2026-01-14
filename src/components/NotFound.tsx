import { Button, Container, Stack, Text, Title } from '@mantine/core'

export function NotFound() {
  return (
    <Container size="sm" py="xl">
      <Stack gap="md" align="center">
        <Title order={1}>404 - Page Not Found</Title>
        <Text c="dimmed">The page you're looking for doesn't exist.</Text>
        <Button component="a" href="/" variant="filled">
          Go Home
        </Button>
      </Stack>
    </Container>
  )
}
