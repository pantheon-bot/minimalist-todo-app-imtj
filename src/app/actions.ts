'use server';

import db from '@/lib/db';
import { revalidatePath } from 'next/cache';

export interface Todo {
  id: number;
  title: string;
  completed: boolean;
  created_at: Date;
}

export async function getTodos(): Promise<Todo[]> {
  const rows = await db
    .selectFrom('todos')
    .selectAll()
    .orderBy('created_at', 'desc')
    .execute();

  return rows.map(row => ({
    id: row.id,
    title: row.title,
    completed: Boolean(row.completed),
    created_at: new Date(row.created_at),
  }));
}

export async function createTodo(title: string): Promise<void> {
  if (!title.trim()) {
    throw new Error('Todo title cannot be empty');
  }

  await db
    .insertInto('todos')
    .values({
      title: title.trim(),
      completed: 0,
    })
    .execute();

  revalidatePath('/');
}

export async function toggleTodo(id: number): Promise<void> {
  const todo = await db
    .selectFrom('todos')
    .select('completed')
    .where('id', '=', id)
    .executeTakeFirst();

  if (!todo) {
    throw new Error('Todo not found');
  }

  await db
    .updateTable('todos')
    .set({ completed: todo.completed ? 0 : 1 })
    .where('id', '=', id)
    .execute();

  revalidatePath('/');
}

export async function deleteTodo(id: number): Promise<void> {
  await db
    .deleteFrom('todos')
    .where('id', '=', id)
    .execute();

  revalidatePath('/');
}
