import type { Generated } from 'kysely';

export interface TodosTable {
  id: Generated<number>;
  title: string;
  completed: number; // BOOLEAN stored as TINYINT in MySQL
  created_at: Generated<Date>;
}

export interface DB {
  todos: TodosTable;
}