import db from "../db";
import type { Tag } from "../types";

export const tagsRepository = {
  create(tag: Tag) {
    const stmt = db.prepare("INSERT INTO tags (name, slug) VALUES (?, ?)");
    const result = stmt.run(tag.name, tag.slug);
    return result.lastInsertRowid;
  },

  getById(id: number) {
    const stmt = db.prepare("SELECT * FROM tags WHERE id = ?");
    return stmt.get(id) as Tag | undefined;
  },

  getBySlug(slug: string) {
    const stmt = db.prepare("SELECT * FROM tags WHERE slug = ?");
    return stmt.get(slug) as Tag | undefined;
  },

  getAll() {
    const stmt = db.prepare("SELECT * FROM tags ORDER BY name");
    return stmt.all() as Tag[];
  },

  update(id: number, updates: Partial<Tag>) {
    const fields = [];
    const values = [];

    if (updates.name !== undefined) {
      fields.push("name = ?");
      values.push(updates.name);
    }
    if (updates.slug !== undefined) {
      fields.push("slug = ?");
      values.push(updates.slug);
    }

    if (fields.length === 0) return false;

    values.push(id);
    const stmt = db.prepare(`UPDATE tags SET ${fields.join(", ")} WHERE id = ?`);
    const result = stmt.run(...values);
    return result.changes > 0;
  },

  delete(id: number) {
    const stmt = db.prepare("DELETE FROM tags WHERE id = ?");
    const result = stmt.run(id);
    return result.changes > 0;
  },
};
