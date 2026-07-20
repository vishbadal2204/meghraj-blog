import Link from "next/link";
import { createPost, deletePost, updatePost } from "../../actions";
import db from "../../../../../lib/db";

export default async function ManagePostsPage() {
  const posts = db.prepare("SELECT id, title, slug, status, excerpt, content, category_id FROM posts ORDER BY id DESC").all() as Array<{ id: number; title: string; slug: string; status: string; excerpt: string; content: string; category_id: number | null }>;
  const categories = db.prepare("SELECT id, name FROM categories ORDER BY id DESC").all() as Array<{ id: number; name: string }>;

  return (
    <div className="space-y-6 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-600">Manage Posts</p>
          <h1 className="text-2xl font-semibold">Posts</h1>
        </div>
        <Link href="/admin" className="text-sm font-semibold text-zinc-600 dark:text-zinc-300">← Back to dashboard</Link>
      </div>

      <form action={createPost} className="space-y-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-800/60">
        <input name="title" placeholder="Post title" className="w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-sm outline-none focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-900" required />
        <textarea name="excerpt" placeholder="Short excerpt" className="min-h-24 w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-sm outline-none focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-900" />
        <textarea name="content" placeholder="Write your content" className="min-h-32 w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-sm outline-none focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-900" />
        <select name="status" className="w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-sm outline-none focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-900">
          <option value="draft">Draft</option>
          <option value="published">Published</option>
          <option value="archived">Archived</option>
        </select>
        <select name="category_id" className="w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-sm outline-none focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-900">
          <option value="0">Select category</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>{category.name}</option>
          ))}
        </select>
        <button className="rounded-full bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300">Add new post</button>
      </form>

      <div className="space-y-3">
        {posts.map((post) => (
          <div key={post.id} className="rounded-2xl border border-zinc-200 p-4 dark:border-zinc-800">
            <form action={updatePost} className="space-y-3">
              <input type="hidden" name="id" value={post.id} />
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div className="flex-1 space-y-2">
                  <input defaultValue={post.title} name="title" className="w-full rounded-2xl border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-900" />
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">/{post.slug}</p>
                </div>
                <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">{post.status}</span>
              </div>
              <textarea defaultValue={post.excerpt} name="excerpt" className="min-h-20 w-full rounded-2xl border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-900" />
              <textarea defaultValue={post.content} name="content" className="min-h-28 w-full rounded-2xl border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-900" />
              <div className="flex flex-col gap-3 md:flex-row">
                <select name="status" defaultValue={post.status} className="w-full rounded-2xl border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-900">
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="archived">Archived</option>
                </select>
                <select name="category_id" defaultValue={post.category_id ?? 0} className="w-full rounded-2xl border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-900">
                  <option value="0">Select category</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>{category.name}</option>
                  ))}
                </select>
              </div>
              <div className="flex gap-2">
                <button className="rounded-full border border-zinc-300 px-3 py-2 text-sm font-semibold text-zinc-700 dark:border-zinc-700 dark:text-zinc-300">Save</button>
                <button formAction={deletePost} className="rounded-full border border-red-300 px-3 py-2 text-sm font-semibold text-red-600 dark:border-red-800 dark:text-red-400">Delete</button>
              </div>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
