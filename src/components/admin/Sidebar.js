"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Icon from "./Icon";
import { navItems } from "@/data/dashboard";

function NavList({ onNavigate }) {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-1 px-3">
      {navItems.map((item) => {
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-white/70 ${
              active
                ? "bg-white text-brand-700"
                : "text-brand-100 hover:bg-white/10 hover:text-white"
            }`}
          >
            <Icon name={item.icon} className="size-[18px]" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

function Brand() {
  return (
    <div className="px-6 py-6">
      <p className="text-xl font-extrabold tracking-tight text-white">SIMMAS</p>
      <p className="mt-0.5 text-xs leading-snug text-brand-100/80">
        Sistem Informasi Manajemen Magang Siswa
      </p>
    </div>
  );
}

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Mobile top bar trigger */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Buka menu"
        className="fixed left-4 top-3.5 z-30 grid size-10 place-items-center rounded-lg border border-line bg-white text-ink lg:hidden"
      >
        <Icon name="menu" />
      </button>

      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col bg-brand-700 lg:flex">
        <Brand />
        <NavList />
        <div className="mt-auto border-t border-white/10 p-4">
          <p className="text-sm font-semibold text-white">Admin Sekolah</p>
          <p className="text-xs text-brand-100/80">SMK Negeri Contoh</p>
        </div>
      </aside>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-ink/50" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 flex w-72 flex-col bg-brand-700">
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Tutup menu"
              className="absolute right-3 top-4 grid size-9 place-items-center rounded-lg text-white hover:bg-white/10"
            >
              <Icon name="close" />
            </button>
            <Brand />
            <NavList onNavigate={() => setOpen(false)} />
          </aside>
        </div>
      )}
    </>
  );
}
