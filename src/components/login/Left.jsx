import Link from "next/link";

const stats = [
    ["50+", "SMK Aktif"],
    ["10k+", "Siswa Terdaftar"],
    ["200+", "Mitra DUDI"],
];

const perks = [
    "Penempatan magang terpusat & transparan",
    "Monitoring kehadiran & jurnal real-time",
    "Koordinasi sekolah, guru, dan industri",
];

function Logo({ dark = false }) {
    return (
        <Link href="/" className="flex items-center gap-3">
            <span className={`grid h-12 w-12 place-items-center rounded-2xl ${dark ? "bg-blue-600 text-white" : "bg-white text-blue-600"}`}>
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 10 12 5 2 10l10 5 10-5Z" />
                    <path d="M6 12v5c3 2 9 2 12 0v-5" />
                </svg>
            </span>
            <span className={`text-xl font-extrabold tracking-tight ${dark ? "text-slate-900" : "text-white"}`}>SIMMAS</span>
        </Link>
    );
}

export default function Left() {
    return (
        <main>
            <aside className="relative hidden overflow-hidden h-full bg-blue-600 px-12 py-12 text-white lg:flex lg:flex-col lg:justify-between">
                <div className="pointer-events-none absolute -top-24 left-[37%] h-[31rem] w-[31rem] rounded-full bg-white/10" />
                <div className="pointer-events-none absolute -bottom-36 -left-28 h-[26rem] w-[26rem] rounded-full bg-white/[0.07]" />

                <div className="relative"><Logo /></div>

                <div className="relative">
                    <p className="text-[13px] font-bold uppercase tracking-[0.22em] text-white/60">
                        Sistem Informasi Manajemen Magang Siswa
                    </p>
                    <h1 className="mt-10 text-6xl font-extrabold leading-[1.05] tracking-tight">
                        <span className="block">Magang</span>
                        <span className="block text-white/50">lebih</span>
                        <span className="block">teratur.</span>
                    </h1>
                    <p className="mt-8 max-w-md text-xl leading-relaxed text-white/75">
                        Platform manajemen magang siswa SMK yang menghubungkan sekolah, guru pembimbing, dan dunia usaha dalam satu sistem terpadu.
                    </p>
                    <ul className="mt-10 space-y-4 text-[17px] font-medium">
                        {perks.map((p) => (
                            <li key={p} className="flex items-center gap-3">
                                <svg className="h-5 w-5 shrink-0 text-white/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="10" /><path d="m8 12.5 2.8 2.8L16 10" />
                                </svg>
                                {p}
                            </li>
                        ))}
                    </ul>
                </div>

                <dl className="relative flex border-t border-white/15 pt-8">
                    {stats.map(([value, label]) => (
                        <div key={label} className="border-l border-white/20 px-8 first:border-l-0 first:pl-0">
                            <dd className="text-3xl font-extrabold">{value}</dd>
                            <dt className="mt-1 text-[15px] text-white/60">{label}</dt>
                        </div>
                    ))}
                </dl>
            </aside>
        </main>
    )
}