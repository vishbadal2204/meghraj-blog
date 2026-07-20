"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import db from "../../../lib/db";
import { getSessionUser, hashPassword } from "../../../lib/auth";
import slugify from "slugify";

async function ensureAdmin() {
  const user = await getSessionUser();
  if (!user) {
    redirect("/admin/login");
  }
}

export async function createCategory(formData: FormData) {
  await ensureAdmin();

  const name = String(formData.get("name") || "").trim();
  const slug = slugify(name || "untitled", { lower: true, strict: true });

  if (!name) {
    return;
  }

  db.prepare("INSERT INTO categories (name, slug) VALUES (?, ?)").run(name, slug);
  revalidatePath("/admin");
  revalidatePath("/admin/manage/categories");
}

export async function updateCategory(formData: FormData) {
  await ensureAdmin();

  const id = Number(formData.get("id") || 0);
  const name = String(formData.get("name") || "").trim();
  if (!id || !name) {
    return;
  }

  const slug = slugify(name, { lower: true, strict: true });
  db.prepare("UPDATE categories SET name = ?, slug = ? WHERE id = ?").run(name, slug, id);
  revalidatePath("/admin");
  revalidatePath("/admin/manage/categories");
}

export async function deleteCategory(formData: FormData) {
  await ensureAdmin();
  const id = Number(formData.get("id") || 0);
  if (!id) {
    return;
  }

  db.prepare("DELETE FROM categories WHERE id = ?").run(id);
  revalidatePath("/admin");
  revalidatePath("/admin/manage/categories");
}

export async function createPost(formData: FormData) {
  await ensureAdmin();

  const title = String(formData.get("title") || "").trim();
  const excerpt = String(formData.get("excerpt") || "").trim();
  const content = String(formData.get("content") || "").trim();
  const status = String(formData.get("status") || "draft").trim();
  const categoryId = Number(formData.get("category_id") || 0);
  const slug = slugify(title || "untitled", { lower: true, strict: true });

  if (!title) {
    return;
  }

  db.prepare(
    `INSERT INTO posts (title, slug, excerpt, content, status, category_id, author_id) VALUES (?, ?, ?, ?, ?, ?, ?)`
  ).run(title, slug, excerpt, content, status, categoryId || null, 1);

  revalidatePath("/admin");
  revalidatePath("/admin/manage/posts");
}

export async function updatePost(formData: FormData) {
  await ensureAdmin();

  const id = Number(formData.get("id") || 0);
  const title = String(formData.get("title") || "").trim();
  const excerpt = String(formData.get("excerpt") || "").trim();
  const content = String(formData.get("content") || "").trim();
  const status = String(formData.get("status") || "draft").trim();
  const categoryId = Number(formData.get("category_id") || 0);
  const slug = slugify(title || "untitled", { lower: true, strict: true });

  if (!id || !title) {
    return;
  }

  db.prepare(
    `UPDATE posts SET title = ?, slug = ?, excerpt = ?, content = ?, status = ?, category_id = ? WHERE id = ?`
  ).run(title, slug, excerpt, content, status, categoryId || null, id);

  revalidatePath("/admin");
  revalidatePath("/admin/manage/posts");
}

export async function deletePost(formData: FormData) {
  await ensureAdmin();
  const id = Number(formData.get("id") || 0);
  if (!id) {
    return;
  }

  db.prepare("DELETE FROM posts WHERE id = ?").run(id);
  revalidatePath("/admin");
  revalidatePath("/admin/manage/posts");
}

export async function createTag(formData: FormData) {
  await ensureAdmin();

  const name = String(formData.get("name") || "").trim();
  const slug = slugify(name || "untitled", { lower: true, strict: true });

  if (!name) {
    return;
  }

  db.prepare("INSERT INTO tags (name, slug) VALUES (?, ?)").run(name, slug);
  revalidatePath("/admin");
  revalidatePath("/admin/manage/tags");
}

export async function updateTag(formData: FormData) {
  await ensureAdmin();

  const id = Number(formData.get("id") || 0);
  const name = String(formData.get("name") || "").trim();
  if (!id || !name) {
    return;
  }

  const slug = slugify(name, { lower: true, strict: true });
  db.prepare("UPDATE tags SET name = ?, slug = ? WHERE id = ?").run(name, slug, id);
  revalidatePath("/admin");
  revalidatePath("/admin/manage/tags");
}

export async function deleteTag(formData: FormData) {
  await ensureAdmin();
  const id = Number(formData.get("id") || 0);
  if (!id) {
    return;
  }

  db.prepare("DELETE FROM tags WHERE id = ?").run(id);
  revalidatePath("/admin");
  revalidatePath("/admin/manage/tags");
}

export async function createComment(formData: FormData) {
  await ensureAdmin();

  const postId = Number(formData.get("post_id") || 0);
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const comment = String(formData.get("comment") || "").trim();
  const status = String(formData.get("status") || "pending").trim();

  if (!postId || !name || !email || !comment) {
    return;
  }

  db.prepare("INSERT INTO comments (post_id, name, email, comment, status) VALUES (?, ?, ?, ?, ?)").run(postId, name, email, comment, status);
  revalidatePath("/admin");
  revalidatePath("/admin/manage/comments");
}

export async function updateComment(formData: FormData) {
  await ensureAdmin();

  const id = Number(formData.get("id") || 0);
  const postId = Number(formData.get("post_id") || 0);
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const comment = String(formData.get("comment") || "").trim();
  const status = String(formData.get("status") || "pending").trim();

  if (!id || !postId || !name || !email || !comment) {
    return;
  }

  db.prepare("UPDATE comments SET post_id = ?, name = ?, email = ?, comment = ?, status = ? WHERE id = ?").run(postId, name, email, comment, status, id);
  revalidatePath("/admin");
  revalidatePath("/admin/manage/comments");
}

export async function deleteComment(formData: FormData) {
  await ensureAdmin();
  const id = Number(formData.get("id") || 0);
  if (!id) {
    return;
  }

  db.prepare("DELETE FROM comments WHERE id = ?").run(id);
  revalidatePath("/admin");
  revalidatePath("/admin/manage/comments");
}

export async function createUser(formData: FormData) {
  await ensureAdmin();

  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "").trim();
  const role = String(formData.get("role") || "admin").trim();

  if (!name || !email || !password) {
    return;
  }

  const existing = db.prepare("SELECT id FROM users WHERE email = ?").get(email);
  if (existing) {
    return;
  }

  db.prepare("INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)").run(name, email, hashPassword(password), role);
  revalidatePath("/admin");
  revalidatePath("/admin/manage/users");
}

export async function updateUser(formData: FormData) {
  await ensureAdmin();

  const id = Number(formData.get("id") || 0);
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const role = String(formData.get("role") || "admin").trim();
  const password = String(formData.get("password") || "").trim();

  if (!id || !name || !email) {
    return;
  }

  if (password) {
    db.prepare("UPDATE users SET name = ?, email = ?, role = ?, password = ? WHERE id = ?").run(name, email, role, hashPassword(password), id);
  } else {
    db.prepare("UPDATE users SET name = ?, email = ?, role = ? WHERE id = ?").run(name, email, role, id);
  }

  revalidatePath("/admin");
  revalidatePath("/admin/manage/users");
}

export async function deleteUser(formData: FormData) {
  await ensureAdmin();
  const id = Number(formData.get("id") || 0);
  if (!id) {
    return;
  }

  db.prepare("DELETE FROM users WHERE id = ?").run(id);
  revalidatePath("/admin");
  revalidatePath("/admin/manage/users");
}
