# Todo App Pro

Application Todo complète avec :

- **Authentification sociale** (Google, Facebook, Microsoft, X) via Firebase
- **Synchronisation cloud** via Supabase
- **Backups** manuels
- **PWA** (installable)
- Dark mode
- Optimistic updates + soft delete

## Démarrage rapide

1. Lis attentivement le fichier **SETUP.md** (très important)
2. Copie le fichier d’environnement :
   ```bash
   cp .env.example .env
   ```
3. Remplis le fichier `.env` avec tes vraies clés Firebase + Supabase
4. Installe et lance :
   ```bash
   npm install
   npm run dev
   ```

## Structure du projet

```
src/
├── components/
│   ├── auth/          → LoginPage
│   └── todo/          → TodoInput, TodoItem, TodoList, TodoFilters
├── context/           → AuthContext (Firebase)
├── lib/               → firebase.ts + supabase.ts
├── store/             → todoStore (Zustand + Supabase)
├── types/             → Types TypeScript
├── App.tsx
└── main.tsx
```

## Technologies

- React 19 + TypeScript + Vite
- Tailwind CSS
- Zustand
- Firebase Auth
- Supabase
- vite-plugin-pwa
- Lucide React + Sonner

## Prochaines améliorations possibles

- Realtime subscriptions Supabase
- Due dates + priorités dans l’UI
- Drag & drop
- Meilleure gestion RLS avec Firebase JWT
