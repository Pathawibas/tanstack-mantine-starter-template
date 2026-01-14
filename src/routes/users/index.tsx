import { createFileRoute } from '@tanstack/react-router'
import { Badge, Container, Stack, Table, Title } from '@mantine/core'
import { useQuery } from '@tanstack/react-query'
import { getUsers } from '@/data/users'

export const Route = createFileRoute('/users/')({ component: Users })

function Users() {
  const { data: users, isLoading } = useQuery({
    queryKey: ['users'],
    queryFn: () => getUsers(),
  })

  return (
    <Container size="lg" py="xl">
      <Stack gap="lg">
        <Title order={1}>Users</Title>

        <Table striped highlightOnHover withTableBorder>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>ID</Table.Th>
              <Table.Th>Name</Table.Th>
              <Table.Th>Email</Table.Th>
              <Table.Th>Role</Table.Th>
              <Table.Th>Created At</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {users?.map((user) => (
              <Table.Tr key={user.id}>
                <Table.Td>{user.id}</Table.Td>
                <Table.Td>{user.name || '-'}</Table.Td>
                <Table.Td>{user.email}</Table.Td>
                <Table.Td>
                  <Badge color={user.role === 'ADMIN' ? 'red' : 'blue'}>
                    {user.role}
                  </Badge>
                </Table.Td>
                <Table.Td>
                  {new Date(user.createdAt).toLocaleDateString()}
                </Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>

        {users?.length === 0 && (
          <Title order={4} c="dimmed" ta="center">
            No users found
          </Title>
        )}
      </Stack>
    </Container>
  )
}
