import Link from "next/link";
import { redirect } from "next/navigation";
import LogoutButton from "@/components/LogoutButton";
import { formatPrice, siteConfig } from "@/lib/config";
import { createClient } from "@/lib/supabase/server";

type EnrollmentRow = {
  course_id: string;
  access_starts_at: string;
  access_ends_at: string;
};

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  let profile: { full_name: string | null; mobile: string | null } | null = null;
  let enrollments: EnrollmentRow[] = [];

  try {
    const profileRes = await supabase
      .from("profiles")
      .select("full_name, mobile")
      .eq("id", user.id)
      .maybeSingle();
    profile = profileRes.data;

    const enrollmentRes = await supabase
      .from("enrollments")
      .select("course_id, access_starts_at, access_ends_at")
      .eq("user_id", user.id)
      .order("access_ends_at", { ascending: false });
    enrollments = (enrollmentRes.data || []) as EnrollmentRow[];
  } catch {
    // Tables may not exist until migration is applied.
  }

  const now = Date.now();
  const active = enrollments.filter((row) => new Date(row.access_ends_at).getTime() > now);

  const name = profile?.full_name || user.email || "Student";

  return (
    <section className="section section-alt" style={{ minHeight: "70vh" }}>
      <div className="container">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "1rem",
            flexWrap: "wrap",
            marginBottom: "2rem",
            alignItems: "center",
          }}
        >
          <div>
            <span className="eyebrow">Student dashboard</span>
            <h1 style={{ fontSize: "2rem", marginBottom: "0.35rem" }}>Welcome, {name}</h1>
            <p style={{ margin: 0 }}>Manage your courses. Access lasts 1 year from purchase.</p>
          </div>
          <LogoutButton />
        </div>

        <div className="course-grid">
          {active.length > 0 ? (
            active.map((row) => {
              const course = siteConfig.courses.find((c) => c.id === row.course_id);
              return (
                <article className="course-card" key={row.course_id}>
                  <span className="badge">Active access</span>
                  <h3>{course?.name || row.course_id}</h3>
                  <p>
                    Access until{" "}
                    {new Date(row.access_ends_at).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                  <Link className="btn btn-primary" href={`/dashboard/courses/${row.course_id}/`}>
                    Open course
                  </Link>
                </article>
              );
            })
          ) : (
            <article className="course-card" style={{ gridColumn: "1 / -1" }}>
              <span className="badge">No active courses yet</span>
              <h3>Enrol to unlock videos</h3>
              <p>
                After Razorpay payment succeeds, your course unlocks here for 1 year. Browse courses
                to get started.
              </p>
              <div className="course-meta">
                <span>From {formatPrice(siteConfig.courses[0].price)}</span>
                <Link className="btn btn-primary btn-sm" href="/courses/">
                  View courses
                </Link>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
