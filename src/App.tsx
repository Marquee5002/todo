import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LoginPage } from './components/auth/LoginPage';
import { TodoInput } from './components/todo/TodoInput';
import { TodoList } from './components/todo/TodoList';
import { TodoFilters } from './components/todo/TodoFilters';
import { useTodoStore } from './store/todoStore';
import { useEffect, useState } from 'react';
import { Moon, Sun, LogOut } from 'lucide-react';
import { Toaster } from 'sonner';

function ProtectedApp() {
  const { user, logout } = useAuth();
  const fetchTodos = useTodoStore((s) => s.fetchTodos);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark' ||
      (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  useEffect(() => {
    if (user) fetchTodos(user.uid);
  }, [user, fetchTodos]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Todos</h1>
            <p className="text-sm text-gray-500 mt-1">
              Signed in as {user.displayName || user.email}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              onClick={logout}
              className="p-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 hover:text-red-500"
              title="Logout"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>

        <div className="bg-white/50 dark:bg-gray-900/50 backdrop-blur rounded-2xl border border-gray-200 dark:border-gray-800 shadow-xl p-6 space-y-6">
          <TodoInput />
          <TodoList />
          <TodoFilters />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster position="top-center" richColors />
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<ProtectedApp />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
