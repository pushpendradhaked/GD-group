import { Mail, Phone } from "lucide-react";
import { useSiteData } from "../context/useSiteData";
import { safeWhatsappUrl } from "../lib/safeLinks";

export default function WhatsAppButton() {
    const { settings } = useSiteData();
    return (
        <aside
            aria-label="Quick Contact & Support"
            className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-2.5 sm:gap-3 pointer-events-auto"
        >
            {/* 1. Phone Call Button */}
            <div className="group relative flex items-center gap-2">
                {/* Tooltip Pill */}
                <span className="pointer-events-none hidden sm:inline-flex items-center rounded-full border border-slate-200/90 bg-white/95 px-3 py-1.5 text-xs font-bold text-slate-800 shadow-md backdrop-blur-md opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap">
                    Call: {settings.phone_display}
                </span>

                <a
                    href={`tel:${settings.phone_raw}`}
                    aria-label="Call Girisha Dham Group"
                    className="flex size-11 sm:size-12 items-center justify-center rounded-full bg-[#c98b08] text-white shadow-[0_4px_18px_rgba(201,139,8,0.45)] transition-all duration-300 hover:scale-110 hover:bg-[#b07907] hover:shadow-[0_6px_24px_rgba(201,139,8,0.65)] cursor-pointer"
                >
                    <Phone size={20} className="transition-transform duration-300 group-hover:scale-110" />
                </a>
            </div>

            {/* 2. WhatsApp Button */}
            <div className="group relative flex items-center gap-2">
                {/* Tooltip Pill */}
                <span className="pointer-events-none hidden sm:inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/95 px-3.5 py-1.5 text-xs font-bold text-slate-800 shadow-md backdrop-blur-md opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap">
                    <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                    {"Chat on WhatsApp"}
                </span>

                <a
                    href={safeWhatsappUrl(settings.whatsapp_number, "Hello Girisha Dham Group, I am interested in your projects.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Contact Girisha Dham Group on WhatsApp"
                    className="relative flex size-12 sm:size-13.5 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_4px_24px_rgba(37,211,102,0.55)] transition-all duration-300 hover:scale-110 hover:shadow-[0_6px_30px_rgba(37,211,102,0.75)] cursor-pointer"
                >
                    {/* Subtle Ripple Ping animation */}
                    <span className="absolute -inset-1 rounded-full bg-[#25D366]/40 animate-ping opacity-60 pointer-events-none" />

                    {/* Authentic WhatsApp SVG */}
                    <svg
                        className="relative size-7 sm:size-8 transition-transform duration-300 group-hover:scale-110"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                    >
                        <path
                            d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2Z"
                            fill="#FFFFFF"
                        />
                        <path
                            d="M17.47 14.38C17.17 14.23 15.71 13.51 15.44 13.41C15.17 13.31 14.97 13.26 14.77 13.56C14.57 13.86 14 14.53 13.83 14.73C13.66 14.93 13.49 14.95 13.19 14.8C12.89 14.65 11.93 14.34 10.8 13.33C9.92 12.54 9.32 11.57 9.15 11.27C8.98 10.97 9.13 10.81 9.28 10.66C9.41 10.53 9.57 10.32 9.72 10.15C9.87 9.98 9.92 9.86 10.02 9.66C10.12 9.46 10.07 9.29 10 9.14C9.92 8.99 9.33 7.53 9.08 6.94C8.84 6.36 8.59 6.44 8.41 6.43C8.24 6.42 8.04 6.42 7.84 6.42C7.64 6.42 7.32 6.49 7.05 6.79C6.78 7.09 6 7.81 6 9.27C6 10.73 7.06 12.14 7.21 12.34C7.36 12.54 9.31 15.54 12.29 16.83C13 17.14 13.55 17.32 13.98 17.46C14.69 17.69 15.34 17.66 15.85 17.58C16.42 17.5 17.61 16.87 17.86 16.17C18.11 15.48 18.11 14.88 18.03 14.76C17.96 14.64 17.76 14.56 17.47 14.38Z"
                            fill="#25D366"
                        />
                    </svg>
                </a>
            </div>

            {/* 3. Mail Button */}
            <div className="group relative flex items-center gap-2">
                {/* Tooltip Pill */}
                <span className="pointer-events-none hidden sm:inline-flex items-center rounded-full border border-slate-200/90 bg-white/95 px-3 py-1.5 text-xs font-bold text-slate-800 shadow-md backdrop-blur-md opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap">
                    {settings.email}
                </span>

                <a
                    href={`mailto:${settings.email}`}
                    aria-label="Send Email to Girisha Dham Group"
                    className="flex size-11 sm:size-12 items-center justify-center rounded-full bg-[#092a72] text-white shadow-[0_4px_18px_rgba(9,42,114,0.45)] transition-all duration-300 hover:scale-110 hover:bg-[#061e52] hover:shadow-[0_6px_24px_rgba(9,42,114,0.65)] cursor-pointer"
                >
                    <Mail size={20} className="transition-transform duration-300 group-hover:scale-110" />
                </a>
            </div>
        </aside>
    );
}
