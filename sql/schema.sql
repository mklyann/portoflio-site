DROP TABLE IF EXISTS project_steps, result_bars, project_results, project_technologies, projects, technologies, experiences, skill_groups CASCADE;

CREATE TABLE technologies (
  id serial PRIMARY KEY,
  name text NOT NULL UNIQUE
);

CREATE TABLE projects (
  id serial PRIMARY KEY,
  slug text NOT NULL UNIQUE,
  kind text NOT NULL CHECK (kind IN ('produit', 'perso', 'exercice', 'ecole')),
  position int NOT NULL,
  title text NOT NULL,
  description text NOT NULL,
  repo_url text,
  demo_url text,
  UNIQUE (kind, position)
);

CREATE TABLE project_technologies (
  project_id int NOT NULL REFERENCES projects ON DELETE CASCADE,
  technology_id int NOT NULL REFERENCES technologies,
  position int NOT NULL,
  PRIMARY KEY (project_id, technology_id),
  UNIQUE (project_id, position)
);

CREATE TABLE project_steps (
  project_id int NOT NULL REFERENCES projects ON DELETE CASCADE,
  position int NOT NULL,
  label text NOT NULL,
  detail text NOT NULL,
  PRIMARY KEY (project_id, position)
);

CREATE TABLE project_results (
  project_id int PRIMARY KEY REFERENCES projects ON DELETE CASCADE,
  value int NOT NULL,
  unit text NOT NULL,
  label text NOT NULL,
  note text,
  featured boolean NOT NULL DEFAULT false
);

CREATE TABLE result_bars (
  id serial PRIMARY KEY,
  project_id int NOT NULL REFERENCES project_results ON DELETE CASCADE,
  position int NOT NULL,
  label text NOT NULL,
  width int NOT NULL CHECK (width BETWEEN 0 AND 100),
  value text NOT NULL,
  highlighted boolean NOT NULL DEFAULT false,
  UNIQUE (project_id, position)
);

CREATE TABLE experiences (
  id serial PRIMARY KEY,
  start_year int NOT NULL,
  end_year int CHECK (end_year >= start_year),
  title text NOT NULL,
  place text NOT NULL,
  description text
);

CREATE TABLE skill_groups (
  id serial PRIMARY KEY,
  position int NOT NULL UNIQUE,
  name text NOT NULL,
  items text NOT NULL
);
