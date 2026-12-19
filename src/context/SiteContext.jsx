import { useEffect, useState } from "react";
import { fetchSiteData } from "../lib/api";
import { SiteContext, defaultSettings } from "./useSiteData";

export function SiteProvider({ children }) {
    const [siteState, setSiteState] = useState({
        settings: defaultSettings,
        categories: [],
        amenities: [],
        testimonials: [],
        loading: true,
    });

    useEffect(() => {
        let pending;
        async function refresh() {
            if (document.hidden) return;
            pending?.abort();
            const controller = new AbortController();
            pending = controller;
            try {
                const data = await fetchSiteData(controller.signal);
                if (controller.signal.aborted || !data.settings) return;
                setSiteState({
                    settings: { ...defaultSettings, ...data.settings },
                    categories: Array.isArray(data.categories) ? data.categories : [],
                    amenities: Array.isArray(data.amenities) ? data.amenities : [],
                    testimonials: Array.isArray(data.testimonials) ? data.testimonials : [],
                    loading: false,
                });
            } catch {
                if (!controller.signal.aborted) setSiteState(prev => ({ ...prev, loading: false }));
            }
        }
        refresh();
        window.addEventListener("focus", refresh);
        document.addEventListener("visibilitychange", refresh);
        return () => {
            pending?.abort();
            window.removeEventListener("focus", refresh);
            document.removeEventListener("visibilitychange", refresh);
        };
    }, []);

    return <SiteContext.Provider value={siteState}>{children}</SiteContext.Provider>;
}
