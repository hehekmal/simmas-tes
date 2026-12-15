import Link from "next/link";
import { placements } from "@/data/dashboard";

const statusStyle = {
  Berjalan: "bg-brand-50 text-brand-700",
  Menunggu: "bg-amber-50 text-amber-700",
  Selesai: "bg-emerald-50 text-emerald-700",
};

export default function PlacementTable() {
  return (
    <section className="rounded-xl border border-line bg-white">
      <div className="flex items-center justify-between gap-4 p-5">
        <div>
          <h2 className="text-base font-bold">Penempatan terbaru</h2>
          <p className="mt-0.5 text-sm text-mute">Siswa yang baru ditempatkan atau menunggu konfirmasi DUDI</p>
        </div>
        <Link
          href="/admin/penempatan"
          className="shrink-0 rounded-lg px-3 py-2 text-sm font-semibold text-brand-600 outline-none hover:bg-brand-50 focus-visible:ring-2 focus-visible:ring-brand-500"
        >
          Lihat semua
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-y border-line bg-canvas text-mute">
              <th className="px-5 py-3 font-medium">Siswa</th>
              <th className="px-5 py-3 font-medium">Tempat magang</th>
              <th className="px-5 py-3 font-medium">Guru pembimbing</th>
              <th className="px-5 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {placements.map((p) => (
              <tr key={p.siswa} className="border-b border-line last:border-0">
                <td className="px-5 py-3.5">
                  <p className="font-semibold">{p.siswa}</p>
                  <p className="text-xs text-mute">{p.kelas}</p>
                </td>
                <td className="px-5 py-3.5">{p.dudi}</td>
                <td className="px-5 py-3.5">{p.guru}</td>
                <td className="px-5 py-3.5">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyle[p.status]}`}>
                    {p.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
