# CarteLab — prototype indépendant

Maquette Next.js responsive avec galerie de cartes fictives, pages de détail, demande de démonstration, suivi du statut et administration (approbation/refus).

**Ce projet n'est pas le site officiel de Nickel et n'est pas affilié à Nickel.** Il ne collecte que le pseudonyme fictif du visiteur et le modèle de carte choisi. Ne jamais y demander ni enregistrer d'identifiants bancaires, mots de passe, codes SMS, numéros de carte ou données financières.

## Pages
- `/` accueil ; `/cartes` galerie ; `/cartes/classic` fiche de modèle ; `/demonstration` formulaire fictif ; `/statut/[id]` suivi ; `/admin/connexion` et `/admin` administration.

## Configuration Supabase
1. Crée un projet sur https://supabase.com.
2. Dans SQL Editor, exécute `supabase-schema.sql`.
3. Dans Project Settings > API, récupère l'URL et la clé `service_role` (garde-la secrète).
4. Copie `.env.example` en `.env.local`, puis renseigne les quatre variables.
5. Mets un mot de passe admin long et un secret aléatoire d'au moins 32 caractères (`openssl rand -hex 32`).

## Lancer localement
```bash
npm install
npm run dev
```
Ouvre http://localhost:3000.

## Déployer sur Vercel
1. Envoie le contenu de ce dossier à la racine du dépôt GitHub.
2. Sur Vercel : Root Directory `./`, preset Next.js.
3. Dans Settings > Environment Variables, ajoute `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`.
4. Redéploie.

La clé `service_role` ne doit jamais être préfixée par `NEXT_PUBLIC_` ni être publiée sur GitHub. Pour une mise en production publique, ajouter une limitation de débit et une politique de conservation/suppression des demandes.
