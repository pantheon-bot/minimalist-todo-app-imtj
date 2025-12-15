'use client';

import { useState, useTransition } from 'react';
import { createTodo, toggleTodo, deleteTodo, type Todo } from './actions';

interface TodoListProps {
  initialTodos: Todo[];
}

export function TodoList({ initialTodos }: TodoListProps) {
  const [todos, setTodos] = useState(initialTodos);
  const [title, setTitle] = useState('');
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setError(null);
    const newTitle = title;
    setTitle('');

    startTransition(async () => {
      try {
        await createTodo(newTitle);
        // Optimistically add to UI
        setTodos(prev => [{
          id: Date.now(), // temporary id
          title: newTitle,
          completed: false,
          created_at: new Date(),
        }, ...prev]);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to create todo');
        setTitle(newTitle);
      }
    });
  };

  const handleToggle = (id: number) => {
    startTransition(async () => {
      try {
        setTodos(prev => prev.map(todo =>
          todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
        await toggleTodo(id);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to update todo');
        // Revert on error
        setTodos(prev => prev.map(todo =>
          todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
      }
    });
  };

  const handleDelete = (id: number) => {
    startTransition(async () => {
      try {
        setTodos(prev => prev.filter(todo => todo.id !== id));
        await deleteTodo(id);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to delete todo');
      }
    });
  };

  return (
    <div className="w-full max-w-2xl">
      <h1 className="text-4xl font-light tracking-tight text-zinc-900 dark:text-zinc-50 mb-8">
        todos
      </h1>

      <form onSubmit={handleSubmit} className="mb-8">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to be done?"
          disabled={isPending}
          className="w-full px-4 py-3 text-base border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-zinc-400 dark:focus:ring-zinc-600 disabled:opacity-50"
          autoFocus
        />
      </form>

      {error && (
        <div className="mb-4 px-4 py-2 text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900 rounded-lg">
          {error}
        </div>
      )}

      {todos.length === 0 ? (
        <div className="py-16 text-center text-zinc-400 dark:text-zinc-600 text-sm">
          No todos yet. Add one above to get started.
        </div>
      ) : (
        <ul className="space-y-2">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="group flex items-center gap-3 px-4 py-3 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
            >
              <button
                type="button"
                onClick={() => handleToggle(todo.id)}
                disabled={isPending}
                className="flex-shrink-0 w-5 h-5 rounded-full border-2 border-zinc-300 dark:border-zinc-700 flex items-center justify-center hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors disabled:opacity-50"
                aria-label={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
              >
                {todo.completed && (
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-900 dark:bg-zinc-50" />
                )}
              </button>

              <span
                className={`flex-1 text-base ${
                  todo.completed
                    ? 'line-through text-zinc-400 dark:text-zinc-600'
                    : 'text-zinc-900 dark:text-zinc-50'
                }`}
              >
                {todo.title}
              </span>

              <button
                type="button"
                onClick={() => handleDelete(todo.id)}
                disabled={isPending}
                className="opacity-0 group-hover:opacity-100 text-zinc-400 hover:text-zinc-600 dark:text-zinc-600 dark:hover:text-zinc-400 transition-all disabled:opacity-50 text-sm"
                aria-label="Delete todo"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}

      {todos.length > 0 && (
        <div className="mt-6 text-center text-xs text-zinc-400 dark:text-zinc-600">
          {todos.filter(t => !t.completed).length} {todos.filter(t => !t.completed).length === 1 ? 'item' : 'items'} left
        </div>
      )}
    </div>
  );
}
