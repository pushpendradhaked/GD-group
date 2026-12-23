import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import { useSiteData } from "../context/useSiteData";
import { safeSocialUrl } from "../lib/safeLinks";

const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Our Projects", path: "/projects" },
    { name: "Amenities", path: "/amenities" },
    { name: "Contact Us", path: "/contact" },
];

export default function Footer() {
    const { settings } = useSiteData();
    return (
        <footer id="contact" className="bg-[#041e4a] text-white w-full max-w-full overflow-hidden scroll-mt-20">
            <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
                {/* Column 1: Brand & RERA */}
                <div>
                    <Link
                        to="/"
                        className="inline-block rounded-2xl bg-white p-3 shadow-md transition-transform hover:scale-103"
                    >
                        <img
                            src="/images/gd-rera.svg"
                            alt="Girisha Dham Group"
                            className="h-28 w-auto object-contain"
                        />
                    </Link>

                    <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-amber-400/30 bg-amber-400/10 px-3 py-1.5">
                        <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="font-mono text-xs font-bold text-amber-300">
                            RERA: {settings.rera_number}
                        </span>
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-blue-200/80 max-w-xs">
                        Girisha Dham Group &mdash; A Bond of Trust. Turning land into a brighter tomorrow with quality, modern amenities, and complete transparency.
                    </p>
                </div>

                {/* Column 2: Quick Links */}
                <div>
                    <h3 className="mb-4 text-base font-bold text-white uppercase tracking-wider">
                        Quick Links
                    </h3>

                    <div className="space-y-2.5 text-sm text-blue-100">
                        {quickLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className="block transition hover:text-amber-400 hover:translate-x-1"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Column 3: Contact Us */}
                <div>
                    <h3 className="mb-4 text-base font-bold text-white uppercase tracking-wider">
                        Contact Us
                    </h3>

                    <div className="space-y-3.5 text-sm text-blue-100">
                        <a
                            href={`tel:${settings.phone_raw}`}
                            className="flex items-center gap-3 transition hover:text-amber-400 group"
                        >
                            <div className="grid size-8 place-items-center rounded-lg bg-white/10 text-amber-400 group-hover:bg-amber-400 group-hover:text-[#041e4a] transition">
                                <Phone size={15} />
                            </div>
                            <span className="font-semibold">{settings.phone_display}</span>
                        </a>

                        <a
                            href={`mailto:${settings.email}`}
                            className="flex items-center gap-3 transition hover:text-amber-400 group"
                        >
                            <div className="grid size-8 place-items-center rounded-lg bg-white/10 text-amber-400 group-hover:bg-amber-400 group-hover:text-[#041e4a] transition">
                                <Mail size={15} />
                            </div>
                            <span>{settings.email}</span>
                        </a>

                        <a
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.office_address || "B-181 Vidhan Sabha Nagar, 200 Ft Rd, Patrakar Colony, Mansarovar, Jaipur, Rajasthan 302020")}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-start gap-3 transition hover:text-amber-400 group"
                        >
                            <div className="grid size-8 shrink-0 place-items-center rounded-lg bg-white/10 text-amber-400 group-hover:bg-amber-400 group-hover:text-[#041e4a] transition">
                                <MapPin size={15} />
                            </div>
                            <span className="mt-1 leading-snug">{settings.office_address}</span>
                        </a>
                    </div>
                </div>

                {/* Column 4: Follow Us & CTA */}
                <div>
                    <h3 className="mb-4 text-base font-bold text-white uppercase tracking-wider">
                        Follow Us
                    </h3>

                    {/* Social Media Circular Buttons */}
                    <div className="flex items-center gap-2.5">
                        <a
                            href={safeSocialUrl(settings.social_facebook, "https://facebook.com")}
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Facebook"
                            className="grid size-9 place-items-center rounded-full bg-[#1877F2] text-white transition hover:scale-110 shadow-sm"
                        >
                            <svg aria-hidden="true" className="size-4 fill-white" viewBox="0 0 24 24">
                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                            </svg>
                        </a>

                        <a
                            href={safeSocialUrl(settings.social_instagram, "https://instagram.com")}
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Instagram"
                            className="grid size-9 place-items-center rounded-full bg-linear-to-tr from-amber-500 via-rose-500 to-purple-600 text-white transition hover:scale-110 shadow-sm"
                        >
                            <svg aria-hidden="true" className="size-4 fill-white" viewBox="0 0 24 24">
                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                            </svg>
                        </a>

                        <a
                            href={safeSocialUrl(settings.social_youtube, "https://youtube.com")}
                            target="_blank"
                            rel="noreferrer"
                            aria-label="YouTube"
                            className="grid size-9 place-items-center rounded-full bg-[#FF0000] text-white transition hover:scale-110 shadow-sm"
                        >
                            <svg aria-hidden="true" className="size-4 fill-white" viewBox="0 0 24 24">
                                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                            </svg>
                        </a>

                        <a
                            href={safeSocialUrl(settings.social_linkedin, "https://linkedin.com")}
                            target="_blank"
                            rel="noreferrer"
                            aria-label="LinkedIn"
                            className="grid size-9 place-items-center rounded-full bg-[#0A66C2] text-white transition hover:scale-110 shadow-sm"
                        >
                            <svg aria-hidden="true" className="size-4 fill-white" viewBox="0 0 24 24">
                                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                            </svg>
                        </a>
                    </div>

                    <div className="mt-7">
                        <div className="inline-block rounded-2xl border border-amber-300/35 bg-white px-3 py-1.5 shadow-md">
                            <img
                                src="/images/original/esdc-group-logo.png?v=2"
                                alt="ESDC Tech"
                                className="h-16 w-auto object-contain sm:h-18"
                                loading="lazy"
                            />
                        </div>
                        <p className="mt-3 text-[11px] font-extrabold uppercase tracking-[0.18em] text-amber-300">
                            Technology &amp; Digital Partner
                        </p>
                        <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-blue-200/80">
                            ESDC Tech &mdash; Crafting modern web platforms, scalable software, and smart digital experiences.
                        </p>
                    </div>
                </div>
            </div>

            {/* Bottom Copyright Bar - Centered */}
            <div className="border-t border-white/10 bg-[#021029] py-5">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-1.5 px-5 text-center text-xs text-blue-200/80">
                    <p className="font-semibold text-white/95 text-sm sm:text-base">
                        &copy; 2026 Girisha Dham Group. All Rights Reserved.
                    </p>
                    <p className="text-blue-200/60 text-xs">
                        A Bond of Trust | Designed for a Better Tomorrow
                    </p>
                </div>
            </div>
        </footer>
    );
}
