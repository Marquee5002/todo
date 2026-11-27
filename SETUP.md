# Todo App Pro – Guide de configuration (Firebase + Supabase)

Ce guide t’explique **exactement** comment obtenir les vraies clés et les placer dans le fichier `.env`.

---

## 1. Préparation du projet local

```bash
# 1. Décompresser le zip
unzip todo-app-full.zip
cd todo-app-full

# 2. Copier le fichier d’exemple
cp .env.example .env

# 3. Installer les dépendances
npm install
```

Tu vas maintenant remplir le fichier `.env` avec de vraies valeurs.

---

## 2. Configurer Firebase (Authentification sociale)

### Étape 2.1 – Créer le projet Firebase

1. Va sur [https://console.firebase.google.com/](https://console.firebase.google.com/)
2. Clique sur **Add project** (ou Créer un projet)
3. Donne un nom (ex: `todo-app-pro`)
4. Désactive Google Analytics si tu veux (optionnel)
5. Clique sur **Create project**

### Étape 2.2 – Ajouter une application Web

1. Dans le projet, clique sur l’icône **Web** (`</>`)
2. Donne un surnom à l’app (ex: `Todo Web`)
3. Coche **Firebase Hosting** si tu veux (optionnel)
4. Clique sur **Register app**
5. **Copie l’objet `firebaseConfig`** qui s’affiche. Tu auras quelque chose comme :

```js
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "todo-app-pro-xxxxx.firebaseapp.com",
  projectId: "todo-app-pro-xxxxx",
  storageBucket: "todo-app-pro-xxxxx.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef..."
};
```

### Étape 2.3 – Remplir le fichier `.env`

Ouvre le fichier `.env` et remplace les valeurs :

```env
VITE_FIREBASE_API_KEY=AIzaSy...                    # ← apiKey
VITE_FIREBASE_AUTH_DOMAIN=todo-app-pro-xxxxx.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=todo-app-pro-xxxxx
VITE_FIREBASE_STORAGE_BUCKET=todo-app-pro-xxxxx.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abcdef...
```

### Étape 2.4 – Activer les fournisseurs de connexion

1. Dans Firebase Console → **Build** → **Authentication**
2. Clique sur **Get started**
3. Onglet **Sign-in method**
4. Active les fournisseurs suivants un par un :

| Fournisseur     | Action à faire |
|-----------------|----------------|
| **Google**      | Active → choisis un email de support → Save |
| **Facebook**    | Tu auras besoin d’un App ID + App Secret depuis [developers.facebook.com](https://developers.facebook.com/) |
| **Microsoft**   | Tu auras besoin d’enregistrer une app sur [portal.azure.com](https://portal.azure.com/) |
| **Twitter** (X) | Tu auras besoin d’une app sur [developer.x.com](https://developer.x.com/) |

> **Conseil pour commencer rapidement** : active d’abord **uniquement Google**. Les autres peuvent être ajoutés plus tard.

---

## 3. Configurer Supabase (Base de données + Sync)

### Étape 3.1 – Créer le projet Supabase

1. Va sur [https://supabase.com/](https://supabase.com/) et connecte-toi
2. Clique sur **New Project**
3. Choisis une organisation, donne un nom, un mot de passe de base de données fort, et une région proche (ex: Frankfurt ou London)
4. Clique sur **Create new project** et attends 1-2 minutes

### Étape 3.2 – Récupérer les clés API

1. Dans le projet Supabase → **Project Settings** (icône engrenage en bas à gauche)
2. Clique sur **API**
3. Tu verras :
   - **Project URL** → c’est `VITE_SUPABASE_URL`
   - **anon public** key → c’est `VITE_SUPABASE_ANON_KEY`

### Étape 3.3 – Remplir le fichier `.env`

```env
VITE_SUPABASE_URL=https://abcdefghijk.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Étape 3.4 – Créer les tables

1. Dans Supabase → **SQL Editor** → **New query**
2. Colle et exécute le script suivant :

```sql
-- Table des todos
create table public.todos (
  id uuid primary key default gen_random_uuid(),
  user_id text not null,
  text text not null,
  completed boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  due_date timestamptz,
  priority text check (priority in ('low', 'medium', 'high')),
  is_deleted boolean default false
);

-- Table des backups
create table public.backups (
  id uuid primary key default gen_random_uuid(),
  user_id text not null,
  todos jsonb not null,
  created_at timestamptz default now(),
  note text
);

-- Index
create index todos_user_id_idx on public.todos(user_id);
create index todos_user_id_not_deleted_idx on public.todos(user_id) where is_deleted = false;
create index backups_user_id_idx on public.backups(user_id);

-- Désactiver RLS pour les tests (important car on utilise Firebase Auth, pas Supabase Auth)
alter table public.todos disable row level security;
alter table public.backups disable row level security;
```

> **Note importante** : On désactive RLS car l’authentification est gérée par Firebase (pas par Supabase Auth). En production, tu devras mettre en place une vérification plus robuste (Edge Function ou JWT Firebase).

---

## 4. Lancer l’application

```bash
npm run dev
```

Ouvre l’URL affichée (généralement http://localhost:5173)

---

## 5. Résumé – Fichiers à modifier

| Fichier              | Action |
|----------------------|--------|
| `.env.example`       | Ne pas toucher (modèle) |
| `.env`               | **Copier depuis .env.example puis remplir avec tes vraies clés** |
| Rien d’autre         | Le code lit automatiquement les variables `VITE_...` |

---

## 6. Checklist rapide

- [ ] Projet Firebase créé
- [ ] Application Web ajoutée dans Firebase
- [ ] Valeurs Firebase copiées dans `.env`
- [ ] Au moins Google Auth activé
- [ ] Projet Supabase créé
- [ ] URL + anon key Supabase copiés dans `.env`
- [ ] Tables `todos` et `backups` créées (SQL exécuté)
- [ ] RLS désactivé sur les deux tables
- [ ] `npm install` + `npm run dev` fonctionne

---

