"use client";
import React, { useState } from "react";
import { buyerCreate } from "@/lib/validators/buyer";
import { z } from "zod";
import { useRouter } from "next/navigation";

export default function CreateBuyer() {
  const router = useRouter();
  const [form, setForm] = useState({
    fullName: "", email: "", phone: "", city: "Chandigarh", propertyType: "Apartment",
    bhk: "1", purpose: "Buy", budgetMin: "", budgetMax: "", timeline: "0-3m", source: "Website", notes: "", tags: ""
  });
  const [error, setError] = useState<string | null>(null);
  const onChange = (k:any, v:any) => setForm({...form, [k]: v});

  const submit = async (e:any) => {
    e.preventDefault();
    setError(null);
    // basic parse attempt using zod: client-side
    try {
      const parsed = (buyerCreate as any).parse({
        fullName: form.fullName,
        email: form.email || undefined,
        phone: form.phone,
        city: form.city,
        propertyType: form.propertyType,
        bhk: form.propertyType === "Apartment" || form.propertyType === "Villa" ? form.bhk : undefined,
        purpose: form.purpose,
        budgetMin: form.budgetMin ? Number(form.budgetMin) : undefined,
        budgetMax: form.budgetMax ? Number(form.budgetMax) : undefined,
        timeline: form.timeline,
        source: form.source,
        notes: form.notes || undefined,
        tags: form.tags ? form.tags.split(",").map(t=>t.trim()).filter(Boolean) : undefined
      });
      const res = await fetch("/api/buyers", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed) });
      if (!res.ok) {
        const json = await res.json();
        setError(JSON.stringify(json));
        return;
      }
      const data = await res.json();
      router.push(`/buyers/${data.id}`);
    } catch (err:any) {
      setError(String(err?.message || err));
    }
  };

  return (
    <main style={{ padding: 20 }}>
      <h2>Create Buyer</h2>
      <form onSubmit={submit}>
        <div><label>Full name <input value={form.fullName} onChange={e=>onChange("fullName", e.target.value)} /></label></div>
        <div><label>Email <input value={form.email} onChange={e=>onChange("email", e.target.value)} /></label></div>
        <div><label>Phone <input value={form.phone} onChange={e=>onChange("phone", e.target.value)} /></label></div>
        <div>
          <label>City
            <select value={form.city} onChange={e=>onChange("city", e.target.value)}>
              <option>Chandigarh</option><option>Mohali</option><option>Zirakpur</option><option>Panchkula</option><option>Other</option>
            </select>
          </label>
        </div>
        <div>
          <label>Property
            <select value={form.propertyType} onChange={e=>onChange("propertyType", e.target.value)}>
              <option>Apartment</option><option>Villa</option><option>Plot</option><option>Office</option><option>Retail</option>
            </select>
          </label>
        </div>
        {(form.propertyType === "Apartment" || form.propertyType === "Villa") && (
          <div>
            <label>BHK
              <select value={form.bhk} onChange={e=>onChange("bhk", e.target.value)}>
                <option>1</option><option>2</option><option>3</option><option>4</option><option>Studio</option>
              </select>
            </label>
          </div>
        )}
        <div><label>Purpose
          <select value={form.purpose} onChange={e=>onChange("purpose", e.target.value)}><option>Buy</option><option>Rent</option></select>
        </label></div>
        <div><label>Budget Min <input value={form.budgetMin} onChange={e=>onChange("budgetMin", e.target.value)} /></label></div>
        <div><label>Budget Max <input value={form.budgetMax} onChange={e=>onChange("budgetMax", e.target.value)} /></label></div>
        <div><label>Timeline
          <select value={form.timeline} onChange={e=>onChange("timeline", e.target.value)}><option>0-3m</option><option>3-6m</option><option>&gt;6m</option><option>Exploring</option></select>
        </label></div>
        <div><label>Source
          <select value={form.source} onChange={e=>onChange("source", e.target.value)}><option>Website</option><option>Referral</option><option>Walk-in</option><option>Call</option><option>Other</option></select>
        </label></div>
        <div><label>Notes <textarea value={form.notes} onChange={e=>onChange("notes", e.target.value)} /></label></div>
        <div><label>Tags (comma separated) <input value={form.tags} onChange={e=>onChange("tags", e.target.value)} /></label></div>
        <div style={{ marginTop: 10 }}>
          <button type="submit">Create</button>
        </div>
        {error && <pre role="alert" style={{ color: "red" }}>{error}</pre>}
      </form>
    </main>
  );
}
