import db from "../db";
import type { Category } from "../types";

export const categoriesRepository = {
  create(category: Category) {
    const stmt = db.prepare(
      "INSERT INTO categories (name, slug, description) VALUES (?, ?, ?)"
    );
    const result = stmt.run(category.name, category.slug, category.description || null);
    return result.lastInsertRowid;
  },

  getById(id: number) {
    const stmt = db.prepare("SELECT * FROM categories WHERE id = ?");
    return stmt.get(id) as Category | undefined;
  },

  getBySlug(slug: string) {
    const stmt = db.prepare("SELECT * FROM categories WHERE slug = ?");
    return stmt.get(slug) as Category | undefined;
  },

  getAll() {
    const stmt = db.prepare("SELECT * FROM categories ORDER BY name");
    return stmt.all() as Category[];
  },

  update(id: number, updates: Partial<Category>) {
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
    if (updates.description !== undefined) {
      fields.push("description = ?");
      values.push(updates.description);
    }

    if (fields.length === 0) return false;

    values.push(id);
    const stmt = db.prepare(`UPDATE categories SET ${fields.join(", ")} WHERE id = ?`);
    const result = stmt.run(...values);
    return result.changes > 0;
  },

  delete(id: number) {
    const stmt = db.prepare("DELETE FROM categories WHERE id = ?");
    const result = stmt.run(id);
    return result.changes > 0;
  },
};
