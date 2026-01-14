# TanStack Mantine Starter Template

This is a full-stack starter template built with TanStack Start, Mantine, Prisma, and React Query. It provides a solid foundation for building modern, type-safe web applications.

## Features

- **Framework**: [TanStack Start](https://tanstack.com/start) (powered by Vite)
- **UI**: [Mantine](https://mantine.dev/) component library
- **Routing**: [TanStack Router](https://tanstack.com/router) with file-based routing
- **Data Fetching**: [TanStack Query (React Query)](https://tanstack.com/query) for client-side and server-side data management
- **ORM**: [Prisma](https://www.prisma.io/) for type-safe database access
- **Database**: PostgreSQL
- **Styling**: Tailwind CSS (via `postcss-preset-mantine`)
- **Linting & Formatting**: ESLint and Prettier

## Getting Started

### Prerequisites

- Node.js (v22 or higher)
- pnpm
- A running PostgreSQL database instance

### 1. Installation

Clone the repository and install the dependencies:

```bash
pnpm install
```

### 2. Environment Setup

Create a `.env` file in the root of the project by copying the example file:

```bash
cp .env.example .env
```

Update the `DATABASE_URL` in your new `.env` file with your PostgreSQL connection string.

Example:
`DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public"`

### 3. Database Migration

Apply the database schema and run any pending migrations:

```bash
pnpm prisma migrate dev
```

This will also generate the Prisma Client based on your `prisma/schema.prisma` file.

### 4. Run the Development Server

Start the development server:

```bash
pnpm dev
```

The application will be available at `http://localhost:3000`.

## Available Scripts

- `pnpm dev`: Starts the development server.
- `pnpm build`: Builds the application for production.
- `pnpm preview`: Previews the production build locally.
- `pnpm test`: Runs tests with Vitest.
- `pnpm lint`: Lints the codebase with ESLint.
- `pnpm format`: Formats the code with Prettier.
- `pnpm check`: Runs both formatting and linting with auto-fixing.

## Project Structure

- `prisma/`: Contains your database schema, migrations, and seed scripts.
- `src/routes/`: File-based routing managed by TanStack Router.
- `src/data/`: Server functions for data fetching and mutations.
- `src/providers/`: React context providers (e.g., `QueryProvider`).
- `src/components/`: Shared React components.
- `src/lib/`: Utility functions and libraries (e.g., `db.ts` for Prisma Client).

## Learn More

- [TanStack Documentation](https://tanstack.com)
- [Mantine Documentation](https://mantine.dev/getting-started/)
- [Prisma Documentation](https://www.prisma.io/docs)
