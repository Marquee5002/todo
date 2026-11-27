import { create } from 'zustand';
import { supabase } from '../lib/supabase';
import type { Todo, FilterType } from '../types/todo';
import { toast } from 'sonner';
import { v4 as uuidv4 } from 'uuid';

interface TodoState {
  todos: Todo[];
  filter: FilterType;
  loading: boolean;
  syncing: boolean;
  setFilter: (filter: FilterType) => void;
  fetchTodos: (userId: string) => Promise<void>;
  addTodo: (text: string, userId: string) => Promise<void>;
  toggleTodo: (id: string) => Promise<void>;
  deleteTodo: (id: string) => Promise<void>;
  editTodo: (id: string, text: string) => Promise<void>;
  clearCompleted: (userId: string) => Promise<void>;
  createBackup: (userId: string, note?: string) => Promise<void>;
}

export const useTodoStore = create<TodoState>((set, get) => ({
  todos: [],
  filter: 'all',
  loading: false,
  syncing: false,

  setFilter: (filter) => set({ filter }),

  fetchTodos: async (userId: string) => {
    set({ loading: true });
    try {
      const { data, error } = await supabase
        .from('todos')
        .select('*')
        .eq('user_id', userId)
        .eq('is_deleted', false)
        .order('created_at', { ascending: false });

      if (error) throw error;
      set({ todos: (data as Todo[]) || [] });
    } catch (error: any) {
      toast.error('Failed to load todos');
      console.error(error);
    } finally {
      set({ loading: false });
    }
  },

  addTodo: async (text: string, userId: string) => {
    const newTodo: Todo = {
      id: uuidv4(),
      user_id: userId,
      text: text.trim(),
      completed: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      is_deleted: false,
    };

    set((state) => ({ todos: [newTodo, ...state.todos] }));

    try {
      const { error } = await supabase.from('todos').insert(newTodo);
      if (error) throw error;
    } catch (error: any) {
      set((state) => ({ todos: state.todos.filter((t) => t.id !== newTodo.id) }));
      toast.error('Failed to add todo');
    }
  },

  toggleTodo: async (id: string) => {
    const todo = get().todos.find((t) => t.id === id);
    if (!todo) return;

    const updated = { ...todo, completed: !todo.completed, updated_at: new Date().toISOString() };
    set((state) => ({
      todos: state.todos.map((t) => (t.id === id ? updated : t)),
    }));

    try {
      const { error } = await supabase
        .from('todos')
        .update({ completed: updated.completed, updated_at: updated.updated_at })
        .eq('id', id);
      if (error) throw error;
    } catch {
      set((state) => ({
        todos: state.todos.map((t) => (t.id === id ? todo : t)),
      }));
      toast.error('Failed to update todo');
    }
  },

  deleteTodo: async (id: string) => {
    const previous = get().todos;
    set((state) => ({ todos: state.todos.filter((t) => t.id !== id) }));

    try {
      const { error } = await supabase
        .from('todos')
        .update({ is_deleted: true, updated_at: new Date().toISOString() })
        .eq('id', id);
      if (error) throw error;
    } catch {
      set({ todos: previous });
      toast.error('Failed to delete todo');
    }
  },

  editTodo: async (id: string, text: string) => {
    const todo = get().todos.find((t) => t.id === id);
    if (!todo) return;

    const updated = { ...todo, text: text.trim(), updated_at: new Date().toISOString() };
    set((state) => ({
      todos: state.todos.map((t) => (t.id === id ? updated : t)),
    }));

    try {
      const { error } = await supabase
        .from('todos')
        .update({ text: updated.text, updated_at: updated.updated_at })
        .eq('id', id);
      if (error) throw error;
    } catch {
      set((state) => ({
        todos: state.todos.map((t) => (t.id === id ? todo : t)),
      }));
      toast.error('Failed to edit todo');
    }
  },

  clearCompleted: async (userId: string) => {
    const previous = get().todos;
    set((state) => ({ todos: state.todos.filter((t) => !t.completed) }));

    try {
      const { error } = await supabase
        .from('todos')
        .update({ is_deleted: true, updated_at: new Date().toISOString() })
        .eq('user_id', userId)
        .eq('completed', true);
      if (error) throw error;
    } catch {
      set({ todos: previous });
      toast.error('Failed to clear completed');
    }
  },

  createBackup: async (userId: string, note?: string) => {
    set({ syncing: true });
    try {
      const { error } = await supabase.from('backups').insert({
        user_id: userId,
        todos: get().todos,
        note: note || `Backup ${new Date().toLocaleString()}`,
      });
      if (error) throw error;
      toast.success('Backup created successfully');
    } catch {
      toast.error('Failed to create backup');
    } finally {
      set({ syncing: false });
    }
  },
}));
