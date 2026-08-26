import { API_BASE } from "../config";
import { apiFetch } from "./apiClient";

export async function listForms() {
    const res = await apiFetch(`${API_BASE}/forms`);
    if (!res.ok) throw new Error(`Impossible de charger les formulaires (${res.status})`);
    return res.json();
}

export async function deleteForm(id) {
    const res = await apiFetch(`${API_BASE}/forms/id/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error(`Impossible de supprimer le formulaire (${res.status})`);
}
