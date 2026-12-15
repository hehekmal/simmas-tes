const tones = {
  brand: "bg-brand-600 text-white",
  slate: "bg-white text-ink border border-line",
  green: "bg-white text-ink border border-line",
  amber: "bg-white text-ink border border-line",
};

const dots = {
  brand: "bg-white",
  slate: "bg-slate-400",
  green: "bg-emerald-500",
  amber: "bg-amber-500",
};

export default function StatCard({ label, value, note, tone = "slate" }) {
  const isBrand = tone === "brand";

  return (
    <div className={`rounded-xl p-5 ${tones[tone]}`}>
      <div className="flex items-center gap-2">
        <span className={`size-2 rounded-full ${dots[tone]}`} />
        <p className={`text-sm font-medium ${isBrand ? "text-brand-100" : "text-mute"}`}>{label}</p>
      </div>
      <p className="mt-3 text-3xl font-extrabold tracking-tight">{value}</p>
      <p className={`mt-1 text-sm ${isBrand ? "text-brand-100" : "text-mute"}`}>{note}</p>
    </div>
  );
}
