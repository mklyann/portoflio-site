# Portfolio

Mon site personnel, en ligne sur https://yannmoukoulou.com. On y trouve mes projets, mon parcours, mes compétences et mes coordonnées. Je cherche une alternance pour l'année 2027-2028.

Au-delà de son contenu, ce repo me sert à montrer deux choses : concevoir une base de données relationnelle et mettre en place une chaîne d'intégration et de déploiement continus.

## Base de données relationnelle

Le contenu du site n'est pas écrit dans le code. Les projets, le parcours et les compétences sont stockés dans PostgreSQL (hébergé chez Neon), et Next.js lit la base au moment du build pour générer une page statique. Les visiteurs ne déclenchent donc aucune requête et la base n'est jamais exposée.

Le schéma (`sql/schema.sql`) compte huit tables :

| Table | Rôle | Relation |
| --- | --- | --- |
| `projects` | produit, projets personnels, exercices et projets d'école | |
| `technologies` | chaque technologie, une seule fois | |
| `project_technologies` | technologies utilisées par chaque projet | plusieurs-à-plusieurs entre `projects` et `technologies` |
| `project_steps` | étapes affichées à côté d'une application | un-à-plusieurs avec `projects` |
| `project_results` | chiffre principal d'un projet de data science | un-à-un avec `projects` |
| `result_bars` | barres de comparaison des modèles | un-à-plusieurs avec `project_results` |
| `experiences` | parcours scolaire et stages | |
| `skill_groups` | compétences par domaine | |

Les règles sont portées par la base elle-même : clés étrangères avec `ON DELETE CASCADE`, contraintes `UNIQUE` sur les noms et les ordres d'affichage, `CHECK` sur le type de projet, sur la largeur des barres (entre 0 et 100) et sur la cohérence des années.

Les requêtes sont dans `lib/db.ts`. Elles utilisent des jointures, des sous-requêtes corrélées, `array_agg` pour récupérer les technologies d'un projet dans l'ordre, et `json_agg` pour reconstruire un résultat et ses barres en une seule requête. La période affichée dans le parcours (« 2023 – 2025 ») est calculée en SQL.

Le schéma et les données (`sql/seed.sql`) sont versionnés avec le code. Le script `scripts/db-setup.mjs` les applique dans une transaction : si une instruction échoue, tout est annulé.

## Intégration et déploiement continus

La branche `main` est protégée : on ne peut pas y pousser directement, et une pull request ne peut être fusionnée que si la vérification automatique est passée. C'est GitHub Actions qui déploie le site, pas une personne.

À chaque pull request, le workflow `CI` (`.github/workflows/ci.yml`) démarre une base PostgreSQL de test dans un conteneur, crée les tables, insère les données et compile le site. Une erreur SQL, une erreur TypeScript ou une page qui ne se génère pas fait échouer le contrôle `build` et bloque la fusion.

Quand une pull request est fusionnée dans `main`, le workflow `Deploy` (`.github/workflows/deploy.yml`) met à jour la base de production, compile le site avec la CLI Vercel et le déploie en production. Si une étape échoue, le site en ligne reste sur la version précédente.

Les déploiements automatiques de Vercel sont désactivés dans `vercel.json`, pour que seul ce workflow puisse mettre le site en ligne. L'adresse de la base et le token Vercel sont stockés dans les secrets GitHub et n'apparaissent jamais dans le code.

## Technologies

Next.js, React, TypeScript, PostgreSQL, GitHub Actions, Vercel.

## Structure

```
app/                     la page et la mise en forme
components/              les animations et le bouton pour copier l'adresse mail
lib/db.ts                les requêtes SQL
sql/                     le schéma et les données
scripts/db-setup.mjs     crée les tables et insère les données
public/                  photo et CV
.github/workflows/       intégration et déploiement continus
```
