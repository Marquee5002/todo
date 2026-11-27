import { useTodoStore } from '../../store/todoStore';
import { useAuth } from '../../context/AuthContext';
import type { FilterType } from '../../types/todo';
import clsx from 'clsx';

const filters: { label: string; value: FilterType }[] = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Completed', value: 'completed' },
];

export function TodoFilters() {
  const filter = useTodoStore((s) => s.filter);
  const setFilter = useTodoStore((s) => s.setFilter);
  const todos = useTodoStore((s) => s.todos);
  const clearCompleted = useTodoStore((s) => s.clearCompleted);
  const createBackup = useTodoStore((s) => s.createBackup);
  const { user } = useAuth();

  const activeCount = todos.filter((t) => !t.completed).length;
  const hasCompleted = todos.some((t) => t.completed);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-gray-200 dark:border-gray-800">
      <span className="text-sm text-gray-500">{activeCount} left</span>

      <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={clsx(
              'px-3 py-1.5 text-sm rounded-md transition font-medium',
              filter === f.value
                ? 'bg-white dark:bg-gray-700 shadow text-primary-600'
                : 'text-gray-500 hover:text-gray-700'
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => user && createBackup(user.uid)}
          className="text-sm text-primary-600 hover:underline"
        >
          Backup
        </button>
        <button
          onClick={() => user && clearCompleted(user.uid)}
          disabled={!hasCompleted}
          className={clsx('text-sm', hasCompleted ? 'text-gray-500 hover:text-red-500' : 'text-gray-300 cursor-not-allowed')}
        >
          Clear completed
        </button>
      </div>
    </div>
  );
}
