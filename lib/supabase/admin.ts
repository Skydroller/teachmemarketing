import { createClient } from "@supabase/supabase-js";
import { getEnvVar } from "@/lib/env";

export async function createAdminClient() {
  const url = await getEnvVar("NEXT_PUBLIC_SUPABASE_URL");
  const serviceKey = await getEnvVar("SUPABASE_SERVICE_ROLE_KEY");

  if (!url || !serviceKey) {
    throw new Error("Missing Supabase admin credentials.");
  }

  return createClient(url, serviceKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
