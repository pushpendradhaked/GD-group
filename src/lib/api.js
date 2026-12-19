const API_BASE = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

export function resolveMediaUrl(path) {
    if (!path) return "";
    if (/^https?:\/\//i.test(path)) return path;
    if (API_BASE && path.startsWith("/storage/")) {
        return `${API_BASE}${path}`;
    }
    return path;
}

export async function apiRequest(path, options = {}) {
    const url = `${API_BASE}${path}`;
    const headers = {
        Accept: "application/json",
        ...(options.body ? { "Content-Type": "application/json" } : {}),
        ...(options.headers || {}),
    };

    const response = await fetch(url, {
        ...options,
        headers,
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        const error = new Error(data.message || `Request failed with status ${response.status}`);
        error.status = response.status;
        error.errors = data.errors || {};
        throw error;
    }

    return data;
}

export function fetchSiteData(signal) {
    return apiRequest("/api/site-data", { signal, cache: "no-store" });
}

export function fetchProjects({ category = "all", search = "" } = {}) {
    const params = new URLSearchParams();
    if (category && category !== "all") params.set("category", category);
    if (search.trim()) params.set("search", search.trim());
    const qs = params.toString();
    return apiRequest(`/api/projects${qs ? `?${qs}` : ""}`);
}

export function fetchGallery({ category = "all", search = "" } = {}) {
    const params = new URLSearchParams();
    if (category && category !== "all") params.set("category", category);
    if (search.trim()) params.set("search", search.trim());
    const qs = params.toString();
    return apiRequest(`/api/gallery${qs ? `?${qs}` : ""}`);
}

export function submitEnquiry(payload) {
    return apiRequest("/api/enquiries", {
        method: "POST",
        body: JSON.stringify(payload),
    });
}

export function submitSiteVisit(payload) {
    return apiRequest("/api/site-visits", {
        method: "POST",
        body: JSON.stringify(payload),
    });
}

export function submitBuyerLead(payload) {
    return apiRequest("/api/buyer-leads", {
        method: "POST",
        body: JSON.stringify(payload),
    });
}
