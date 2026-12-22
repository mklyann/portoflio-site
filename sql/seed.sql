INSERT INTO technologies (name) VALUES
  ('Python'), ('JavaScript'), ('TypeScript'), ('React'), ('Node.js'), ('Java'), ('PHP'), ('C/C++'),
  ('SQL'), ('pandas'), ('scikit-learn'), ('Linux'), ('Bash'), ('Windows Server'), ('Cisco'),
  ('AWS'), ('Git'), ('Vite'), ('Vitest'), ('statsmodels'), ('Matplotlib'), ('VPN'), ('API Claude'), ('Supabase');

INSERT INTO projects (slug, kind, position, title, description, repo_url, demo_url) VALUES
  ('money-controller', 'perso', 1, 'Money controller : analyser et prévoir ses dépenses',
   'Près de quatre ans de relevés bancaires nettoyés (doublons, catégories écrites de 34 façons différentes, catégories manquantes retrouvées à partir du libellé), analysés par catégorie et par saison, puis 11 méthodes de prévision comparées, de la moyenne sur 12 mois jusqu''à Holt-Winters et SARIMA.',
   'https://github.com/mklyann/Money-controller', NULL),
  ('relance-devis', 'perso', 2, 'Echo Devis',
   'Un service en ligne pour les artisans qui envoient des devis puis oublient de relancer. Il repère les devis restés sans réponse et envoie une série de relances par e-mail, jamais plus d''une par jour pour un même client, avec un texte rédigé par Claude. Un tableau de bord suit les réponses et les signatures. J''ai tout construit seul : l''interface en React, la base Supabase où chaque entreprise ne voit que ses devis, l''envoi quotidien planifié sur Vercel et la rédaction par l''API Claude.',
   'https://github.com/mklyann/relance-devis', 'https://relance-devis-inky.vercel.app'),
  ('suivi-candidatures', 'perso', 3, 'Suivi des candidatures',
   'Une application pour suivre mes candidatures d''alternance, de stage ou d''emploi : une fiche par candidature, un tableau de bord (taux de réponse, délai moyen, entretiens à venir), une vue par étapes en glisser-déposer et des relances par mail après 10 jours sans réponse.',
   'https://github.com/mklyann/suivi-candidatures', 'https://suivi-candidatures-ivory.vercel.app'),
  ('house-price-prediction', 'exercice', 1, 'Prédire le prix des logements en Californie',
   'À partir des 20 640 quartiers du recensement californien, j''ai prédit le prix médian des logements. Exploration, variables ajoutées (pièces par ménage, distance aux grandes villes), puis six modèles comparés en validation croisée, de la régression linéaire au gradient boosting optimisé.',
   'https://github.com/mklyann/HousePricePrediction', NULL),
  ('titanic', 'exercice', 2, 'Titanic : prédire la survie des passagers',
   'À partir des données des 891 passagers du Titanic, j''ai construit un modèle qui prédit qui a survécu. Exploration des données, 20 variables préparées (titre extrait du nom, taille de la famille, pont de la cabine), puis six modèles comparés en validation croisée et optimisés avec GridSearch.',
   'https://github.com/mklyann/Titanic-SurvivalData', NULL),
  ('reseau-social', 'ecole', 1, 'Réseau social étudiant',
   'Réseau interne pour étudiants et enseignants, avec profils, publications et messagerie.', NULL, NULL),
  ('site-annonces', 'ecole', 2, 'Site d''annonces',
   'Publication et consultation d''annonces en ligne.', NULL, NULL),
  ('windows-server', 'ecole', 3, 'Infrastructure Windows Server',
   'Services réseau, intégration de postes clients et VPN pour l''accès à distance, en environnement virtualisé.', NULL, NULL),
  ('serveur-linux', 'ecole', 4, 'Serveur Linux',
   'Gestion des utilisateurs, services réseau, sécurisation et automatisation des tâches d''administration.', NULL, NULL);

INSERT INTO project_technologies (project_id, technology_id, position)
SELECT p.id, t.id, s.position
FROM (VALUES
  ('suivi-candidatures', 'React', 1), ('suivi-candidatures', 'TypeScript', 2), ('suivi-candidatures', 'Vite', 3), ('suivi-candidatures', 'Vitest', 4),
  ('relance-devis', 'React', 1), ('relance-devis', 'TypeScript', 2), ('relance-devis', 'Supabase', 3), ('relance-devis', 'API Claude', 4),
  ('money-controller', 'Python', 1), ('money-controller', 'pandas', 2), ('money-controller', 'scikit-learn', 3), ('money-controller', 'statsmodels', 4),
  ('house-price-prediction', 'Python', 1), ('house-price-prediction', 'pandas', 2), ('house-price-prediction', 'scikit-learn', 3), ('house-price-prediction', 'Matplotlib', 4),
  ('titanic', 'Python', 1), ('titanic', 'pandas', 2), ('titanic', 'scikit-learn', 3),
  ('reseau-social', 'PHP', 1), ('reseau-social', 'JavaScript', 2), ('reseau-social', 'SQL', 3),
  ('site-annonces', 'PHP', 1), ('site-annonces', 'JavaScript', 2), ('site-annonces', 'SQL', 3),
  ('windows-server', 'Windows Server', 1), ('windows-server', 'VPN', 2),
  ('serveur-linux', 'Linux', 1), ('serveur-linux', 'Bash', 2)
) AS s (slug, tech, position)
JOIN projects p ON p.slug = s.slug
JOIN technologies t ON t.name = s.tech;

INSERT INTO project_steps (project_id, position, label, detail)
SELECT p.id, s.position, s.label, s.detail
FROM (VALUES
  ('relance-devis', 1, 'Jour 0', 'Le devis part chez le client'),
  ('relance-devis', 2, 'Jour 1', 'Première relance'),
  ('relance-devis', 3, 'Jour 3', 'Deuxième relance'),
  ('relance-devis', 4, 'Jour 7', 'Dernière relance'),
  ('relance-devis', 5, 'Jour 14', 'Classement proposé sans suite'),
  ('suivi-candidatures', 1, 'À envoyer', 'Candidature préparée'),
  ('suivi-candidatures', 2, 'Envoyée', 'Date d''envoi enregistrée'),
  ('suivi-candidatures', 3, '10 jours', 'Relance proposée par mail sans réponse'),
  ('suivi-candidatures', 4, 'Entretien', 'Ajouté aux entretiens à venir'),
  ('suivi-candidatures', 5, 'Offre ou refus', 'Compté dans le taux de réponse')
) AS s (slug, position, label, detail)
JOIN projects p ON p.slug = s.slug;

INSERT INTO project_results (project_id, value, unit, label, note, featured)
SELECT p.id, r.value, r.unit, r.label, r.note, r.featured
FROM (VALUES
  ('money-controller', 132, '€', 'd''erreur moyenne par mois avec le modèle retenu, en validation glissante sur 12 mois', NULL, false),
  ('house-price-prediction', 86, '%', 'de la variance des prix expliquée sur le jeu de test (R² = 0,857)', 'Erreur moyenne (RMSE) en validation croisée', true),
  ('titanic', 84, '%', 'de bonnes prédictions sur le jeu de test', NULL, false)
) AS r (slug, value, unit, label, note, featured)
JOIN projects p ON p.slug = r.slug;

INSERT INTO result_bars (project_id, position, label, width, value, highlighted)
SELECT p.id, b.position, b.label, b.width, b.value, b.highlighted
FROM (VALUES
  ('money-controller', 1, 'Moyenne 12 mois', 51, '132 €', true),
  ('money-controller', 2, 'Ridge', 79, '206 €', false),
  ('money-controller', 3, 'SARIMA', 97, '251 €', false),
  ('money-controller', 4, 'Holt-Winters', 98, '254 €', false),
  ('house-price-prediction', 1, 'Baseline', 100, '116 k$', false),
  ('house-price-prediction', 2, 'Régression linéaire', 58, '67 k$', false),
  ('house-price-prediction', 3, 'Random Forest', 42, '48 k$', false),
  ('house-price-prediction', 4, 'Gradient boosting', 39, '45 k$', true),
  ('titanic', 1, 'Prédiction naïve', 62, '62 %', false),
  ('titanic', 2, 'Régression logistique', 84, '84 %', true)
) AS b (slug, position, label, width, value, highlighted)
JOIN projects p ON p.slug = b.slug;

INSERT INTO experiences (start_year, end_year, title, place, description) VALUES
  (2026, 2027, 'ECE Paris', 'Paris', 'Dernière année du Bachelor Data et IA, diplôme prévu en 2027.'),
  (2025, 2026, 'SUPINFO', 'Paris', 'Bachelor informatique : algorithmique, réseaux (CCNA), C++, Linux (LPIC-1), React, statistiques, théorie des graphes.'),
  (2024, 2025, 'Étudiant ambassadeur', 'ESIEA', 'Salons, journées portes ouvertes, accompagnement des futurs étudiants.'),
  (2023, 2025, 'ESIEA', 'Ivry-sur-Seine', 'Développement web (PHP, JavaScript), cloud (AWS), Java.'),
  (2023, NULL, 'Stage', 'Banque des États de l''Afrique Centrale, Congo', 'Support utilisateurs et maintenance du parc informatique avec l''équipe IT.'),
  (2022, 2023, 'ESPRIT', 'Tunis', 'Développement web en Python et PHP, administration de serveurs Linux et Windows.'),
  (2021, NULL, 'Prépas Internationales', 'Yaoundé', NULL),
  (2019, NULL, 'Stage', 'INNOVATECH, Yaoundé', 'Système de smart parking et véhicule piloté par Arduino.');

INSERT INTO skill_groups (position, name, items) VALUES
  (1, 'Langages', 'Python, JavaScript, TypeScript, Java, PHP, C/C++, SQL'),
  (2, 'Web', 'React, Node.js, HTML, CSS'),
  (3, 'Data', 'pandas, scikit-learn, Jupyter, MySQL, Neo4j'),
  (4, 'Systèmes et réseaux', 'Linux, Bash, Windows Server, Cisco (CCNA), AWS'),
  (5, 'Outils', 'Git, GitHub, VS Code'),
  (6, 'Langues', 'Français (natif), anglais (intermédiaire)');
