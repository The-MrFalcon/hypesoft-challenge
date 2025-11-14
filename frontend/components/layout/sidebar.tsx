"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  AlertTriangle,
  PackageSearch,
  PackagePlus,
  ListTree,
  FolderPlus,
} from "lucide-react";

interface SidebarProps {
  open: boolean;
  setOpen: (value: boolean) => void;
}

export default function Sidebar({ open, setOpen }: SidebarProps) {
  const sections = [
    {
      title: "GERAL",
      items: [
        {
          label: "Dashboard",
          icon: <LayoutDashboard size={18} />,
          href: "/" as const,
        },
        {
          label: "Estoque Baixo",
          icon: <AlertTriangle size={18} />,
          href: "/products/low-stock" as const,
        },
      ],
    },
    {
      title: "PRODUTOS",
      items: [
        {
          label: "Lista de Produtos",
          icon: <PackageSearch size={18} />,
          href: "/products" as const,
        },
        {
          label: "Criar Produto",
          icon: <PackagePlus size={18} />,
          href: "/products/new" as const,
        },
      ],
    },
    {
      title: "CATEGORIAS",
      items: [
        {
          label: "Lista de Categorias",
          icon: <ListTree size={18} />,
          href: "/categories" as const,
        },
        {
          label: "Criar Categoria",
          icon: <FolderPlus size={18} />,
          href: "/categories/new" as const,
        },
      ],
    },
  ];

  return (
    <>
      <aside
        className={`fixed top-[72px] left-0 h-[calc(100vh-72px)] w-64 bg-white border-r border-zinc-200 flex flex-col justify-between z-40 transform transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-8">
          {sections.map((section) => (
            <div key={section.title}>
              <p className="text-xs font-semibold text-zinc-400 mb-3">
                {section.title}
              </p>
              <ul className="flex flex-col gap-3">
                {section.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-3 text-zinc-700 hover:text-purple-700 transition-colors font-medium"
                    >
                      {item.icon}
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </aside>

      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
}
