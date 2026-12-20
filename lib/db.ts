import { Pool } from "pg";

const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 1 });

export type Bar = { label: string; width: number; value: string; highlighted: boolean };

export type Project = {
  slug: string;
  kind: "perso" | "ecole";
  title: string;
  description: string;
  repo_url: string | null;
  demo_url: string | null;
  screenshot: string | null;
  screenshot_alt: string | null;
  stack: string[];
  result: { value: number; unit: string; label: string; note: string | null; bars: Bar[] } | null;
};

export type Experience = { id: number; period: string; title: string; place: string; description: string | null };
export type SkillGroup = { name: string; items: string };

export async function getProjects() {
  const { rows } = await pool.query<Project>(`
    SELECT p.slug, p.kind, p.title, p.description, p.repo_url, p.demo_url, p.screenshot, p.screenshot_alt,
      (SELECT coalesce(array_agg(t.name ORDER BY pt.position), '{}')
         FROM project_technologies pt JOIN technologies t ON t.id = pt.technology_id
        WHERE pt.project_id = p.id) AS stack,
      (SELECT json_build_object(
          'value', r.value, 'unit', r.unit, 'label', r.label, 'note', r.note,
          'bars', (SELECT coalesce(json_agg(json_build_object(
                     'label', b.label, 'width', b.width, 'value', b.value, 'highlighted', b.highlighted)
                   ORDER BY b.position), '[]')
                     FROM result_bars b WHERE b.project_id = r.project_id))
         FROM project_results r WHERE r.project_id = p.id) AS result
    FROM projects p
    ORDER BY p.kind DESC, p.position
  `);
  return {
    personal: rows.filter((p) => p.kind === "perso"),
    school: rows.filter((p) => p.kind === "ecole"),
  };
}

export async function getBanner() {
  const { rows } = await pool.query<{ name: string }>(
    "SELECT name FROM technologies WHERE banner_position IS NOT NULL ORDER BY banner_position",
  );
  return rows.map((r) => r.name);
}

export async function getExperiences() {
  const { rows } = await pool.query<Experience>(`
    SELECT id, title, place, description,
      CASE WHEN end_year IS NULL THEN start_year::text ELSE start_year || ' – ' || end_year END AS period
    FROM experiences
    ORDER BY coalesce(end_year, start_year) DESC, start_year DESC
  `);
  return rows;
}

export async function getSkills() {
  const { rows } = await pool.query<SkillGroup>("SELECT name, items FROM skill_groups ORDER BY position");
  return rows;
}
