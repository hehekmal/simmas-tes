import Sidebar from "@/components/admin/Sidebar";
import Icon from "@/components/admin/Icon";
import StatCard from "@/components/admin/StatCard";
import AttendanceChart from "@/components/admin/AttendanceChart";
import PlacementTable from "@/components/admin/PlacementTable";
import ActivityList from "@/components/admin/ActivityList";
import { stats } from "@/data/dashboard";

export const metadata = {
  title: "Dashboard Admin | SIMMAS",
};

export default function AdminDashboardPage() {
  return (
    <div className="min-h-screen">
      <Sidebar />

      <div className="lg:pl-64">
        {/* Top bar */}
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-line bg-white/90 pl-16 pr-4 backdrop-blur sm:pr-6 lg:pl-8 lg:pr-8">
          <label className="relative max-w-md flex-1">
            <span className="sr-only">Cari siswa, guru, atau DUDI</span>
            <Icon name="search" className="pointer-events-none absolute left-3 top-1/2 size-[18px] -translate-y-1/2 text-mute" />
            <input
              type="search"
              placeholder="Cari siswa, guru, atau DUDI"
              className="w-full rounded-lg border border-line bg-canvas py-2.5 pl-10 pr-3 text-sm outline-none placeholder:text-mute focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
            />
          </label>
          <button
            type="button"
            aria-label="Notifikasi"
            className="relative ml-auto grid size-10 place-items-center rounded-lg text-mute outline-none hover:bg-canvas focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <Icon name="bell" />
            <span className="absolute right-2.5 top-2.5 size-2 rounded-full bg-red-500" />
          </button>
        </header>

        <main className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6 lg:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight">Dashboard</h1>
              <p className="mt-1 text-sm text-mute">Ringkasan magang di sekolah Anda hari ini.</p>
            </div>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-brand-700 focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
            >
              <Icon name="plus" className="size-4" />
              Tambah penempatan
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((s) => (
              <StatCard key={s.label} {...s} />
            ))}
          </div>

          <div className="grid gap-6 xl:grid-cols-3">
            <div className="space-y-6 xl:col-span-2">
              <AttendanceChart />
              <PlacementTable />
            </div>
            <ActivityList />
          </div>
        </main>
      </div>
    </div>
  );
}
