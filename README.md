# Site Sophrologue - Claire Cheriez

Ce projet est un site vitrine moderne pour un cabinet de sophrologie, incluant des fonctionnalités IA (Chatbot, Pensée du jour).

## Installation

1. Clonez ce dépôt.
2. Installez les dépendances :
   ```bash
   npm install
   ```

## Configuration de l'API (IA)

Ce site utilise Google Gemini pour le Chatbot et la génération de pensées positives.

1. Créez un fichier nommé `.env` à la racine du projet.
2. Ajoutez votre clé API Google Gemini dedans :
   ```
   API_KEY=votre_clé_google_ici_AIza...
   ```
3. Ne partagez jamais ce fichier `.env` sur GitHub.

## Lancer le projet

```bash
npm start
```

## Hébergement

Pour héberger ce site, il est recommandé d'utiliser **Vercel** ou **Netlify**.
Lors du déploiement, n'oubliez pas d'ajouter votre `API_KEY` dans les "Environment Variables" de votre hébergeur.
