import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { ArrowRight, Menu, MessageSquare, Phone, X } from "lucide-react";
import { useSiteData } from "../context/useSiteData";

const links = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Our Projects", path: "/projects" },
    { name: "Photo Gallery", path: "/photo-gallery" },
    { name: "Contact Us", path: "/contact" },
];

export default function Navbar() {
    const { settings } = useSiteData();
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const toggle = useRef(null);

    // Scroll hone par navbar shadow update
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 15);
        };
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        if (!open) return;
        const desktop = window.matchMedia("(min-width: 64rem)");
        const close = () => setOpen(false);
        const onKey = (event) => {
            if (event.key === "Escape") {
                close();
                toggle.current?.focus();
            }
        };
        const overflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        desktop.addEventListener("change", close);
        window.addEventListener("popstate", close);
        window.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = overflow;
            desktop.removeEventListener("change", close);
            window.removeEventListener("popstate", close);
            window.removeEventListener("keydown", onKey);
        };
    }, [open]);

    const closeMenu = () => setOpen(false);
    return (
        <header className={`site-masthead fixed inset-x-0 top-0 z-50 text-white transition-shadow ${scrolled ? "shadow-xl" : "shadow-sm"}`}>
            <div className="flex h-20 items-center justify-between gap-2 pl-3 pr-2 min-[360px]:pl-4 min-[360px]:pr-4 sm:pl-5 sm:pr-6">
                <NavLink to="/" onClick={closeMenu} aria-label="Girisha Dham Group Home"
                    className="nav-emblem relative isolate flex h-full shrink-0 items-center gap-0.5 pr-5 sm:gap-1 sm:pr-8">
                    <img src="/images/gd-rera.svg" alt="" className="size-14 min-[400px]:size-[72px] object-contain" />
                    <span className="text-xs font-extrabold leading-tight tracking-tight text-[#041e4a] min-[360px]:text-sm sm:text-lg">
                        Girisha Dham <span className="brand-group">Group</span>
                    </span>
                </NavLink>
                <nav aria-label="Main navigation" className="hidden items-center gap-4 lg:ml-14 lg:flex xl:ml-20 xl:gap-6">
                    {links.map(link => (
                        <NavLink key={link.path} to={link.path} end={link.path === "/"}
                            className="nav-section relative isolate whitespace-nowrap py-3 text-sm font-semibold transition-colors hover:text-amber-300">
                            {link.name}
                        </NavLink>
                    ))}
                </nav>
                <div className="flex shrink-0 items-center gap-1 min-[360px]:gap-2 sm:gap-3">
                    <a href={`tel:${settings.phone_raw}`} aria-label={`Call ${settings.phone_display}`}
                        className="flex items-center gap-2 rounded-full text-sm font-semibold hover:text-amber-300">
                        <span className="grid size-9 place-items-center rounded-full border border-amber-200/40 bg-white/5 text-amber-200 transition-colors hover:bg-white/15"><Phone size={17} /></span>
                        <span className="hidden whitespace-nowrap xl:block"><span className="block text-[10px] uppercase tracking-[0.16em] text-amber-200">Call us</span>{settings.phone_display}</span>
                    </a>
                    <NavLink to="/contact" onClick={closeMenu}
                        aria-label="Enquire Now" className="nav-enquire group flex items-center gap-2 whitespace-nowrap rounded-lg p-2.5 min-[460px]:p-3 text-xs font-extrabold text-[#041e4a] hover:brightness-105 sm:px-4 sm:text-sm">
                        <MessageSquare className="min-[460px]:hidden" size={18} />
                        <span className="hidden min-[460px]:inline">Enquire Now</span>
                        <ArrowRight className="hidden transition-transform group-hover:translate-x-1 sm:block" size={16} />
                    </NavLink>
                    <button ref={toggle} type="button" onClick={() => setOpen(!open)}
                        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
                        aria-controls="mobile-navigation" aria-expanded={open}
                        className="grid size-9 place-items-center rounded-lg border border-white/20 hover:bg-white/10 lg:hidden">
                        {open ? <X /> : <Menu />}
                    </button>
                </div>
            </div>
            {open && <div aria-hidden="true" className="absolute inset-x-0 top-full h-dvh bg-slate-950/40 lg:hidden" onClick={closeMenu} />}
            <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!open}
                className="absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-amber-300/40 bg-[#041e4a] px-4 py-4 shadow-xl lg:hidden">
                {links.map(link => (
                    <NavLink key={link.path} to={link.path} end={link.path === "/"} onClick={closeMenu}
                        className="flex items-center justify-between border-l-2 border-transparent px-4 py-3.5 font-semibold aria-[current=page]:border-amber-300 aria-[current=page]:bg-white/10 aria-[current=page]:text-amber-200">
                        {link.name}<ArrowRight size={16} />
                    </NavLink>
                ))}
                <a href={`tel:${settings.phone_raw}`} className="mt-5 flex items-center gap-3 font-semibold text-amber-200">
                    <Phone size={17} />{settings.phone_display}
                </a>
            </nav>
        </header>
    );
}
