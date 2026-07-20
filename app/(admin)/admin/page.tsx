import Link from "next/link";
import { redirect } from "next/navigation";
import { getSessionUser } from "../../../lib/auth";
import db from "../../../lib/db";

export default async function AdminPage() {
  const user = await getSessionUser();

  if (!user) {
    redirect("/admin/login");
  }

  const postsCount = db.prepare("SELECT COUNT(*) as count FROM posts").get() as { count: number };
  const categoriesCount = db.prepare("SELECT COUNT(*) as count FROM categories").get() as { count: number };
  const tagsCount = db.prepare("SELECT COUNT(*) as count FROM tags").get() as { count: number };
  const commentsCount = db.prepare("SELECT COUNT(*) as count FROM comments").get() as { count: number };
  const usersCount = db.prepare("SELECT COUNT(*) as count FROM users").get() as { count: number };

  const recentPosts = db.prepare("SELECT id, title, status FROM posts ORDER BY id DESC LIMIT 4").all() as Array<{ id: number; title: string; status: string }>;

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-600">Backend Dashboard</p>
            <h1 className="text-3xl font-semibold tracking-tight">Welcome back, {user.name}.</h1>
            <p className="max-w-2xl text-zinc-600 dark:text-zinc-400">
              Select a management section from the menu to create and review posts, categories, tags, comments, and users.
            </p>
          </div>
          <Link href="/" className="rounded-full bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300">
            View Site
          </Link>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {[
          { label: "Posts", count: postsCount.count, href: "/admin/manage/posts" },
          { label: "Categories", count: categoriesCount.count, href: "/admin/manage/categories" },
          { label: "Tags", count: tagsCount.count, href: "/admin/manage/tags" },
          { label: "Comments", count: commentsCount.count, href: "/admin/manage/comments" },
          { label: "Users", count: usersCount.count, href: "/admin/manage/users" },
        ].map((item) => (
          <Link key={item.label} href={item.href} className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">{item.label}</p>
            <p className="mt-2 text-3xl font-semibold">{item.count}</p>
          </Link>
        ))}
      </div>

      <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Recent posts</h2>
          <Link href="/admin/manage/posts" className="text-sm font-semibold text-amber-600">Manage posts</Link>
        </div>
        <div className="space-y-3">
          {recentPosts.map((post) => (
            <div key={post.id} className="flex items-center justify-between rounded-2xl border border-zinc-200 px-4 py-3 dark:border-zinc-800">
              <p className="font-medium">{post.title}</p>
              <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">{post.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
