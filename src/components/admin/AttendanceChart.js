import { attendanceWeek } from "@/data/dashboard";

export default function AttendanceChart() {
  return (
    <section className="rounded-xl border border-line bg-white p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-base font-bold">Kehadiran minggu ini</h2>
          <p className="mt-0.5 text-sm text-mute">Persentase siswa magang yang hadir dan izin per hari</p>
        </div>
        <div className="flex shrink-0 items-center gap-4 text-xs text-mute">
          <span className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-sm bg-brand-600" /> Hadir
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-sm bg-brand-100" /> Izin
          </span>
        </div>
      </div>

      <div className="mt-6 flex h-52 items-end gap-3 sm:gap-5" role="img" aria-label="Grafik batang kehadiran harian">
        {attendanceWeek.map((d) => (
          <div key={d.day} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
            <span className="text-xs font-semibold">{d.hadir}%</span>
            <div className="flex w-full max-w-12 flex-1 flex-col justify-end overflow-hidden rounded-md">
              <div className="bg-brand-100" style={{ height: `${d.izin * 4}%` }} />
              <div className="bg-brand-600" style={{ height: `${d.hadir * 0.8}%` }} />
            </div>
            <span className="text-xs text-mute">{d.day}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
