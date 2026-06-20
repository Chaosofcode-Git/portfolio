"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/navbar/navbar";

type Project = {
  _id?: string;
  projectName: string;
  projectLink: string;
  features: string[];
  toolsUsed: string[];
};

export default function ProjectsPage() {
  const [items, setItems] = useState<Project[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    projectName: "",
    projectLink: "",
    features: "",
    toolsUsed: ""
  });

  const loadItems = async () => {
    const res = await fetch("/api/projects", { cache: "no-store" });
    const data = await res.json();
    setItems(Array.isArray(data) ? data : []);
  };

  useEffect(() => {
    loadItems();
  }, []);

  const resetForm = () => {
    setForm({ projectName: "", projectLink: "", features: "", toolsUsed: "" });
    setEditingId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      ...form,
      features: form.features.split(",").map((v) => v.trim()).filter(Boolean),
      toolsUsed: form.toolsUsed.split(",").map((v) => v.trim()).filter(Boolean)
    };

    const res = await fetch("/api/projects", {
      method: editingId ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingId ? { id: editingId, ...payload } : payload)
    });

    if (res.ok) {
      await loadItems();
      resetForm();
    }
  };

  const handleEdit = (item: Project) => {
    setEditingId(item._id || null);
    setForm({
      projectName: item.projectName,
      projectLink: item.projectLink,
      features: item.features.join(", "),
      toolsUsed: item.toolsUsed.join(", ")
    });
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    await fetch("/api/projects", {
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
        <h1 className="text-3xl font-bold">Projects</h1>

        <form onSubmit={handleSubmit} className="mt-8 grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-6">
          <input className="rounded-xl bg-black/30 px-4 py-3" placeholder="Project name" value={form.projectName} onChange={(e) => setForm({ ...form, projectName: e.target.value })} />
          <input className="rounded-xl bg-black/30 px-4 py-3" placeholder="Project link" value={form.projectLink} onChange={(e) => setForm({ ...form, projectLink: e.target.value })} />
          <input className="rounded-xl bg-black/30 px-4 py-3" placeholder="Features, comma separated" value={form.features} onChange={(e) => setForm({ ...form, features: e.target.value })} />
          <input className="rounded-xl bg-black/30 px-4 py-3" placeholder="Tools used, comma separated" value={form.toolsUsed} onChange={(e) => setForm({ ...form, toolsUsed: e.target.value })} />
          <div className="flex gap-3">
            <button type="submit" className="rounded-full bg-white px-5 py-3 text-black">
              {editingId ? "Update" : "Add"} Project
            </button>
            {editingId && (
              <button type="button" onClick={resetForm} className="rounded-full border border-white/20 px-5 py-3">
                Cancel
              </button>
            )}
          </div>
        </form>

        <div className="mt-8 grid gap-4">
          {items.map((item) => (
            <div key={item._id} className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <h3 className="text-xl font-semibold">{item.projectName}</h3>
              <a className="mt-2 block text-blue-300" href={item.projectLink} target="_blank" rel="noreferrer">
                {item.projectLink}
              </a>
              <p className="mt-2 text-sm text-white/70">Features: {item.features.join(", ")}</p>
              <p className="mt-1 text-sm text-white/70">Tools: {item.toolsUsed.join(", ")}</p>
              <div className="mt-4 flex gap-3">
                <button onClick={() => handleEdit(item)} className="rounded-full border border-white/20 px-4 py-2 text-sm">
                  Edit
                </button>
                <button onClick={() => handleDelete(item._id)} className="rounded-full border border-red-500/30 px-4 py-2 text-sm text-red-300">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}