import Link from "next/link";
import { createCategory, deleteCategory, updateCategory } from "../../actions";
import db from "../../../../../lib/db";

export default async function ManageCategoriesPage() {
  const categories = db.prepare("SELECT id, name, slug FROM categories ORDER BY id DESC").all() as Array<{ id: number; name: string; slug: string }>;

  return (
    <div className="space-y-6 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-600">Manage Categories</p>
          <h1 className="text-2xl font-semibold">Categories</h1>
        </div>
        <Link href="/admin" className="text-sm font-semibold text-zinc-600 dark:text-zinc-300">← Back to dashboard</Link>
      </div>

      <form action={createCategory} className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-800/60">
        <div className="flex flex-col gap-3 md:flex-row">
          <input name="name" placeholder="Category name" className="w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-sm outline-none focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-900" required />
          <button className="rounded-full bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300">Add new category</button>
        </div>
      </form>

      <div className="space-y-3">
        {categories.map((category) => (
          <div key={category.id} className="rounded-2xl border border-zinc-200 p-4 dark:border-zinc-800">
            <form action={updateCategory} className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="flex-1">
                <input type="hidden" name="id" value={category.id} />
                <input defaultValue={category.name} name="name" className="w-full rounded-2xl border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-900" />
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">/{category.slug}</p>
              </div>
              <div className="flex gap-2">
                <button className="rounded-full border border-zinc-300 px-3 py-2 text-sm font-semibold text-zinc-700 dark:border-zinc-700 dark:text-zinc-300">Save</button>
                <button formAction={deleteCategory} className="rounded-full border border-red-300 px-3 py-2 text-sm font-semibold text-red-600 dark:border-red-800 dark:text-red-400">Delete</button>
              </div>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
