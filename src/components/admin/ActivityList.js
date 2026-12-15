import { activities } from "@/data/dashboard";

export default function ActivityList() {
  return (
    <section className="rounded-xl border border-line bg-white p-5">
      <h2 className="text-base font-bold">Aktivitas terbaru</h2>
      <ul className="mt-4 space-y-4">
        {activities.map((a) => (
          <li key={a.who + a.time} className="flex gap-3">
            <span className="mt-1.5 size-2 shrink-0 rounded-full bg-brand-500" />
            <div className="min-w-0">
              <p className="text-sm leading-snug">
                <span className="font-semibold">{a.who}</span> {a.what}
              </p>
              <p className="mt-0.5 text-xs text-mute">{a.time}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
