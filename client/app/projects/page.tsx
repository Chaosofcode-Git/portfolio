import Navbar from "@/components/navbar/navbar";

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <Navbar />
      <section className="mx-auto max-w-6xl px-4 py-10 md:px-6">
        <h1 className="text-3xl font-semibold">Projects</h1>
        <p className="mt-3 text-white/70">
          Add project name, project link, features, and tools used.
        </p>
      </section>
    </main>
  );
}