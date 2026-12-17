import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getCourse } from "@/lib/config";
import { createClient } from "@/lib/supabase/server";

type Props = { params: Promise<{ courseId: string }> };

export default async function CoursePlayerPage({ params }: Props) {
  const { courseId } = await params;
  const course = getCourse(courseId);
  if (!course) notFound();

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: enrollment } = await supabase
    .from("enrollments")
    .select("access_ends_at")
    .eq("user_id", user.id)
    .eq("course_id", courseId)
    .maybeSingle();

  const hasAccess =
    enrollment && new Date(enrollment.access_ends_at).getTime() > Date.now();

  if (!hasAccess) {
    return (
      <section className="section">
        <div className="container" style={{ maxWidth: 640 }}>
          <h1>Access required</h1>
          <p>
            You do not have active access to <strong>{course.name}</strong>. Purchase the course to
            unlock videos for 1 year.
          </p>
          <Link className="btn btn-primary" href="/courses/">
            View courses
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container">
        <Link href="/dashboard/" style={{ fontWeight: 600 }}>
          ← Back to dashboard
        </Link>
        <h1 style={{ marginTop: "1rem" }}>{course.name}</h1>
        <p>
          Access until{" "}
          {new Date(enrollment.access_ends_at).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </p>

        <div
          className="form-card"
          style={{
            marginTop: "1.5rem",
            minHeight: 320,
            display: "grid",
            placeItems: "center",
            background: "linear-gradient(160deg, #10133f, #241b63 55%, #4914d8)",
            color: "white",
            textAlign: "center",
          }}
        >
          <div>
            <h2 style={{ color: "white" }}>Videos coming next</h2>
            <p style={{ color: "rgba(255,255,255,0.85)", maxWidth: 420, marginInline: "auto" }}>
              Bunny.net player and lesson list will connect here. For now this confirms your 1-year
              enrolment is active.
            </p>
          </div>
        </div>

        <div style={{ marginTop: "2rem" }}>
          <h3>Curriculum</h3>
          <ul className="legal" style={{ paddingLeft: "1.2rem" }}>
            {course.curriculum.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
