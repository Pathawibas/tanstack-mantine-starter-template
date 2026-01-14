import { Link, createFileRoute } from '@tanstack/react-router'
import { Button, Card, Container, Stack, Title } from '@mantine/core'

export const Route = createFileRoute('/')({ component: Index })

function Index() {
  return (
    <Container size="md" py="xl">
      <Stack gap="lg">
        <Title order={1}>Welcome to TanStack Start</Title>

        <Card shadow="sm" padding="lg" radius="md" withBorder>
          <Stack gap="md">
            <Title order={3}>Features</Title>
            <Link to="/customers">
              <Button variant="filled" fullWidth>
                Get Started
              </Button>
            </Link>
          </Stack>
        </Card>
      </Stack>
    </Container>
  )
}
