import db from "../db";
import type { PostTag } from "../types";

export const postTagsRepository = {
  create(postTag: PostTag) {
    const stmt = db.prepare(
      "INSERT INTO post_tags (post_id, tag_id) VALUES (?, ?)"
    );
    const result = stmt.run(postTag.post_id, postTag.tag_id);
    return result.changes > 0;
  },

  getTagsByPostId(postId: number) {
    const stmt = db.prepare(
      "SELECT t.* FROM tags t INNER JOIN post_tags pt ON t.id = pt.tag_id WHERE pt.post_id = ?"
    );
    return stmt.all(postId) as any[];
  },

  getPostsByTagId(tagId: number) {
    const stmt = db.prepare(
      "SELECT p.* FROM posts p INNER JOIN post_tags pt ON p.id = pt.post_id WHERE pt.tag_id = ? ORDER BY p.created_at DESC"
    );
    return stmt.all(tagId) as any[];
  },

  delete(postId: number, tagId: number) {
    const stmt = db.prepare(
      "DELETE FROM post_tags WHERE post_id = ? AND tag_id = ?"
    );
    const result = stmt.run(postId, tagId);
    return result.changes > 0;
  },

  deleteByPostId(postId: number) {
    const stmt = db.prepare("DELETE FROM post_tags WHERE post_id = ?");
    const result = stmt.run(postId);
    return result.changes > 0;
  },

  deleteByTagId(tagId: number) {
    const stmt = db.prepare("DELETE FROM post_tags WHERE tag_id = ?");
    const result = stmt.run(tagId);
    return result.changes > 0;
  },
};
