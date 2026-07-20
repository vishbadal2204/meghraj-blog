import Link from "next/link";
import { createUser, deleteUser, updateUser } from "../../actions";
import db from "../../../../../lib/db";

export default async function ManageUsersPage() {
  const users = db.prepare("SELECT id, name, email, role FROM users ORDER BY id DESC").all() as Array<{ id: number; name: string; email: string; role: string }>;

  return (
    <div className="space-y-6 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-600">Manage Users</p>
          <h1 className="text-2xl font-semibold">Users</h1>
        </div>
        <Link href="/admin" className="text-sm font-semibold text-zinc-600 dark:text-zinc-300">← Back to dashboard</Link>
      </div>

      <form action={createUser} className="space-y-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-800/60">
        <input name="name" placeholder="Full name" className="w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-sm outline-none focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-900" required />
        <input name="email" placeholder="Email" className="w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-sm outline-none focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-900" required />
        <input name="password" type="password" placeholder="Password" className="w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-sm outline-none focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-900" required />
        <select name="role" className="w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-sm outline-none focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-900">
          <option value="admin">Admin</option>
          <option value="editor">Editor</option>
        </select>
        <button className="rounded-full bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300">Add new user</button>
      </form>

      <div className="space-y-3">
        {users.map((user) => (
          <div key={user.id} className="rounded-2xl border border-zinc-200 p-4 dark:border-zinc-800">
            <form action={updateUser} className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <input type="hidden" name="id" value={user.id} />
              <div className="flex-1">
                <input defaultValue={user.name} name="name" className="w-full rounded-2xl border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-900" />
                <input defaultValue={user.email} name="email" className="mt-2 w-full rounded-2xl border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-900" />
              </div>
              <div className="flex flex-col gap-2 md:w-44">
                <select name="role" defaultValue={user.role} className="w-full rounded-2xl border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-900">
                  <option value="admin">Admin</option>
                  <option value="editor">Editor</option>
                </select>
                <input name="password" type="password" placeholder="New password" className="w-full rounded-2xl border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-900" />
                <div className="flex gap-2">
                  <button className="rounded-full border border-zinc-300 px-3 py-2 text-sm font-semibold text-zinc-700 dark:border-zinc-700 dark:text-zinc-300">Save</button>
                  <button formAction={deleteUser} className="rounded-full border border-red-300 px-3 py-2 text-sm font-semibold text-red-600 dark:border-red-800 dark:text-red-400">Delete</button>
                </div>
              </div>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
