"use client";

import { useState } from "react";
import Link from "next/link";
import Left from "@/components/login/Left";
import { useRouter } from "next/navigation";
import { createClient } from "@/utils/supabase/client";

const demoAccounts = [
    ["admin@simmas.sch.id", "Admin", "password123"],
    ["guru@simmas.sch.id", "Guru", "password123"],
    ["siswa@simmas.sch.id", "Siswa", "password123"],
];

const inputClass =
    "h-14 w-full rounded-xl border border-slate-200 bg-white px-4 text-[15px] text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-600/15";
const labelClass = "text-xs font-bold uppercase tracking-[0.14em] text-slate-600";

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

export default function LoginPage() {
    // inside LoginPage():
const router = useRouter();
const [error, setError] = useState("");

async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return setError(error.message);
    router.push("/dashboard"); // or wherever you route by role
    router.refresh();
}
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    function handleSubmit(e) {
        e.preventDefault();
        // TODO: call your auth API here (e.g. fetch("/api/login", { method: "POST", body: ... }))
        console.log({ email, password });
    }

    return (
        <div className="grid min-h-screen bg-slate-50 lg:grid-cols-[46fr_54fr]">
            <Left />
            <main className="flex items-center px-6 py-12 sm:px-10">
                <div className="mx-auto w-full max-w-[28rem]">
                    <div className="mb-10 lg:hidden"><Logo dark /></div>

                    <p className="text-[13px] font-bold uppercase tracking-[0.22em] text-slate-500">Portal Masuk</p>
                    <h2 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-950">
                        Masuk ke <span className="block text-blue-600">akun Anda.</span>
                    </h2>
                    <p className="mt-4 text-[17px] leading-relaxed text-slate-500">
                        Gunakan email sekolah dan password yang diberikan oleh admin sekolah Anda.
                    </p>

                    <form onSubmit={handleSubmit} className="mt-10 space-y-6">
                        <div className="space-y-2.5">
                            <label htmlFor="email" className={labelClass}>Email Sekolah</label>
                            <input
                                id="email" type="email" required autoComplete="username"
                                value={email} onChange={(e) => setEmail(e.target.value)}
                                placeholder="nama@sekolah.sch.id" className={inputClass}
                            />
                        </div>

                        <div className="space-y-2.5">
                            <div className="flex items-center justify-between">
                                <label htmlFor="password" className={labelClass}>Password</label>
                                <Link href="/login#" className="text-xs font-bold uppercase tracking-[0.14em] text-blue-600 hover:underline">Lupa?</Link>
                            </div>
                            <div className="relative">
                                <input
                                    id="password" type={showPassword ? "text" : "password"} required autoComplete="current-password"
                                    value={password} onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Masukkan password" className={`${inputClass} pr-12`}
                                />
                                <button
                                    type="button" onClick={() => setShowPassword(!showPassword)}
                                    aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"} aria-pressed={showPassword}
                                    className="absolute inset-y-0 right-0 grid w-12 place-items-center text-slate-500 hover:text-blue-600"
                                >
                                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        {showPassword ? (
                                            <><path d="M3 3l18 18" /><path d="M10.6 6.2A9.7 9.7 0 0 1 12 6c5 0 9 6 9 6a15 15 0 0 1-3.2 3.7M6.6 7.6A15 15 0 0 0 3 12s4 6 9 6c1.4 0 2.7-.4 3.9-1" /><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" /></>
                                        ) : (
                                            <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>
                                        )}
                                    </svg>
                                </button>
                            </div>
                        </div>
                        {error && <p className="text-sm text-red-600">{error}</p>}
                        <button
                            type="submit"
                            className="flex h-14 w-full items-center justify-center gap-3 rounded-xl bg-blue-600 font-bold text-white shadow-lg shadow-blue-600/30 transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                        >
                            Masuk Dashboard
                            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                        </button>
                    </form>

                    <div className="mt-10 border-t border-slate-200 pt-8">
                        <p className={labelClass}>Akun Demo</p>
                        <div className="mt-4 space-y-3">
                            {demoAccounts.map(([mail, role, password]) => (
                                <button
                                    key={mail} type="button" onClick={() => {setEmail(mail); setPassword(password);}}
                                    className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-left text-[15px] transition hover:border-blue-600/40 hover:bg-blue-100/30"
                                >
                                    <span>{mail}</span>
                                    <span className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">{role}</span>
                                </button>
                            ))}
                        </div>
                        <p className="mt-4 text-xs text-slate-500">Klik akun demo untuk mengisi email secara otomatis.</p>
                    </div>
                </div>
            </main>
        </div>
    );
}
