import { getCloudflareContext } from "@opennextjs/cloudflare";

/** Read an env var from Cloudflare bindings first, then process.env. */
export async function getEnvVar(name: string) {
  try {
    const { env } = await getCloudflareContext({ async: true });
    const value = (env as Record<string, string | undefined>)[name];
    if (value) return value;
  } catch {
    // Local Next.js / non-Cloudflare runtime
  }
  return process.env[name];
}
