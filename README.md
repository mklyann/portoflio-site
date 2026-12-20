# Portfolio

Mon site personnel : mes projets, mon parcours, mes compétences et mes coordonnées. Je cherche une alternance pour l'année 2027-2028.

Le site est en ligne ici : https://yannmoukoulou.com

## Contenu

- Les projets que j'ai menés seul, avec un lien vers le code de chacun et une démo en ligne pour le suivi des candidatures.
- Mes projets d'école.
- Mon parcours, de mes stages à SUPINFO.
- Mes compétences, et un lien pour me contacter ou télécharger mon CV.

## Technologies

Next.js et TypeScript pour le site, PostgreSQL pour le contenu, GitHub Actions pour les vérifications et le déploiement sur Vercel.

## Base de données

Les projets, le parcours et les compétences sont stockés dans PostgreSQL. Next.js lit la base au moment du build et génère une page statique.

Le schéma est dans `sql/schema.sql` : un projet a plusieurs technologies (table de liaison `project_technologies`), et un projet de data science a un résultat principal et ses barres de comparaison (`project_results`, `result_bars`). Les données sont dans `sql/seed.sql`.

## Structure

```
app/                     la page et la mise en forme
components/              les animations et le bouton pour copier l'adresse mail
lib/db.ts                les requêtes SQL
sql/                     le schéma et les données
scripts/db-setup.mjs     crée les tables et insère les données
public/                  photo, CV et captures des projets
.github/workflows/       intégration et déploiement continus
```

## Intégration et déploiement continus

Personne ne pousse directement sur `main` : chaque modification passe par une pull request.

- Sur chaque pull request, le workflow `CI` lance un PostgreSQL de test, crée les tables, insère les données et vérifie que le site compile. La pull request ne peut être fusionnée que si ce contrôle passe.
- Après la fusion dans `main`, le workflow `Deploy` met à jour la base de production puis déploie le site sur Vercel. Les déploiements automatiques de Vercel sont coupés, c'est GitHub Actions qui déploie.
