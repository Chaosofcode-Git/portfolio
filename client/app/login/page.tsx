"use client";

import { signIn } from "next-auth/react";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-950 px-4 text-white">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-8">
        <h1 className="text-3xl font-semibold">Admin Login</h1>
        <p className="mt-3 text-sm text-white/60">
          Sign in to access the admin dashboard.
        </p>

        <div className="mt-8 flex flex-col gap-3">
          <button
            onClick={() => signIn("google", { callbackUrl: "/admin" })}
            className="rounded-full bg-white px-5 py-3 text-sm font-medium text-black"
          >
            Continue with Google
          </button>

          <button
            onClick={() => signIn("github", { callbackUrl: "/admin" })}
            className="rounded-full border border-white/20 px-5 py-3 text-sm font-medium text-white"
          >
            Continue with GitHub
          </button>
        </div>
      </div>
    </main>
  );
}