import { getTodos } from './actions';
import { TodoList } from './todo-list';

// Force dynamic rendering since we need database access
export const dynamic = 'force-dynamic';

export default async function Home() {
  const todos = await getTodos();

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-zinc-950 font-sans px-4 py-12">
      <TodoList initialTodos={todos} />
    </div>
  );
}
