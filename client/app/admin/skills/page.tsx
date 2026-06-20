"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/navbar/navbar";

type Skill = {
  _id?: string;
  name: string;
  category: "technical" | "soft";
};

export default function SkillsPage() {
  const [items, setItems] = useState<Skill[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", category: "technical" });

  const loadItems = async () => {
    const res = await fetch("/api/skills", { cache: "no-store" });
    const data = await res.json();
    setItems(Array.isArray(data) ? data : []);
  };

  useEffect(() => {
    loadItems();
  }, []);

  const resetForm = () => {
    setForm({ name: "", category: "technical" });
    setEditingId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/skills", {
      method: editingId ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingId ? { id: editingId, ...form } : form)
    });
    if (res.ok) {
      await loadItems();
      resetForm();
    }
  };

  const handleEdit = (item: Skill) => {
    setEditingId(item._id || null);
    setForm({ name: item.name, category: item.category });
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    await fetch("/api/skills", {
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
        <h1 className="text-3xl font-bold">Skills</h1>

        <form onSubmit={handleSubmit} className="mt-8 grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-6">
          <input className="rounded-xl bg-black/30 px-4 py-3" placeholder="Skill name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <select className="rounded-xl bg-black/30 px-4 py-3" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
            <option value="technical">Technical</option>
            <option value="soft">Soft</option>
          </select>
          <div className="flex gap-3">
            <button type="submit" className="rounded-full bg-white px-5 py-3 text-black">{editingId ? "Update" : "Add"} Skill</button>
            {editingId && <button type="button" onClick={resetForm} className="rounded-full border border-white/20 px-5 py-3">Cancel</button>}
          </div>
        </form>

        <div className="mt-8 flex flex-wrap gap-3">
          {items.map((item) => (
            <div key={item._id} className="rounded-full border border-white/10 bg-white/5 px-4 py-3">
              <span>{item.name}</span>
              <span className="ml-2 text-xs text-white/50">({item.category})</span>
              <button onClick={() => handleEdit(item)} className="ml-3 text-xs text-blue-300">Edit</button>
              <button onClick={() => handleDelete(item._id)} className="ml-2 text-xs text-red-300">Delete</button>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}