export interface Todo {
  id: string;
  user_id: string;
  text: string;
  completed: boolean;
  created_at: string;
  updated_at: string;
  due_date?: string | null;
  priority?: 'low' | 'medium' | 'high';
  is_deleted?: boolean;
}

export type FilterType = 'all' | 'active' | 'completed';

export interface TodoBackup {
  id: string;
  user_id: string;
  todos: Todo[];
  created_at: string;
  note?: string;
}
