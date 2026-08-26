"use server";

import { revalidatePath } from "next/cache";
import { getSupabase } from "@/lib/supabase";

export async function addEntry(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  if (!name || !message) return;

  const supabase = getSupabase();
  await supabase.from("guestbook").insert({ name, message });
  revalidatePath("/");
}
