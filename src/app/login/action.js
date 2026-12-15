"use server";
import { createClient } from "@/utils/supabase/client";
import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import { createSession, deleteSession } from "@/lib/session";

export async function login(prevState, formData) {
  const email = formData.get("email");
  console.log("email bisa");
  const password = formData.get("password");
  console.log(password);
  console.log(email);
  if (!email) return { error: "Email dan password wajib diisi." };

  const supabase = createClient();
  const { data: user } = await supabase
    .from("admin")
    .select("id, nama, email, password")
    .eq("email", email);
  console.log(user.nama);

  const valid = user ? await bcrypt.compare(password, password) : false;
  if (!valid) return { error: "Email atau password salah." };

  await createSession(user);
  redirect("/admin/dashboard"); // keep outside try/catch
}

export async function logout() {
  await deleteSession();
  redirect("/login");
}