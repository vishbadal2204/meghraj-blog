import db from "../db";
import type { Comment } from "../types";

export const commentsRepository = {
  create(comment: Comment) {
    const stmt = db.prepare(
      "INSERT INTO comments (post_id, name, email, comment, status) VALUES (?, ?, ?, ?, ?)"
    );
    const result = stmt.run(
      comment.post_id,
      comment.name,
      comment.email,
      comment.comment,
      comment.status || "pending"
    );
    return result.lastInsertRowid;
  },

  getById(id: number) {
    const stmt = db.prepare("SELECT * FROM comments WHERE id = ?");
    return stmt.get(id) as Comment | undefined;
  },

  getByPostId(postId: number) {
    const stmt = db.prepare("SELECT * FROM comments WHERE post_id = ? ORDER BY created_at DESC");
    return stmt.all(postId) as Comment[];
  },

  getByPostIdAndStatus(postId: number, status: string) {
    const stmt = db.prepare(
      "SELECT * FROM comments WHERE post_id = ? AND status = ? ORDER BY created_at DESC"
    );
    return stmt.all(postId, status) as Comment[];
  },

  getAll() {
    const stmt = db.prepare("SELECT * FROM comments ORDER BY created_at DESC");
    return stmt.all() as Comment[];
  },

  getByStatus(status: string) {
    const stmt = db.prepare("SELECT * FROM comments WHERE status = ? ORDER BY created_at DESC");
    return stmt.all(status) as Comment[];
  },

  update(id: number, updates: Partial<Comment>) {
    const fields = [];
    const values = [];

    if (updates.name !== undefined) {
      fields.push("name = ?");
      values.push(updates.name);
    }
    if (updates.email !== undefined) {
      fields.push("email = ?");
      values.push(updates.email);
    }
    if (updates.comment !== undefined) {
      fields.push("comment = ?");
      values.push(updates.comment);
    }
    if (updates.status !== undefined) {
      fields.push("status = ?");
      values.push(updates.status);
    }

    if (fields.length === 0) return false;

    values.push(id);
    const stmt = db.prepare(`UPDATE comments SET ${fields.join(", ")} WHERE id = ?`);
    const result = stmt.run(...values);
    return result.changes > 0;
  },

  delete(id: number) {
    const stmt = db.prepare("DELETE FROM comments WHERE id = ?");
    const result = stmt.run(id);
    return result.changes > 0;
  },

  deleteByPostId(postId: number) {
    const stmt = db.prepare("DELETE FROM comments WHERE post_id = ?");
    const result = stmt.run(postId);
    return result.changes > 0;
  },
};
