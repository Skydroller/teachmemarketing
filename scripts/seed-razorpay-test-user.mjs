/**
 * Creates the Razorpay test student + grants 1-year access to all courses.
 *
 * Usage:
 *   node --env-file=.env.local scripts/seed-razorpay-test-user.mjs
 */
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const EMAIL = "razorpay.test@teachmemarketing.live";
const PASSWORD = "RazorpayTest@2026";
const COURSE_IDS = ["google-ads", "meta-ads", "ai-websites"];

if (!url || !serviceKey) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in env.");
  process.exit(1);
}

const admin = createClient(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const { data: listed, error: listError } = await admin.auth.admin.listUsers({ perPage: 200 });
if (listError) {
  console.error(listError);
  process.exit(1);
}

let user = listed.users.find((u) => u.email === EMAIL);

if (!user) {
  const { data, error } = await admin.auth.admin.createUser({
    email: EMAIL,
    password: PASSWORD,
    email_confirm: true,
    user_metadata: {
      full_name: "Razorpay Test Student",
      mobile: "9999999999",
    },
  });
  if (error) {
    console.error(error);
    process.exit(1);
  }
  user = data.user;
  console.log("Created user:", EMAIL);
} else {
  const { error } = await admin.auth.admin.updateUserById(user.id, {
    password: PASSWORD,
    email_confirm: true,
  });
  if (error) {
    console.error(error);
    process.exit(1);
  }
  console.log("Updated existing user password:", EMAIL);
}

for (const courseId of COURSE_IDS) {
  const { error } = await admin.rpc("grant_course_access", {
    p_user_id: user.id,
    p_course_id: courseId,
    p_purchase_id: null,
  });
  if (error) {
    // Fallback if RPC not available yet: direct upsert
    const ends = new Date();
    ends.setFullYear(ends.getFullYear() + 1);
    const { error: upsertError } = await admin.from("enrollments").upsert(
      {
        user_id: user.id,
        course_id: courseId,
        access_starts_at: new Date().toISOString(),
        access_ends_at: ends.toISOString(),
      },
      { onConflict: "user_id,course_id" }
    );
    if (upsertError) {
      console.error(`Enrolment failed for ${courseId}:`, upsertError);
      process.exit(1);
    }
  }
  console.log("Granted 1-year access:", courseId);
}

console.log("\nRazorpay test login ready:");
console.log("  Email:   ", EMAIL);
console.log("  Password:", PASSWORD);
