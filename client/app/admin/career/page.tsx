"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/navbar/navbar";
type Career = {
  _id?: string;
  institutionName: string;
  courseName: string;
  from: string;
  to: string;
  description: string;
};

export default function CareerPage() {
  const [items, setItems] = useState<Career[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    institutionName: "",
    courseName: "",
    from: "",
    to: "",
    description: ""
  });

  const loadItems = async () => {
    const res = await fetch("/api/career", { cache: "no-store" });
    const data = await res.json();
    setItems(Array.isArray(data) ? data : []);
  };

  useEffect(() => {
    loadItems();
  }, []);

  const resetForm = () => {
    setForm({ institutionName: "", courseName: "", from: "", to: "", description: "" });
    setEditingId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/career", {
      method: editingId ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingId ? { id: editingId, ...form } : form)
    });
    if (res.ok) {
      await loadItems();
      resetForm();
    }
  };

  const handleEdit = (item: Career) => {
    setEditingId(item._id || null);
    setForm(item);
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    await fetch("/api/career", {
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
        <h1 className="text-3xl font-bold">Career</h1>

        <form onSubmit={handleSubmit} className="mt-8 grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-6">
          <input className="rounded-xl bg-black/30 px-4 py-3" placeholder="Institution name" value={form.institutionName} onChange={(e) => setForm({ ...form, institutionName: e.target.value })} />
          <input className="rounded-xl bg-black/30 px-4 py-3" placeholder="Course name" value={form.courseName} onChange={(e) => setForm({ ...form, courseName: e.target.value })} />
          <input className="rounded-xl bg-black/30 px-4 py-3" placeholder="From" value={form.from} onChange={(e) => setForm({ ...form, from: e.target.value })} />
          <input className="rounded-xl bg-black/30 px-4 py-3" placeholder="To" value={form.to} onChange={(e) => setForm({ ...form, to: e.target.value })} />
          <textarea className="rounded-xl bg-black/30 px-4 py-3" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <div className="flex gap-3">
            <button type="submit" className="rounded-full bg-white px-5 py-3 text-black">{editingId ? "Update" : "Add"} Career</button>
            {editingId && <button type="button" onClick={resetForm} className="rounded-full border border-white/20 px-5 py-3">Cancel</button>}
          </div>
        </form>

        <div className="mt-8 grid gap-4">
          {items.map((item) => (
            <div key={item._id} className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <h3 className="text-xl font-semibold">{item.institutionName}</h3>
              <p className="mt-2 text-white/70">{item.courseName}</p>
              <p className="mt-2 text-sm text-white/60">{item.from} - {item.to}</p>
              <p className="mt-2 text-sm text-white/70">{item.description}</p>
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