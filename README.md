This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Minimalist Todo App

A clean, distraction-free todo list application with persistent storage in TiDB Cloud Serverless.

### Features

- **Create todos**: Add new tasks with a simple text input
- **Toggle completion**: Mark tasks as complete/incomplete
- **Delete todos**: Remove tasks you no longer need
- **Persistent storage**: All todos are saved to TiDB Cloud and persist across sessions
- **Minimalist UI**: Clean design with minimal colors, generous whitespace, and keyboard-friendly interaction

### Usage

1. Type a task in the input field and press Enter (or click outside) to create a todo
2. Click the circle next to a todo to toggle its completion status
3. Hover over a todo and click the × button to delete it
4. The counter at the bottom shows how many tasks remain incomplete

## Getting Started

### Prerequisites

Before running the app, you need to set up your environment variables:

1. Create a `.env.local` file in the root directory
2. Add your TiDB Cloud connection string:
   ```bash
   DATABASE_URL=mysql://[user]:[password]@[host]/[database]
   ```
   Get this connection string from your TiDB Cloud dashboard.

### Database Setup

Run the database migrations to create the todos table:

```bash
npm run migrate
```

This will execute all SQL migration files in the `migrations/` directory and set up the required database schema.

### Development

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the todo app.

The page auto-updates as you edit the files. All changes are saved to the database automatically.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Database Configuration

This template uses TiDB Cloud Serverless with the following stack:
- **mysql2** - MySQL client for Node.js with connection pooling
- **Kysely** - Type-safe SQL query builder with full TypeScript support
- **MysqlDialect** - Kysely's MySQL dialect for query generation

The database connection requires TLS 1.2+ for secure communication with TiDB Cloud. See `src/lib/db/db.ts` for the connection configuration.

## Learn More

To learn more about this template, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [TiDB Cloud Starter Documents](https://docs.pingcap.com/tidbcloud/) - learn about TiDB Cloud.
  - [Vector search in TiDB](https://pingcap.github.io/ai/guides/vector-search/#__tabbed_1_2)
- [Kysely](https://kysely.dev/) - the type-safe SQL query builder for TypeScript
- [mysql2](https://github.com/sidorares/node-mysql2) - MySQL client for Node.js
- [shadcn/ui](https://ui.shadcn.com/) - a popular UI library for React.
