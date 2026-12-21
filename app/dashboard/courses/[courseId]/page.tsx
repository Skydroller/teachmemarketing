import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import BunnyPlayer from "@/components/BunnyPlayer";
import { getCourse } from "@/lib/config";
import { createClient } from "@/lib/supabase/server";

type Props = {
  params: Promise<{ courseId: string }>;
  searchParams: Promise<{ lesson?: string }>;
};

type LessonRow = {
  id: string;
  title: string;
  description: string | null;
  sort_order: number;
  bunny_video_id: string | null;
  duration_seconds: number | null;
};

function formatDuration(seconds: number | null) {
  if (!seconds || seconds <= 0) return null;
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export default async function CoursePlayerPage({ params, searchParams }: Props) {
  const { courseId } = await params;
  const { lesson: lessonId } = await searchParams;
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

  let lessons: LessonRow[] = [];
  try {
    const { data } = await supabase
      .from("lessons")
      .select("id, title, description, sort_order, bunny_video_id, duration_seconds")
      .eq("course_id", courseId)
      .eq("is_published", true)
      .order("sort_order", { ascending: true });
    lessons = (data || []) as LessonRow[];
  } catch {
    lessons = [];
  }

  const activeLesson =
    lessons.find((l) => l.id === lessonId) ||
    lessons.find((l) => l.bunny_video_id) ||
    lessons[0] ||
    null;

  const libraryId =
    process.env.NEXT_PUBLIC_BUNNY_LIBRARY_ID || process.env.BUNNY_LIBRARY_ID || "";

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

        {activeLesson?.bunny_video_id && libraryId ? (
          <div style={{ marginTop: "1.5rem" }}>
            <BunnyPlayer
              libraryId={libraryId}
              videoId={activeLesson.bunny_video_id}
              title={activeLesson.title}
            />
            <h2 style={{ marginTop: "1.25rem", fontSize: "1.35rem" }}>{activeLesson.title}</h2>
            {activeLesson.description ? <p>{activeLesson.description}</p> : null}
          </div>
        ) : (
          <div
            className="form-card"
            style={{
              marginTop: "1.5rem",
              minHeight: 280,
              display: "grid",
              placeItems: "center",
              background: "linear-gradient(160deg, #10133f, #241b63 55%, #4914d8)",
              color: "white",
              textAlign: "center",
            }}
          >
            <div>
              <h2 style={{ color: "white" }}>Videos connecting soon</h2>
              <p style={{ color: "rgba(255,255,255,0.85)", maxWidth: 420, marginInline: "auto" }}>
                Bunny Stream is linked. Add your Library ID and upload lessons to start playback
                here.
              </p>
            </div>
          </div>
        )}

        {lessons.length > 0 ? (
          <div style={{ marginTop: "2rem" }}>
            <h3>Lessons</h3>
            <ul className="lesson-list">
              {lessons.map((lesson, index) => {
                const duration = formatDuration(lesson.duration_seconds);
                const isActive = activeLesson?.id === lesson.id;
                return (
                  <li key={lesson.id}>
                    <Link
                      href={`/dashboard/courses/${courseId}/?lesson=${lesson.id}`}
                      className={isActive ? "active" : undefined}
                    >
                      <span>
                        {index + 1}. {lesson.title}
                      </span>
                      <span className="meta">
                        {lesson.bunny_video_id ? duration || "Ready" : "Coming soon"}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : (
          <div style={{ marginTop: "2rem" }}>
            <h3>Curriculum</h3>
            <ul className="legal" style={{ paddingLeft: "1.2rem" }}>
              {course.curriculum.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
