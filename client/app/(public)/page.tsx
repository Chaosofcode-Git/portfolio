import Link from "next/link";
import { getProfileData } from "@/lib/profile";

export default async function HomePage() {
  const profile = await getProfileData();

  return (
    <main className="min-h-screen bg-zinc-950 px-4 py-10 text-white">
      <section id="hero" className="mx-auto max-w-6xl scroll-mt-28">
        <div className="grid items-center gap-8 rounded-4xl border border-white/10 bg-white/3 p-6 md:grid-cols-[340px_1fr] md:p-10">
          <div className="flex aspect-4/5 items-center justify-center overflow-hidden rounded-[28px] bg-white/10 text-white/50">
            {profile.image ? (
              <img
                src={profile.image}
                alt={profile.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <span>No image</span>
            )}
          </div>

          <div className="flex flex-col justify-center">
            <p className="mb-4 text-sm uppercase tracking-[0.35em] text-white/45">
              Portfolio
            </p>

            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-white md:text-6xl">
              Sudharshan K
            </h1>

            <p className="mt-5 text-xl text-white/75">
              I’m {profile.name}, a {profile.role} Student of Jeppiaar Engineering College As A B.E Computer Science And Engineering 
            </p>

            <p className="mt-6 max-w-2xl text-base leading-8 text-white/60">
              Explore my projects, experience, and skills to see how I approach
              design, development, and problem-solving across different kinds of
              work.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/projects"
                className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-white/90"
              >
                View Projects
              </Link>

              <Link
                href="/experience"
                className="rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10"
              >
                See Experience
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-6 text-sm text-white/45">
              <span>Modern UI</span>
              <span>Responsive Build</span>
              <span>Real-World Projects</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}