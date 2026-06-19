import Navbar from "@/components/navbar/navbar";

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <Navbar />
      <section className="mx-auto max-w-6xl px-4 py-10 md:px-6">
        <h1 className="text-3xl font-semibold">Admin</h1>
        <p className="mt-3 text-white/70">
          This page will later contain the login-only editing dashboard.
        </p>
      </section>
    </main>
  );
}