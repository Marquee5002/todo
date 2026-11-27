import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

export function LoginPage() {
  const { user, loading, signInWithGoogle, signInWithFacebook, signInWithMicrosoft, signInWithX } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) navigate('/');
  }, [user, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-primary-50 to-blue-100 dark:from-gray-950 dark:to-gray-900">
      <div className="max-w-md w-full bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-8 space-y-6 border border-gray-200 dark:border-gray-800">
        <div className="text-center">
          <h1 className="text-3xl font-bold">Todo App Pro</h1>
          <p className="text-gray-500 mt-2">Sign in to sync your todos across devices</p>
        </div>

        <div className="space-y-3">
          <button
            onClick={signInWithGoogle}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl hover:bg-gray-50 transition font-medium"
          >
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-5 h-5" />
            Continue with Google
          </button>

          <button
            onClick={signInWithMicrosoft}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-[#2F2F2F] text-white rounded-xl hover:bg-[#1f1f1f] transition font-medium"
          >
            Continue with Microsoft
          </button>

          <button
            onClick={signInWithFacebook}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-[#1877F2] text-white rounded-xl hover:bg-[#166fe5] transition font-medium"
          >
            Continue with Facebook
          </button>

          <button
            onClick={signInWithX}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-black text-white rounded-xl hover:bg-gray-900 transition font-medium"
          >
            𝕏 Continue with X
          </button>
        </div>

        <p className="text-xs text-center text-gray-400">
          By continuing you agree to our Terms of Service
        </p>
      </div>
    </div>
  );
}
