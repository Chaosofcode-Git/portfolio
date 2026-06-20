"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/navbar/navbar";

type Certificate = {
  _id?: string;
  organizationName: string;
  certificateName: string;
  credentialLink: string;
  journalNote: string;
  proofImageUrl: string;
};

export default function CertificatesPage() {
  const [items, setItems] = useState<Certificate[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    organizationName: "",
    certificateName: "",
    credentialLink: "",
    journalNote: "",
    proofImageUrl: ""
  });

  const loadItems = async () => {
    const res = await fetch("/api/certificates", { cache: "no-store" });
    const data = await res.json();
    setItems(Array.isArray(data) ? data : []);
  };

  useEffect(() => {
    loadItems();
  }, []);

  const resetForm = () => {
    setForm({ organizationName: "", certificateName: "", credentialLink: "", journalNote: "", proofImageUrl: "" });
    setEditingId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/certificates", {
      method: editingId ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingId ? { id: editingId, ...form } : form)
    });
    if (res.ok) {
      await loadItems();
      resetForm();
    }
  };

  const handleEdit = (item: Certificate) => {
    setEditingId(item._id || null);
    setForm({
      organizationName: item.organizationName,
      certificateName: item.certificateName,
      credentialLink: item.credentialLink,
      journalNote: item.journalNote,
      proofImageUrl: item.proofImageUrl
    });
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    await fetch("/api/certificates", {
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
        <h1 className="text-3xl font-bold">Certificates</h1>

        <form onSubmit={handleSubmit} className="mt-8 grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-6">
          <input className="rounded-xl bg-black/30 px-4 py-3" placeholder="Organization name" value={form.organizationName} onChange={(e) => setForm({ ...form, organizationName: e.target.value })} />
          <input className="rounded-xl bg-black/30 px-4 py-3" placeholder="Certificate name" value={form.certificateName} onChange={(e) => setForm({ ...form, certificateName: e.target.value })} />
          <input className="rounded-xl bg-black/30 px-4 py-3" placeholder="Credential link" value={form.credentialLink} onChange={(e) => setForm({ ...form, credentialLink: e.target.value })} />
          <textarea className="rounded-xl bg-black/30 px-4 py-3" placeholder="Journal note" value={form.journalNote} onChange={(e) => setForm({ ...form, journalNote: e.target.value })} />
          <input className="rounded-xl bg-black/30 px-4 py-3" placeholder="Proof image URL" value={form.proofImageUrl} onChange={(e) => setForm({ ...form, proofImageUrl: e.target.value })} />
          <div className="flex gap-3">
            <button type="submit" className="rounded-full bg-white px-5 py-3 text-black">{editingId ? "Update" : "Add"} Certificate</button>
            {editingId && <button type="button" onClick={resetForm} className="rounded-full border border-white/20 px-5 py-3">Cancel</button>}
          </div>
        </form>

        <div className="mt-8 grid gap-4">
          {items.map((item) => (
            <div key={item._id} className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <h3 className="text-xl font-semibold">{item.certificateName}</h3>
              <p className="mt-2 text-white/70">{item.organizationName}</p>
              <a href={item.credentialLink} target="_blank" rel="noreferrer" className="mt-2 block text-blue-300">
                Credential Link
              </a>
              <p className="mt-2 text-sm text-white/70">{item.journalNote}</p>
              {item.proofImageUrl ? (
                <a href={item.proofImageUrl} target="_blank" rel="noreferrer" className="mt-2 block text-blue-300">
                  View Proof
                </a>
              ) : null}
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