"use client";

import { User, Menu, X } from "lucide-react";
import Link from "next/link";
import Sidebar from "./sidebar";
import { useState } from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex w-full min-h-screen bg-zinc-100">
      <nav className="fixed top-0 left-0 right-0 z-20 bg-white shadow-sm border-b border-zinc-200 flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setOpen(!open)}
            className="p-2 rounded-md bg-purple-700 text-white shadow-md lg:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>

          <Link
            href="/"
            className="text-3xl font-extrabold text-purple-700 tracking-tight"
          >
            HYPE <span className="text-zinc-600">SOFT</span>
          </Link>
        </div>

        <div className="flex items-center gap-2 bg-zinc-100 px-4 py-2 rounded-full shadow-inner">
          <User className="text-purple-700" />
          <span className="font-medium text-zinc-700">Fazer Login</span>
        </div>
      </nav>

      <Sidebar open={open} setOpen={setOpen} />

      <main className="flex-1 flex justify-center lg:ml-64 mt-[72px] p-8 overflow-y-auto bg-zinc-100 min-h-[calc(100vh-72px)] transition-all duration-300">
        {children}
      </main>
    </div>
  );
}
