// ── API Client for Lead Management ────────────────────────────────
const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api/leads";

export async function fetchLeads(params = {}) {
  const query = new URLSearchParams();
  if (params.search) query.set("search", params.search);
  if (params.status) query.set("status", params.status);
  if (params.source) query.set("source", params.source);

  const url = query.toString() ? `${API_BASE}?${query}` : API_BASE;
  const res = await fetch(url);
  const data = await res.json();
  if (!data.success) throw new Error(data.message || "Failed to fetch leads");
  return data.data;
}

export async function createLead(lead) {
  const res = await fetch(API_BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lead),
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.errors?.join(", ") || data.message || "Failed to create lead");
  return data.data;
}

export async function updateLeadStatus(id, status) {
  const res = await fetch(`${API_BASE}/${id}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.errors?.join(", ") || data.message || "Failed to update status");
  return data.data;
}

export async function deleteLead(id) {
  const res = await fetch(`${API_BASE}/${id}`, { method: "DELETE" });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || "Failed to delete lead");
  return data;
}

export async function fetchStats() {
  const res = await fetch(`${API_BASE}/stats`);
  const data = await res.json();
  if (!data.success) throw new Error(data.message || "Failed to fetch stats");
  return data.data;
}
