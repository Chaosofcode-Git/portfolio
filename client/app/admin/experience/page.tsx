"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/navbar/navbar";

type Experience = {
  _id?: string;
  companyName: string;
  role: string;
  description: string;
  proofImageUrl: string;
  skillsLearned: string[];
};

export default function ExperiencePage() {
  const [items, setItems] = useState<Experience[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    companyName: "",
    role: "",
    description: "",
    proofImageUrl: "",
    skillsLearned: ""
  });

  const loadItems = async () => {
    const res = await fetch("/api/experience", { cache: "no-store" });
    const data = await res.json();
    setItems(Array.isArray(data) ? data : []);
  };

  useEffect(() => {
    loadItems();
  }, []);

  const resetForm = () => {
    setForm({ companyName: "", role: "", description: "", proofImageUrl: "", skillsLearned: "" });
    setEditingId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...form,
      skillsLearned: form.skillsLearned.split(",").map((v) => v.trim()).filter(Boolean)
    };

    const res = await fetch("/api/experience", {
      method: editingId ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingId ? { id: editingId, ...payload } : payload)
    });

    if (res.ok) {
      await loadItems();
      resetForm();
    }
  };

  const handleEdit = (item: Experience) => {
    setEditingId(item._id || null);
    setForm({
      companyName: item.companyName,
      role: item.role,
      description: item.description,
      proofImageUrl: item.proofImageUrl,
      skillsLearned: item.skillsLearned.join(", ")
    });
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    await fetch("/api/experience", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id })
    });
    await loadItems();
  };

  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <Navbar />
      <section className="mx-auto max-w-6xl px-4 py-10 md:px-6">
        <h1 className="text-3xl font-bold">Experience</h1>

        <form onSubmit={handleSubmit} className="mt-8 grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-6">
          <input className="rounded-xl bg-black/30 px-4 py-3" placeholder="Company name" value={form.companyName} onChange={(e) => setForm({ ...form, companyName: e.target.value })} />
          <input className="rounded-xl bg-black/30 px-4 py-3" placeholder="Role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
          <textarea className="rounded-xl bg-black/30 px-4 py-3" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <input className="rounded-xl bg-black/30 px-4 py-3" placeholder="Proof image URL" value={form.proofImageUrl} onChange={(e) => setForm({ ...form, proofImageUrl: e.target.value })} />
          <input className="rounded-xl bg-black/30 px-4 py-3" placeholder="Skills learned, comma separated" value={form.skillsLearned} onChange={(e) => setForm({ ...form, skillsLearned: e.target.value })} />
          <div className="flex gap-3">
            <button type="submit" className="rounded-full bg-white px-5 py-3 text-black">{editingId ? "Update" : "Add"} Experience</button>
            {editingId && <button type="button" onClick={resetForm} className="rounded-full border border-white/20 px-5 py-3">Cancel</button>}
          </div>
        </form>

        <div className="mt-8 grid gap-4">
          {items.map((item) => (
            <div key={item._id} className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <h3 className="text-xl font-semibold">{item.companyName}</h3>
              <p className="mt-2 text-white/70">{item.role}</p>
              <p className="mt-2 text-sm text-white/70">{item.description}</p>
              {item.proofImageUrl ? (
                <a href={item.proofImageUrl} target="_blank" rel="noreferrer" className="mt-2 block text-blue-300">
                  View Proof
                </a>
              ) : null}
              <p className="mt-2 text-sm text-white/60">Skills: {item.skillsLearned.join(", ")}</p>
              <div className="mt-4 flex gap-3">
                <button onClick={() => handleEdit(item)} className="rounded-full border border-white/20 px-4 py-2 text-sm">Edit</button>
                <button onClick={() => handleDelete(item._id)} className="rounded-full border border-red-500/30 px-4 py-2 text-sm text-red-300">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}