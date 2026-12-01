import type { D1Database } from "@cloudflare/workers-types";
import type { Language } from "../i18n/translations";

export type DynamicSkill = { id: number; name: string; category: string; sort_order: number };
export type DynamicJourney = {
  id: number;
  period: string;
  title: string;
  organization: string;
  description: string;
};
export type DynamicProject = {
  id: number;
  slug: string;
  title: string;
  description: string;
  tech_stack: string[];
  live_url: string | null;
  repo_url: string | null;
  is_featured: boolean;
  images: Array<{ r2_key: string; alt_text: string; is_primary: boolean }>;
};

export type PortfolioData = {
  settings: Record<string, string>;
  skills: DynamicSkill[];
  journeys: DynamicJourney[];
  projects: DynamicProject[];
};

export async function getPortfolioData(
  db: D1Database | undefined,
  lang: Language,
): Promise<PortfolioData | null> {
  if (!db) return null;

  try {
    const [settingsRes, skillsRes, journeysRes, projectsRes, imagesRes] = await Promise.all([
      db.prepare("SELECT key, value_id, value_en FROM site_settings").all(),
      db.prepare("SELECT id, name, category, sort_order FROM skills ORDER BY sort_order ASC, id ASC").all(),
      db.prepare("SELECT id, period, title_id, title_en, organization, description_id, description_en FROM journeys ORDER BY sort_order ASC, id ASC").all(),
      db.prepare("SELECT id, slug, title, description_id, description_en, tech_stack, live_url, repo_url, is_featured FROM projects ORDER BY is_featured DESC, sort_order ASC, id ASC").all(),
      db.prepare("SELECT project_id, r2_key, alt_text, is_primary FROM project_images ORDER BY sort_order ASC, id ASC").all(),
    ]);

    const settings: Record<string, string> = {};
    for (const row of settingsRes.results) {
      settings[String(row.key)] = String(lang === "en" ? row.value_en : row.value_id);
    }

    const imagesByProject = new Map<number, DynamicProject["images"]>();
    for (const img of imagesRes.results) {
      const pid = Number(img.project_id);
      if (!imagesByProject.has(pid)) imagesByProject.set(pid, []);
      imagesByProject.get(pid)!.push({
        r2_key: String(img.r2_key),
        alt_text: String(img.alt_text ?? ""),
        is_primary: Boolean(img.is_primary),
      });
    }

    return {
      settings,
      skills: skillsRes.results.map((s: Record<string, unknown>) => ({
        id: Number(s.id),
        name: String(s.name),
        category: String(s.category),
        sort_order: Number(s.sort_order),
      })),
      journeys: journeysRes.results.map((j: Record<string, unknown>) => ({
        id: Number(j.id),
        period: String(j.period),
        title: String(lang === "en" ? j.title_en : j.title_id),
        organization: String(j.organization),
        description: String(lang === "en" ? j.description_en : j.description_id),
      })),
      projects: projectsRes.results.map((p: Record<string, unknown>) => ({
        id: Number(p.id),
        slug: String(p.slug),
        title: String(p.title),
        description: String(lang === "en" ? p.description_en : p.description_id),
        tech_stack: JSON.parse(String(p.tech_stack || "[]")),
        live_url: p.live_url ? String(p.live_url) : null,
        repo_url: p.repo_url ? String(p.repo_url) : null,
        is_featured: Boolean(p.is_featured),
        images: imagesByProject.get(Number(p.id)) ?? [],
      })),
    };
  } catch {
    return null;
  }
}
