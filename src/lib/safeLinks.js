const DEFAULT_BROCHURE = "/Girisha-Dham-Group-Brochure.pdf";
const TRUSTED_BROCHURE_HOSTS = new Set(
    (import.meta.env.VITE_TRUSTED_BROCHURE_HOSTS || "")
        .split(",")
        .map((host) => host.trim().toLowerCase())
        .filter(Boolean),
);

export function safeSocialUrl(value, fallback) {
    try {
        const url = new URL(value);
        return url.protocol === "https:" && !url.username && !url.password ? url.href : fallback;
    } catch {
        return fallback;
    }
}

export function safeBrochureUrl(value) {
    if (value === DEFAULT_BROCHURE || /^\/storage\/uploads\/brochures\/[A-Za-z0-9._-]+\.pdf$/.test(value || "")) {
        return value;
    }

    try {
        const url = new URL(value);
        const trustedHosts = new Set([...TRUSTED_BROCHURE_HOSTS, globalThis.location?.hostname?.toLowerCase()].filter(Boolean));
        if (url.protocol === "https:" && !url.username && !url.password && !url.port
            && url.pathname.endsWith(".pdf") && trustedHosts.has(url.hostname.toLowerCase())) {
            return url.href;
        }
    } catch {
        // Fall back to the bundled brochure for legacy invalid settings.
    }

    return DEFAULT_BROCHURE;
}

export function safeWhatsappUrl(value, message = "", fallback = "917023563094") {
    const raw = String(value ?? "").trim();
    const digits = /^[+\d\s().-]+$/.test(raw) ? raw.replace(/\D/g, "") : "";
    const safeNumber = /^[1-9]\d{9,14}$/.test(digits) ? digits : fallback;
    const query = message ? `?text=${encodeURIComponent(message)}` : "";
    return `https://wa.me/${safeNumber}${query}`;
}
