import Link from "next/link";
import { redirect } from "next/navigation";
import { getSessionUser } from "../../lib/auth";

const menuItems = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/manage/posts", label: "Manage Posts" },
  { href: "/admin/manage/categories", label: "Manage Categories" },
  { href: "/admin/manage/tags", label: "Manage Tags" },
  { href: "/admin/manage/comments", label: "Manage Comments" },
  { href: "/admin/manage/users", label: "Manage Users" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await getSessionUser();

  if (!user) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 lg:flex-row lg:px-6">
        <aside className="w-full rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 lg:sticky lg:top-6 lg:h-fit lg:w-72">
          <div className="mb-6">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-600">Admin Panel</p>
            <h2 className="mt-2 text-xl font-semibold">{user.name}</h2>
          </div>
          <nav className="space-y-2">
            {menuItems.map((item) => (
              <Link key={item.href} href={item.href} className="block rounded-2xl px-4 py-3 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800">
                {item.label}
              </Link>
            ))}
          </nav>
          <Link href="/" className="mt-6 inline-flex rounded-full bg-zinc-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300">
            View Site
          </Link>
        </aside>

        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
