async function getProfile() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/profile`, {
    cache: "no-store",
  });
  if (!res.ok) return null;
  return res.json();
}

export default async function HomePage() {
  const profile = await getProfile();

  return (
    <main className="min-h-screen bg-zinc-950 px-4 py-10 text-white">
      <section className="mx-auto max-w-5xl">
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl">
          <div className="grid md:grid-cols-[320px_1fr]">
            <div className="p-6 md:p-8">
              {profile?.imageUrl ? (
                <img
                  src={profile.imageUrl}
                  alt={profile.fullName || "Profile"}
                  className="aspect-square w-full rounded-3xl object-cover"
                />
              ) : (
                <div className="flex aspect-square items-center justify-center rounded-3xl bg-white/10 text-white/40">
                  No image
                </div>
              )}
            </div>

            <div className="flex flex-col justify-center p-6 md:p-10">
              <p className="text-sm uppercase tracking-[0.3em] text-white/50">Profile</p>
              <h1 className="mt-3 text-4xl font-bold md:text-5xl">
                {profile?.fullName || "Your Name"}
              </h1>
              <p className="mt-4 text-xl text-white/70">
                {profile?.title || "Current role"}
              </p>
              <p className="mt-6 max-w-2xl leading-7 text-white/80">
                {profile?.about || "About section goes here."}
              </p>

              <div className="mt-8 grid gap-3 text-sm md:grid-cols-2">
                {profile?.phone ? <Info label="Phone" value={profile.phone} /> : null}
                {profile?.gmail ? <Info label="Email" value={profile.gmail} /> : null}
                {profile?.linkedin ? <Info label="LinkedIn" value={profile.linkedin} link /> : null}
                {profile?.github ? <Info label="GitHub" value={profile.github} link /> : null}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function Info({
  label,
  value,
  link = false,
}: {
  label: string;
  value: string;
  link?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
      <p className="text-xs uppercase tracking-[0.2em] text-white/50">{label}</p>
      {link ? (
        <a href={value} target="_blank" rel="noreferrer" className="mt-2 block break-all text-white">
          {value}
        </a>
      ) : (
        <p className="mt-2 break-all text-white">{value}</p>
      )}
    </div>
  );
}