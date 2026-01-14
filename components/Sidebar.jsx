"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { logout } from "@/lib/auth";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const linkClass = (path) =>
    `block px-4 py-2 rounded ${
      pathname === path
        ? "bg-black text-white"
        : "text-gray-700 hover:bg-gray-100"
    }`;

  return (
    <aside className="w-64 border-r min-h-screen p-4">
      <h2 className="text-xl font-semibold mb-6">Dashboard</h2>

      <nav className="space-y-2">
        <Link href="/dashboard" className={linkClass("/dashboard")}>
          Overview
        </Link>

        <Link
          href="/dashboard/users"
          className={linkClass("/dashboard/users")}
        >
          Users
        </Link>

        <Link
          href="/dashboard/settings"
          className={linkClass("/dashboard/settings")}
        >
          Settings
        </Link>
      </nav>

      <button
        onClick={() => {
          logout();
          router.push("/login");
        }}
        className="mt-8 text-red-600 hover:underline"
      >
        Logout
      </button>
    </aside>
  );
}
