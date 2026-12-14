import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import LogoutButton from "@/components/dashboard/LogoutButton";

export default async function DashboardPage() {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, role")
    .eq("id", user.id)
    .single();

  const role = profile?.role ?? "siswa";

  return (
    <main className="min-h-screen bg-slate-50 p-8">
      <div className="mx-auto max-w-4xl">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
              Dashboard {role}
            </p>
            <h1 className="mt-2 text-3xl font-extrabold text-slate-950">
              Halo, {profile?.full_name ?? user.email}
            </h1>
          </div>
          <LogoutButton />
        </div>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
          {role === "admin" && <p>Panel admin: kelola siswa, guru, dan DUDI.</p>}
          {role === "guru" && <p>Panel guru: pantau siswa bimbingan.</p>}
          {role === "siswa" && <p>Panel siswa: jurnal dan kehadiran magang.</p>}
        </div>
      </div>
    </main>
  );
}