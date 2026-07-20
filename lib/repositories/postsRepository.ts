import db from "../db";
import type { Post } from "../types";

export const postsRepository = {
  create(post: Post) {
    const stmt = db.prepare(
      "INSERT INTO posts (title, slug, excerpt, content, featured_image, status, category_id, author_id, published_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
    );
    const result = stmt.run(
      post.title,
      post.slug,
      post.excerpt || null,
      post.content || null,
      post.featured_image || null,
      post.status || "draft",
      post.category_id || null,
      post.author_id,
      post.published_at || null
    );
    return result.lastInsertRowid;
  },

  getById(id: number) {
    const stmt = db.prepare("SELECT * FROM posts WHERE id = ?");
    return stmt.get(id) as Post | undefined;
  },

  getBySlug(slug: string) {
    const stmt = db.prepare("SELECT * FROM posts WHERE slug = ?");
    return stmt.get(slug) as Post | undefined;
  },

  getAll() {
    const stmt = db.prepare("SELECT * FROM posts ORDER BY created_at DESC");
    return stmt.all() as Post[];
  },

  getByStatus(status: string) {
    const stmt = db.prepare("SELECT * FROM posts WHERE status = ? ORDER BY created_at DESC");
    return stmt.all(status) as Post[];
  },

  getByCategory(categoryId: number) {
    const stmt = db.prepare("SELECT * FROM posts WHERE category_id = ? ORDER BY created_at DESC");
    return stmt.all(categoryId) as Post[];
  },

  getByAuthor(authorId: number) {
    const stmt = db.prepare("SELECT * FROM posts WHERE author_id = ? ORDER BY created_at DESC");
    return stmt.all(authorId) as Post[];
  },

  update(id: number, updates: Partial<Post>) {
    const fields = [];
    const values = [];

    if (updates.title !== undefined) {
      fields.push("title = ?");
      values.push(updates.title);
    }
    if (updates.slug !== undefined) {
      fields.push("slug = ?");
      values.push(updates.slug);
    }
    if (updates.excerpt !== undefined) {
      fields.push("excerpt = ?");
      values.push(updates.excerpt);
    }
    if (updates.content !== undefined) {
      fields.push("content = ?");
      values.push(updates.content);
    }
    if (updates.featured_image !== undefined) {
      fields.push("featured_image = ?");
      values.push(updates.featured_image);
    }
    if (updates.status !== undefined) {
      fields.push("status = ?");
      values.push(updates.status);
    }
    if (updates.category_id !== undefined) {
      fields.push("category_id = ?");
      values.push(updates.category_id);
    }
    if (updates.published_at !== undefined) {
      fields.push("published_at = ?");
      values.push(updates.published_at);
    }

    fields.push("updated_at = CURRENT_TIMESTAMP");

    if (fields.length === 1) return false; // Only updated_at, no real changes

    values.push(id);
    const stmt = db.prepare(`UPDATE posts SET ${fields.join(", ")} WHERE id = ?`);
    const result = stmt.run(...values);
    return result.changes > 0;
  },

  delete(id: number) {
    const stmt = db.prepare("DELETE FROM posts WHERE id = ?");
    const result = stmt.run(id);
    return result.changes > 0;
  },
};
