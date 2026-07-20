import Link from "next/link";
import { createComment, deleteComment, updateComment } from "../../actions";
import db from "../../../../../lib/db";

export default async function ManageCommentsPage() {
  const comments = db.prepare("SELECT id, post_id, name, email, comment, status FROM comments ORDER BY id DESC").all() as Array<{ id: number; post_id: number; name: string; email: string; comment: string; status: string }>;
  const posts = db.prepare("SELECT id, title FROM posts ORDER BY id DESC").all() as Array<{ id: number; title: string }>;

  return (
    <div className="space-y-6 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-600">Manage Comments</p>
          <h1 className="text-2xl font-semibold">Comments</h1>
        </div>
        <Link href="/admin" className="text-sm font-semibold text-zinc-600 dark:text-zinc-300">← Back to dashboard</Link>
      </div>

      <form action={createComment} className="space-y-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-800/60">
        <select name="post_id" className="w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-sm outline-none focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-900">
          <option value="0">Select post</option>
          {posts.map((post) => (
            <option key={post.id} value={post.id}>{post.title}</option>
          ))}
        </select>
        <input name="name" placeholder="Your name" className="w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-sm outline-none focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-900" required />
        <input name="email" placeholder="Email" className="w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-sm outline-none focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-900" required />
        <textarea name="comment" placeholder="Comment" className="min-h-24 w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-sm outline-none focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-900" required />
        <select name="status" className="w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-sm outline-none focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-900">
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="spam">Spam</option>
        </select>
        <button className="rounded-full bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300">Add new comment</button>
      </form>

      <div className="space-y-3">
        {comments.map((comment) => (
          <div key={comment.id} className="rounded-2xl border border-zinc-200 p-4 dark:border-zinc-800">
            <form action={updateComment} className="space-y-3">
              <input type="hidden" name="id" value={comment.id} />
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div className="flex-1">
                  <p className="font-medium">{comment.name}</p>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">{comment.email}</p>
                </div>
                <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">{comment.status}</span>
              </div>
              <select name="post_id" defaultValue={comment.post_id} className="w-full rounded-2xl border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-900">
                {posts.map((post) => (
                  <option key={post.id} value={post.id}>{post.title}</option>
                ))}
              </select>
              <input defaultValue={comment.name} name="name" className="w-full rounded-2xl border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-900" />
              <input defaultValue={comment.email} name="email" className="w-full rounded-2xl border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-900" />
              <textarea defaultValue={comment.comment} name="comment" className="min-h-24 w-full rounded-2xl border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-900" />
              <select name="status" defaultValue={comment.status} className="w-full rounded-2xl border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-900">
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="spam">Spam</option>
              </select>
              <div className="flex gap-2">
                <button className="rounded-full border border-zinc-300 px-3 py-2 text-sm font-semibold text-zinc-700 dark:border-zinc-700 dark:text-zinc-300">Save</button>
                <button formAction={deleteComment} className="rounded-full border border-red-300 px-3 py-2 text-sm font-semibold text-red-600 dark:border-red-800 dark:text-red-400">Delete</button>
              </div>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
