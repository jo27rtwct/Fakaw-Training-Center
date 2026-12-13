# Fakaw Training Center

Site Astro 100 % gratuit (GitHub + Cloudflare Pages + Supabase).

## Lancer en local
```
npm install
npm run dev
```

## Ajouter une séance
Copie `src/content/seances/_modele.md` en `nom-de-la-seance.md` (sans le `_`), remplis-le, puis publie.

## Mettre en ligne
1. Crée un dépôt GitHub et envoie ce dossier dessus.
2. Cloudflare Pages > Create > Connect to Git > ce dépôt.
   Build command : `npm run build` — Output : `dist`.
3. Chaque modification poussée sur GitHub met le site à jour automatiquement.

## Recettes et planning (prochaine étape)
Créer un projet Supabase gratuit, exécuter `supabase/schema.sql`, puis copier l'URL et la clé « anon » dans un fichier `.env`.
