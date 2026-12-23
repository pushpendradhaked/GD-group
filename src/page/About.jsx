import { websiteCounters } from "../lib/websiteCounters";
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useSiteData } from "../context/useSiteData";
import { resolveMediaUrl } from "../lib/api";
import {
    ArrowRight,
    Award,
    BadgeCheck,
    CheckCircle2,
    Compass,
    FileCheck2,
    HeartHandshake,
    Landmark,
    MapPin,
    MessageSquare,
    Milestone,
    Phone,
    ShieldCheck,
    Sparkles,
    Target,
    TrendingUp,
} from "lucide-react";

const STAT_META = {
    stat_years_experience: { code: "01", icon: Award },
    stat_happy_customers: { code: "02", icon: HeartHandshake },
    stat_ongoing_projects: { code: "03", icon: Landmark },
    stat_legal_transparency: { code: "04", icon: ShieldCheck },
};

function AnimatedStat({ target, suffix = "+", label, sub, code = "01", icon: StatIcon = Sparkles, duration = 1600 }) {
    const [count, setCount] = useState(0);
    const [hasStarted, setHasStarted] = useState(false);
    const [replayTrigger, setReplayTrigger] = useState(0);
    const elementRef = useRef(null);

    // Trigger animation when scrolled into view
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setHasStarted(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.15 }
        );

        if (elementRef.current) {
            observer.observe(elementRef.current);
        }

        return () => observer.disconnect();
    }, []);

    // Run counting animation
    useEffect(() => {
        if (!hasStarted) return;
        let startTime = null;
        let animationFrame;

        const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(easeOut * target));

            if (progress < 1) {
                animationFrame = requestAnimationFrame(animate);
            } else {
                setCount(target);
            }
        };

        animationFrame = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationFrame);
    }, [hasStarted, target, duration, replayTrigger]);

    const handleReplay = () => {
        setHasStarted(true);
        setReplayTrigger((prev) => prev + 1);
    };

    return (
        <button
            ref={elementRef}
            type="button"
            onClick={handleReplay}
            title="Click to replay animation"
            className="group relative flex size-full min-w-0 cursor-pointer items-center gap-2.5 bg-linear-to-b from-[#fffdf8] to-white px-3 py-2.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#c98b08] motion-safe:transition-colors motion-safe:duration-200 hover:from-[#fff6e3] hover:to-white sm:gap-3.5 sm:px-5 sm:py-3.5"
        >
            {/* Sapphire-Gold Architectural Icon Medallion */}
            <span className="grid size-9 shrink-0 place-items-center rounded-[11px_3px_11px_3px] bg-linear-to-br from-[#02122e] to-[#092a72] text-[#f2ce85] shadow-xs motion-safe:transition-all motion-safe:duration-300 group-hover:scale-105 group-hover:from-[#c98b08] group-hover:to-[#b07907] group-hover:text-white sm:size-11">
                <StatIcon size={18} strokeWidth={2} aria-hidden="true" />
            </span>

            {/* Side-by-Side Metric Stack */}
            <span className="min-w-0 flex-1">
                <span className="flex items-baseline justify-between gap-1.5">
                    <span className="font-heading text-xl font-black leading-none tracking-tight text-[#092a72] sm:text-2xl lg:text-3xl">
                        {count}
                        <span className="text-[#c98b08]">{suffix}</span>
                    </span>
                    <span className="font-mono text-[10px] font-bold tracking-widest text-amber-700/45 motion-safe:transition-colors group-hover:text-[#c98b08]">
                        {code}
                    </span>
                </span>
                <span className="mt-1 block truncate text-[10px] font-extrabold uppercase tracking-wider text-[#b07405] leading-tight sm:text-[11px]">
                    {label}
                </span>
                {sub && (
                    <span className="mt-0.5 block truncate text-[10px] font-medium text-slate-500 leading-tight sm:text-[11px]">
                        {sub}
                    </span>
                )}
            </span>

            {/* Zero-Height Bottom Hover Gold Accent */}
            <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 bottom-0 h-0.5 origin-left scale-x-0 bg-linear-to-r from-[#c98b08] to-amber-300 motion-safe:transition-transform motion-safe:duration-300 group-hover:scale-x-100"
            />
        </button>
    );
}

export default function About() {
    const { settings } = useSiteData();
    const stats = websiteCounters(settings);
    const [years, customers, ongoingProjects, transparency] = stats;
    const counterText = stat => `${stat.target}${stat.suffix} ${stat.label}`;

    const galleryViews = [
        {
            id: "villa",
            code: "01",
            label: "Signature Villas",
            subtitle: "Thoughtfully planned gated residences",
            image: "/images/hero-villa.jpg",
            alt: "Girisha Dham Group Signature Luxury Villas",
        },
        {
            id: "gate",
            code: "02",
            label: "Grand Gateways",
            subtitle: "24/7 CCTV secured township entrances",
            image: resolveMediaUrl(settings.about_gate_image || "/images/about-gate.jpg?v=3"),
            alt: "Girisha Dham Grand Entrance Gate",
        },
        {
            id: "plots",
            code: "03",
            label: "Planned Townships",
            subtitle: "Wide roads & clear-title investments",
            image: "/images/plots.jpg?v=3",
            alt: "Planned Residential Plots by Girisha Dham",
        },
    ];

    const [selectedView, setSelectedView] = useState(0);
    const [isDeckPaused, setIsDeckPaused] = useState(false);

    useEffect(() => {
        if (isDeckPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const timer = setInterval(() => {
            setSelectedView((prev) => (prev + 1) % 3);
        }, 4500);
        return () => clearInterval(timer);
    }, [isDeckPaused]);

    const cycleNextView = () => setSelectedView((prev) => (prev + 1) % 3);

    return (
        <div className="bg-white text-slate-800 antialiased selection:bg-[#c98b08] selection:text-white">
            {/* Full-Bleed Atmospheric Villa Backdrop & 3D Layered Showcase Deck Hero */}
            <section
                aria-label="About Girisha Dham Group"
                className="relative overflow-hidden border-t border-[#f2ce85]/20 bg-[#020e24] pt-10 pb-18 text-white sm:pt-12 sm:pb-20 lg:pt-13 lg:pb-22"
            >
                {/* Section Background Image with Balanced Royal Sapphire Scrim */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="/images/hero-villa.jpg"
                        alt=""
                        aria-hidden="true"
                        className="size-full object-cover object-center opacity-45 brightness-105"
                    />
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-linear-to-r from-[#020e24]/92 via-[#042052]/72 to-[#02122e]/82"
                    />
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#020e24]/88 via-transparent to-[#020e24]/40"
                    />
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-20 right-[8%] size-96 rounded-full bg-[#c98b08]/18 blur-3xl"
                    />
                </div>

                <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-8 px-5 lg:grid-cols-12 lg:gap-12">
                    {/* Left Column: Clean Corporate Narrative, Dual CTAs & Legal Trust Metadata */}
                    <div className="min-w-0 lg:col-span-6">
                        <p className="inline-flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#f2ce85] sm:text-xs">
                            <span>About Us</span>
                            <span aria-hidden="true" className="h-px w-8 bg-linear-to-r from-[#f2ce85] to-transparent" />
                            <span className="text-amber-200/90">A Bond of Trust</span>
                        </p>

                        <h1 className="mt-3 font-heading text-3xl font-black uppercase leading-[1.06] tracking-tight text-white drop-shadow-[0_4px_14px_rgba(0,0,0,0.65)] sm:text-5xl">
                            Girisha Dham{" "}
                            <span className="text-[#f2ce85]">Group</span>
                        </h1>

                        <p className="mt-2.5 font-serif text-lg font-medium italic text-amber-200 sm:text-xl">
                            Turning Land into a Brighter Tomorrow
                        </p>

                        <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-blue-100/95 sm:text-base">
                            Delivering JDA &amp; RERA-approved residential townships, signature villas, and high-trust real estate investments across Jaipur, Rajasthan.
                        </p>

                        {/* Action Buttons */}
                        <div className="mt-6 flex flex-wrap items-center gap-3">
                            <Link
                                to="/projects"
                                className="group inline-flex items-center gap-2 rounded-xl bg-[#c98b08] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-lg shadow-amber-950/30 motion-safe:transition hover:bg-[#b57b06] sm:text-sm"
                            >
                                <span>Explore Projects</span>
                                <ArrowRight size={16} className="motion-safe:transition-transform group-hover:translate-x-1" aria-hidden="true" />
                            </Link>

                            <Link
                                to="/contact"
                                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-[#041e4a]/60 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-xs motion-safe:transition hover:border-[#f2ce85] hover:bg-white/15 sm:text-sm"
                            >
                                <span>Book Site Visit</span>
                            </Link>
                        </div>

                        {/* Minimal Hairline Trust Bar */}
                        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/15 pt-4 text-xs font-semibold text-blue-100/95 sm:text-sm">
                            <span className="inline-flex items-center gap-1.5">
                                <ShieldCheck size={15} className="shrink-0 text-[#f2ce85]" aria-hidden="true" />
                                <span>RERA: {settings.rera_number}</span>
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <Sparkles size={15} className="shrink-0 text-[#f2ce85]" aria-hidden="true" />
                                <span>{counterText(transparency)}</span>
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <HeartHandshake size={15} className="shrink-0 text-[#f2ce85]" aria-hidden="true" />
                                <span>{counterText(customers)}</span>
                            </span>
                        </div>
                    </div>

                    {/* Right Column: 3D Layered Architectural Photo Stack */}
                    <div
                        className="relative lg:col-span-6"
                        onMouseEnter={() => setIsDeckPaused(true)}
                        onMouseLeave={() => setIsDeckPaused(false)}
                    >
                        <div className="relative h-68 sm:h-76 lg:h-84">
                            {/* Floating Experience Plaque in Upper-Left Corner Pocket */}
                            <div className="pointer-events-none absolute top-0 left-0 z-40 inline-flex items-center gap-2 rounded-xl border border-[#f2ce85]/55 bg-[#02122e]/95 px-3.5 py-1.5 shadow-xl backdrop-blur-md">
                                <span className="font-heading text-xs font-black text-[#f2ce85] sm:text-sm">
                                    {years.target}{years.suffix}
                                </span>
                                <span className="text-[10px] font-extrabold uppercase tracking-wider text-white/95">
                                    {years.label}
                                </span>
                            </div>

                            {/* 3 Staggered Depth Cards */}
                            {galleryViews.map((view, idx) => {
                                const offset = (idx - selectedView + 3) % 3;
                                let layerClasses = "top-0 right-0 bottom-6 left-10 z-10 border-white/25 opacity-60 hover:opacity-90 sm:bottom-7 sm:left-14";
                                if (offset === 0) {
                                    layerClasses = "top-6 right-10 bottom-0 left-0 z-30 border-[#f2ce85]/80 opacity-100 shadow-[0_24px_48px_-12px_rgba(1,8,22,0.92)] sm:top-7 sm:right-14";
                                } else if (offset === 1) {
                                    layerClasses = "top-3 right-5 bottom-3 left-5 z-20 border-[#f2ce85]/45 opacity-85 hover:opacity-100 shadow-xl sm:top-3.5 sm:right-7 sm:bottom-3.5 sm:left-7";
                                }

                                if (offset === 0) {
                                    return (
                                        <div
                                            key={view.id}
                                            className={`group absolute overflow-hidden rounded-tl-[2.25rem] rounded-tr-xl rounded-br-[2.25rem] rounded-bl-xl border-2 bg-[#041e4a] motion-safe:transition-all motion-safe:duration-500 ${layerClasses}`}
                                        >
                                            <img
                                                src={view.image}
                                                alt={view.alt}
                                                className="size-full object-cover object-center motion-safe:transition-transform motion-safe:duration-700 group-hover:scale-105"
                                            />
                                            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#021029]/90 via-transparent to-[#021029]/20" />

                                            {/* Top-Right Chamfered Index Tag */}
                                            <span className="absolute top-3 right-3 rounded-lg border border-[#f2ce85]/50 bg-[#02122e]/85 px-2.5 py-0.5 font-mono text-[11px] font-black text-[#f2ce85] backdrop-blur-md">
                                                {view.code} / 03
                                            </span>

                                            {/* Sleek Frosted Caption Dock with Circular Next Trigger */}
                                            <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-[#021029]/82 px-3.5 py-2.5 backdrop-blur-md sm:inset-x-4 sm:bottom-4 sm:px-4">
                                                <div className="min-w-0">
                                                    <p className="truncate font-heading text-xs font-black uppercase tracking-wide text-[#f2ce85] sm:text-sm">
                                                        {view.label}
                                                    </p>
                                                    <p className="truncate text-[11px] font-medium text-blue-100/90 sm:text-xs">
                                                        {view.subtitle}
                                                    </p>
                                                </div>

                                                <button
                                                    type="button"
                                                    onClick={cycleNextView}
                                                    aria-label="Next showcase highlight"
                                                    className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full border border-[#f2ce85]/60 bg-[#c98b08] text-white shadow-md motion-safe:transition hover:scale-105 hover:bg-[#e09d0b] sm:size-9"
                                                >
                                                    <ArrowRight size={15} aria-hidden="true" />
                                                </button>
                                            </div>
                                        </div>
                                    );
                                }

                                return (
                                    <button
                                        key={view.id}
                                        type="button"
                                        onClick={() => setSelectedView(idx)}
                                        aria-label={`Bring ${view.label} to front`}
                                        className={`absolute cursor-pointer overflow-hidden rounded-tl-[2.25rem] rounded-tr-xl rounded-br-[2.25rem] rounded-bl-xl border bg-[#041e4a] text-left motion-safe:transition-all motion-safe:duration-500 ${layerClasses}`}
                                    >
                                        <img src={view.image} alt="" className="size-full object-cover object-center" />
                                        <span
                                            aria-hidden="true"
                                            className="pointer-events-none absolute inset-0 bg-[#021029]/30"
                                        />
                                        <span className="absolute top-2.5 right-2.5 rounded-md border border-[#f2ce85]/45 bg-[#02122e]/85 px-2 py-0.5 font-mono text-[10px] font-black text-[#f2ce85] backdrop-blur-xs">
                                            {view.code}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Interactive Numbered Deck Selector Pills */}
                        <fieldset className="m-0 mt-3.5 min-w-0 border-0 p-0">
                            <legend className="sr-only">Select architectural highlight</legend>
                            <div className="grid grid-cols-3 gap-2">
                                {galleryViews.map((view, idx) => {
                                    const isCurrent = idx === selectedView;
                                    return (
                                        <button
                                            key={view.id}
                                            type="button"
                                            onClick={() => setSelectedView(idx)}
                                            aria-pressed={isCurrent}
                                            className={`flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-[#02122e]/75 px-3 py-2 text-left backdrop-blur-md motion-safe:transition ${
                                                isCurrent
                                                    ? "border-[#f2ce85] bg-[#082c6c]/90 text-white shadow-md"
                                                    : "text-blue-100/75 hover:border-[#f2ce85]/45 hover:bg-[#041e4a]/90"
                                            }`}
                                        >
                                            <span className={`font-mono text-[10px] font-black ${isCurrent ? "text-[#f2ce85]" : "text-amber-200/70"}`}>
                                                {view.code}
                                            </span>
                                            <span className="truncate text-[11px] font-bold sm:text-xs">
                                                {view.label}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </fieldset>
                    </div>
                </div>
            </section>

            {/* Compact Floating Architectural Stats Ribbon */}
            <section aria-label="Girisha Dham Group Key Metrics" className="relative z-20 -mt-8 sm:-mt-10 mx-auto max-w-6xl px-4 sm:px-6">
                <div className="relative overflow-hidden rounded-2xl border border-[#e7d09c] bg-white shadow-[0_20px_44px_-12px_rgba(2,16,41,0.24)]">
                    {/* Top Royal-Sapphire & Gold Framing Line */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none h-0.5 w-full bg-linear-to-r from-[#092a72] via-[#c98b08] to-[#092a72]"
                    />
                    <div className="grid grid-cols-2 gap-px bg-[#ebdcb9]/75 lg:grid-cols-4">
                        {stats.map(({ key, ...stat }, idx) => {
                            const meta = STAT_META[key] || { code: String(idx + 1).padStart(2, "0"), icon: Sparkles };
                            return (
                                <div key={key} className="min-w-0 wrap-anywhere">
                                    <AnimatedStat {...stat} code={meta.code} icon={meta.icon} />
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Legacy & Vision Section with Grand Gate */}
            <section className="py-10 sm:py-12">
                <div className="mx-auto max-w-7xl px-5">
                    <div className="grid items-center gap-12 lg:grid-cols-12">
                        {/* Left: Image with Gate */}
                        <div className="relative lg:col-span-6">
                            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
                                <img
                                    src={resolveMediaUrl(settings.about_gate_image || "/images/about-gate.jpg?v=3")}
                                    alt="Girisha Dham Grand Entrance Gate"
                                    className="aspect-4/3 w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                                />
                                <div className="absolute top-4 right-4 z-10 flex items-center gap-2 rounded-xl border border-[#c98b08] bg-[#041e4a]/95 px-3.5 py-2 text-white shadow-lg backdrop-blur-md">
                                    <Landmark className="text-[#c98b08]" size={20} />
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-wider text-amber-300">
                                            RERA APPROVED
                                        </p>
                                        <p className="font-mono text-xs font-bold text-white">
                                            {settings.rera_number}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right: Vision & Narrative */}
                        <div className="lg:col-span-6">
                            <p className="font-bold uppercase tracking-[0.25em] text-[#c98b08] text-xs">
                                Who We Are
                            </p>
                            <h2 className="mt-2 text-2xl font-black uppercase text-[#092a72] sm:text-4xl">
                                Building Foundations for Generations
                            </h2>
                            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                                Girisha Dham Group is one of Rajasthan&apos;s most trusted real estate developers, dedicated to transforming premium land parcels into vibrant, integrated, and secure residential townships and commercial destinations.
                            </p>
                            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                                With a relentless focus on customer satisfaction, crystal-clear legal documentation, and state-of-the-art infrastructure, we ensure every property purchase is a solid, appreciating investment.
                            </p>

                            {/* 3 Value Points */}
                            <div className="mt-6 space-y-3">
                                {[
                                    "100% Legal Clear Title & Immediate Registry",
                                    "Townships Approved by Government Development Authorities",
                                    "Easy Bank Financing Available from Leading Banks",
                                ].map((point) => (
                                    <div key={point} className="flex items-center gap-3">
                                        <CheckCircle2 className="size-5 shrink-0 text-[#c98b08]" />
                                        <span className="text-sm font-semibold text-slate-800">{point}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4 Pillars Section */}
            <section className="bg-slate-50 py-10 sm:py-12 border-y border-slate-200">
                <div className="mx-auto max-w-7xl px-5">
                    <div className="text-center">
                        <p className="font-bold uppercase tracking-[0.25em] text-[#c98b08] text-xs">
                            Our Core Principles
                        </p>
                        <h2 className="mt-2 text-2xl font-black uppercase text-[#092a72] sm:text-4xl">
                            Why Choose Girisha Dham Group
                        </h2>
                    </div>

                    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {[
                            {
                                icon: ShieldCheck,
                                title: "100% Trust & RERA",
                                desc: "Every project adheres strictly to RERA guidelines with complete regulatory compliance and legal protection for buyers.",
                            },
                            {
                                icon: Award,
                                title: "Superior Infrastructure",
                                desc: "Wide asphalt roads, underground cabling, high-speed drainage, and lush green parks built to top engineering standards.",
                            },
                            {
                                icon: MapPin,
                                title: "Prime Strategic Locations",
                                desc: "Properties selected along major arterial roads, upcoming expressways, and high-growth industrial corridors.",
                            },
                            {
                                icon: HeartHandshake,
                                title: "Customer-First Support",
                                desc: "End-to-end transparent guidance from site visit, documentation, registry, to lifetime community maintenance.",
                            },
                        ].map((item) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={item.title}
                                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#c98b08]/50 hover:shadow-lg"
                                >
                                    <div className="grid size-12 place-items-center rounded-xl bg-amber-50 text-[#c98b08]">
                                        <Icon size={24} />
                                    </div>
                                    <h3 className="mt-4 text-base font-bold text-[#092a72]">
                                        {item.title}
                                    </h3>
                                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                                        {item.desc}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Vision, Mission & Founder's Promise Architectural Manifesto */}
            <section aria-labelledby="philosophy-heading" className="relative overflow-hidden bg-linear-to-b from-white via-[#fcf9f2] to-white py-12 sm:py-14">
                <div className="mx-auto max-w-7xl px-5">
                    {/* Asymmetric Editorial Header */}
                    <div className="grid items-end gap-5 lg:grid-cols-12">
                        <div className="lg:col-span-7">
                            <p className="inline-flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.24em] text-[#a66b04]">
                                <span aria-hidden="true" className="h-3 w-7 -skew-x-12 border-x-4 border-[#c98b08] bg-amber-100" />
                                <span>Our Purpose &amp; Philosophy</span>
                            </p>
                            <h2 id="philosophy-heading" className="mt-2.5 text-2xl font-black uppercase leading-tight tracking-tight text-[#092a72] sm:text-4xl">
                                Guiding Principles{" "}
                                <span className="font-serif font-medium normal-case italic text-[#a66b04]">
                                    Behind Every Landmark
                                </span>
                            </h2>
                        </div>
                        <p className="border-l-2 border-[#c98b08]/60 pl-4 text-sm leading-relaxed text-slate-600 sm:text-base lg:col-span-5">
                            Driven by uncompromising legal integrity, customer happiness, and visionary urban planning across Rajasthan.
                        </p>
                    </div>

                    {/* Asymmetric Split Stage: Stacked Twin Cards Left + Sovereign Sapphire Promise Right */}
                    <div className="mt-8 grid items-stretch gap-5 lg:grid-cols-12 lg:gap-6">
                        {/* Left Column: Vision (01) + Mission (02) */}
                        <div className="flex flex-col justify-between gap-5 lg:col-span-6">
                            {/* 01 Our Vision */}
                            <article className="group relative flex-1 overflow-hidden rounded-[22px_6px_22px_6px] border border-[#e6d5af] bg-white p-6 shadow-xs motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-0.5 hover:border-[#c98b08] hover:shadow-xl sm:p-7">
                                <span aria-hidden="true" className="pointer-events-none absolute top-4 right-5 select-none font-heading text-5xl font-black leading-none text-[#c98b08]/12 motion-safe:transition-colors group-hover:text-[#c98b08]/22">
                                    01
                                </span>

                                <div className="flex items-start gap-4 pr-10">
                                    <div className="grid size-12 shrink-0 place-items-center rounded-[13px_3px_13px_3px] bg-linear-to-br from-[#02122e] to-[#092a72] text-[#f2ce85] shadow-md motion-safe:transition-transform motion-safe:duration-300 group-hover:scale-105">
                                        <Compass size={24} aria-hidden="true" />
                                    </div>
                                    <div className="min-w-0">
                                        <h3 className="text-xl font-black text-[#092a72]">Our Vision</h3>
                                        <p className="mt-0.5 inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#b07405]">
                                            <Sparkles size={13} aria-hidden="true" /> Generational Prosperity
                                        </p>
                                    </div>
                                </div>

                                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                                    To be Rajasthan&apos;s most trusted and progressive real estate developer, setting national benchmarks in planned gated living, sustainable green infrastructure, and creating generational wealth for property owners.
                                </p>

                                <div aria-hidden="true" className="mt-5 h-0.5 w-12 rounded-full bg-linear-to-r from-[#c98b08] to-amber-200 motion-safe:transition-all motion-safe:duration-300 group-hover:w-28" />
                            </article>

                            {/* 02 Our Mission */}
                            <article className="group relative flex-1 overflow-hidden rounded-[6px_22px_6px_22px] border border-[#e6d5af] bg-white p-6 shadow-xs motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-0.5 hover:border-[#c98b08] hover:shadow-xl sm:p-7">
                                <span aria-hidden="true" className="pointer-events-none absolute top-4 right-5 select-none font-heading text-5xl font-black leading-none text-[#c98b08]/12 motion-safe:transition-colors group-hover:text-[#c98b08]/22">
                                    02
                                </span>

                                <div className="flex items-start gap-4 pr-10">
                                    <div className="grid size-12 shrink-0 place-items-center rounded-[13px_3px_13px_3px] bg-linear-to-br from-[#c98b08] to-[#a66b04] text-white shadow-md motion-safe:transition-transform motion-safe:duration-300 group-hover:scale-105">
                                        <Target size={24} aria-hidden="true" />
                                    </div>
                                    <div className="min-w-0">
                                        <h3 className="text-xl font-black text-[#092a72]">Our Mission</h3>
                                        <p className="mt-0.5 inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#b07405]">
                                            <CheckCircle2 size={13} aria-hidden="true" /> {counterText(transparency)}
                                        </p>
                                    </div>
                                </div>

                                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                                    To democratize premium land ownership by delivering 100% legally clear, RERA-compliant residential and commercial spaces with world-class avenues, prompt registries, and zero hidden costs.
                                </p>

                                <div aria-hidden="true" className="mt-5 h-0.5 w-12 rounded-full bg-linear-to-r from-[#092a72] to-[#c98b08] motion-safe:transition-all motion-safe:duration-300 group-hover:w-28" />
                            </article>
                        </div>

                        {/* Right Column: Royal Sapphire Sovereign Founder's Promise Plaque (03) */}
                        <article className="relative flex flex-col justify-between overflow-hidden rounded-[28px_8px_28px_8px] border border-[#f2ce85]/45 bg-linear-to-br from-[#02122e] via-[#06255c] to-[#031638] p-7 text-white shadow-2xl shadow-slate-900/30 sm:p-9 lg:col-span-6">
                            {/* Inner Architectural Gold Hairline Frame */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-3 rounded-[20px_4px_20px_4px] border border-[#f2ce85]/22"
                            />
                            {/* Ambient Golden Spotlight */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute -top-16 -right-12 size-64 rounded-full bg-[#c98b08]/20 blur-3xl"
                            />
                            {/* Large Decorative Quote Watermark */}
                            <span aria-hidden="true" className="pointer-events-none absolute top-4 right-7 select-none font-serif text-8xl leading-none text-[#f2ce85]/14 sm:text-9xl">
                                &ldquo;
                            </span>

                            <div className="relative z-10">
                                <div className="flex flex-wrap items-center justify-between gap-3">
                                    <span className="inline-flex items-center gap-2 rounded-full border border-[#f2ce85]/40 bg-[#041e4a]/80 px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#f2ce85]">
                                        <Award size={13} aria-hidden="true" /> 03 &bull; Sacred Commitment
                                    </span>
                                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-amber-200/75">
                                        A Bond of Trust
                                    </span>
                                </div>

                                <h3 className="mt-5 font-heading text-2xl font-black tracking-tight text-white sm:text-3xl">
                                    Founder&apos;s <span className="font-serif font-bold italic text-[#f2ce85]">Promise</span>
                                </h3>

                                <blockquote className="mt-5 font-serif text-base italic leading-relaxed text-amber-50/95 sm:text-lg lg:text-xl">
                                    &ldquo;Every square yard developed under the banner of Girisha Dham Group carries our sacred commitment to quality, timely possession, and honest dealings. Your family&apos;s trust is our greatest asset.&rdquo;
                                </blockquote>
                            </div>

                            <div className="relative z-10 mt-8 border-t border-[#f2ce85]/25 pt-5">
                                <div className="flex items-end justify-between gap-4">
                                    <div className="min-w-0">
                                        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#f2ce85]">
                                            Girisha Dham Management
                                        </p>
                                        <p className="mt-1 text-xs leading-snug text-blue-100/90">
                                            {settings.office_address}
                                        </p>
                                    </div>
                                    <div
                                        aria-hidden="true"
                                        className="grid size-12 shrink-0 place-items-center rounded-full border border-[#f2ce85]/55 bg-[#021029]/85 font-serif text-sm font-black tracking-wider text-[#f2ce85] shadow-lg"
                                    >
                                        GD
                                    </div>
                                </div>
                            </div>
                        </article>
                    </div>
                </div>
            </section>

            {/* 2+ Year Growth Journey & Milestones Architectural Timeline */}
            <section
                aria-labelledby="milestones-heading"
                className="relative overflow-hidden border-y border-[#e7d6af]/80 bg-linear-to-b from-[#faf7ef] via-white to-[#f9f5eb] py-12 sm:py-14"
            >
                <div className="mx-auto max-w-7xl px-5">
                    {/* Split Editorial Header + 2-Year Span Badge */}
                    <div className="grid items-end gap-5 lg:grid-cols-12">
                        <div className="lg:col-span-7">
                            <p className="inline-flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.24em] text-[#a66b04]">
                                <span aria-hidden="true" className="h-3 w-7 -skew-x-12 border-x-4 border-[#c98b08] bg-amber-100" />
                                <span>{years.target}{years.suffix} Years of Rapid Trust</span>
                            </p>
                            <h2
                                id="milestones-heading"
                                className="mt-2.5 text-2xl font-black uppercase leading-tight tracking-tight text-[#092a72] sm:text-4xl"
                            >
                                Our {years.target}{years.suffix}-Year{" "}
                                <span className="font-serif font-medium normal-case italic text-[#a66b04]">
                                    Growth Journey
                                </span>
                            </h2>
                        </div>

                        <div className="lg:col-span-5">
                            <p className="text-sm leading-relaxed text-slate-600">
                                In just {years.target}{years.suffix} years since inception, Girisha Dham Group has rapidly evolved into one of Jaipur&apos;s most dependable residential township developers.
                            </p>
                            <div className="mt-3 inline-flex items-center gap-2.5 rounded-full border border-[#e3cf9d] bg-white px-3.5 py-1.5 text-[11px] font-bold text-[#092a72] shadow-xs">
                                <span className="size-2 rounded-full bg-[#c98b08]" aria-hidden="true" />
                                <span>Est. 2024</span>
                                <span className="text-amber-500" aria-hidden="true">&rarr;</span>
                                <span>5 Key Phases</span>
                                <span className="text-amber-500" aria-hidden="true">&rarr;</span>
                                <span className="text-[#a66b04]">2026+ Active</span>
                            </div>
                        </div>
                    </div>

                    {/* Architectural Blueprint Spine & 5 Connected Milestone Pillars */}
                    <div className="relative mt-9">
                        {/* Desktop Horizontal Blueprint Spine */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute top-4.5 right-[10%] left-[10%] hidden h-0.5 bg-linear-to-r from-[#c98b08]/40 via-[#092a72]/45 to-[#c98b08] lg:block"
                        />
                        {/* Mobile/Tablet Vertical Spine */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute top-6 bottom-6 left-4 w-0.5 bg-linear-to-b from-[#c98b08]/40 via-[#092a72]/45 to-[#c98b08] lg:hidden"
                        />

                        <div className="grid gap-5 pl-10 sm:gap-6 lg:grid-cols-5 lg:gap-4 lg:pl-0">
                            {[
                                {
                                    code: "01",
                                    year: "2024",
                                    stage: "Launch",
                                    title: "Company Inception",
                                    desc: "Founded in Jaipur with a mission to bring 100% transparent documentation to residential plotting.",
                                    icon: Milestone,
                                    progress: "w-1/5",
                                },
                                {
                                    code: "02",
                                    year: "Late 2024",
                                    stage: "Flagship",
                                    title: "First Gated Township",
                                    desc: "Launched our maiden planned enclave featuring wide 80ft asphalt roads, parks, and underground utilities.",
                                    icon: Landmark,
                                    progress: "w-2/5",
                                },
                                {
                                    code: "03",
                                    year: "2025",
                                    stage: "Trust",
                                    title: "250+ Happy Buyers",
                                    desc: "Crossed 250+ satisfied plot owners in our first year with swift, transparent registry handovers.",
                                    icon: HeartHandshake,
                                    progress: "w-3/5",
                                },
                                {
                                    code: "04",
                                    year: "Early 2026",
                                    stage: "Compliance",
                                    title: "RERA Accreditation",
                                    desc: `Secured official RERA registration (${settings.rera_number}) while expanding into luxury villa enclaves.`,
                                    icon: BadgeCheck,
                                    progress: "w-4/5",
                                },
                                {
                                    code: "05",
                                    year: "2026+",
                                    stage: "Active Now",
                                    title: `${ongoingProjects.target}${ongoingProjects.suffix} Active Townships`,
                                    desc: `Expanding along prime Jaipur corridors with ${customers.target}${customers.suffix} happy families and ${transparency.target}${transparency.suffix} legal clarity.`,
                                    icon: TrendingUp,
                                    progress: "w-full",
                                    isCurrent: true,
                                },
                            ].map((m) => {
                                const IconComponent = m.icon;
                                return (
                                    <div key={m.code} className="group relative flex flex-col">
                                        {/* Desktop Timeline Node Medallion */}
                                        <div className="relative z-10 mb-3.5 hidden items-center justify-center lg:flex">
                                            <span
                                                className={`grid size-9 place-items-center rounded-full border-2 font-mono text-[11px] font-black shadow-sm motion-safe:transition-transform motion-safe:duration-300 group-hover:scale-110 ${
                                                    m.isCurrent
                                                        ? "border-[#f2ce85] bg-[#041e4a] text-[#f2ce85]"
                                                        : "border-[#e2c683] bg-white text-[#092a72] group-hover:border-[#c98b08] group-hover:bg-[#c98b08] group-hover:text-white"
                                                }`}
                                            >
                                                {m.code}
                                            </span>
                                        </div>

                                        {/* Mobile/Tablet Left Rail Dot Node */}
                                        <span
                                            aria-hidden="true"
                                            className={`absolute top-6 -left-10 grid size-8 place-items-center rounded-full border-2 font-mono text-[10px] font-black shadow-sm lg:hidden ${
                                                m.isCurrent
                                                    ? "border-[#f2ce85] bg-[#041e4a] text-[#f2ce85]"
                                                    : "border-[#e2c683] bg-white text-[#092a72]"
                                            }`}
                                        >
                                            {m.code}
                                        </span>

                                        {/* Architectural Milestone Pillar Card */}
                                        <article
                                            className={`relative flex flex-1 flex-col justify-between overflow-hidden rounded-[22px_6px_22px_6px] border p-5 shadow-xs motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1 ${
                                                m.isCurrent
                                                    ? "border-[#f2ce85]/55 bg-linear-to-br from-[#02122e] via-[#06255c] to-[#031638] text-white shadow-xl shadow-slate-900/20"
                                                    : "border-[#e6d5af] bg-white hover:border-[#c98b08] hover:shadow-xl"
                                            }`}
                                        >
                                            {/* Oversized Corner Phase Watermark */}
                                            <span
                                                aria-hidden="true"
                                                className={`pointer-events-none absolute right-3 bottom-2 select-none font-heading text-5xl font-black leading-none ${
                                                    m.isCurrent ? "text-[#f2ce85]/12" : "text-[#c98b08]/10"
                                                }`}
                                            >
                                                {m.code}
                                            </span>

                                            <div className="relative z-10">
                                                <div className="flex items-start justify-between gap-2">
                                                    <div>
                                                        <span
                                                            className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${
                                                                m.isCurrent
                                                                    ? "border border-[#f2ce85]/45 bg-[#021029]/75 text-[#f2ce85]"
                                                                    : "bg-amber-50 text-[#a66b04]"
                                                            }`}
                                                        >
                                                            {m.stage}
                                                        </span>
                                                        <p
                                                            className={`mt-2 font-heading text-xl font-black tracking-tight ${
                                                                m.isCurrent ? "text-[#f2ce85]" : "text-[#c98b08]"
                                                            }`}
                                                        >
                                                            {m.year}
                                                        </p>
                                                    </div>

                                                    <div
                                                        className={`grid size-10 shrink-0 place-items-center rounded-[11px_3px_11px_3px] shadow-xs motion-safe:transition-colors ${
                                                            m.isCurrent
                                                                ? "bg-[#c98b08] text-white"
                                                                : "bg-linear-to-br from-[#02122e] to-[#092a72] text-[#f2ce85] group-hover:from-[#c98b08] group-hover:to-[#a66b04] group-hover:text-white"
                                                        }`}
                                                    >
                                                        <IconComponent size={18} aria-hidden="true" />
                                                    </div>
                                                </div>

                                                <h3
                                                    className={`mt-3 text-base font-extrabold leading-snug ${
                                                        m.isCurrent ? "text-white" : "text-[#092a72]"
                                                    }`}
                                                >
                                                    {m.title}
                                                </h3>
                                                <p
                                                    className={`mt-2 text-xs leading-relaxed ${
                                                        m.isCurrent ? "text-blue-100/90" : "text-slate-600"
                                                    }`}
                                                >
                                                    {m.desc}
                                                </p>
                                            </div>

                                            {/* Cumulative 2-Year Progress Meter Footer */}
                                            <div
                                                className={`relative z-10 mt-5 border-t pt-3 ${
                                                    m.isCurrent ? "border-[#f2ce85]/25" : "border-slate-100"
                                                }`}
                                            >
                                                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider">
                                                    <span className={m.isCurrent ? "text-[#f2ce85]" : "text-slate-400"}>
                                                        Phase {m.code}
                                                    </span>
                                                    <span className={m.isCurrent ? "text-amber-200" : "text-[#b07405]"}>
                                                        {m.year}
                                                    </span>
                                                </div>
                                                <div
                                                    aria-hidden="true"
                                                    className={`mt-1.5 h-1 w-full overflow-hidden rounded-full ${
                                                        m.isCurrent ? "bg-white/15" : "bg-amber-100/75"
                                                    }`}
                                                >
                                                    <div
                                                        className={`h-full rounded-full ${m.progress} ${
                                                            m.isCurrent
                                                                ? "bg-linear-to-r from-[#f2ce85] to-[#c98b08]"
                                                                : "bg-linear-to-r from-[#092a72] to-[#c98b08]"
                                                        }`}
                                                    />
                                                </div>
                                            </div>
                                        </article>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* 4-Step Transparent Buying Process Section */}
            <section className="py-10 sm:py-12 bg-white">
                <div className="mx-auto max-w-7xl px-5">
                    <div className="text-center max-w-3xl mx-auto">
                        <p className="font-bold uppercase tracking-[0.25em] text-[#c98b08] text-xs">
                            EFFORTLESS OWNERSHIP
                        </p>
                        <h2 className="mt-2 text-2xl font-black uppercase text-[#092a72] sm:text-4xl">
                            4-Step Path to Your Dream Property
                        </h2>
                        <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                            We have streamlined property buying into a seamless, 100% transparent experience from site visit to registry.
                        </p>
                    </div>

                    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {[
                            {
                                step: "01",
                                title: "Guided Site Tour",
                                desc: "Complimentary VIP site visit with our senior consultants. Free pickup & drop available anywhere in Jaipur.",
                                icon: MapPin,
                            },
                            {
                                step: "02",
                                title: "Legal Verification",
                                desc: "Inspect 100% clear title deeds, RERA approvals, master layouts, and government development sanctions upfront.",
                                icon: FileCheck2,
                            },
                            {
                                step: "03",
                                title: "Easy Bank Loan (80%)",
                                desc: "Hassle-free loan assistance from leading banks (SBI, HDFC, ICICI, etc.) with minimal documentation and best rates.",
                                icon: Landmark,
                            },
                            {
                                step: "04",
                                title: "Immediate Registry",
                                desc: "On-ground plot demarcation, swift sub-registrar registration, and instant physical possession handover.",
                                icon: ShieldCheck,
                            },
                        ].map((s) => {
                            const StepIcon = s.icon;
                            return (
                                <div
                                    key={s.step}
                                    className="relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#c98b08]/60 hover:shadow-xl"
                                >
                                    <div>
                                        <div className="flex items-center justify-between">
                                            <span className="font-heading text-3xl font-black text-[#c98b08]/30">
                                                {s.step}
                                            </span>
                                            <div className="flex size-12 items-center justify-center rounded-2xl bg-amber-50 text-[#c98b08]">
                                                <StepIcon size={24} />
                                            </div>
                                        </div>
                                        <h3 className="mt-5 text-lg font-bold text-[#092a72]">
                                            {s.title}
                                        </h3>
                                        <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                                            {s.desc}
                                        </p>
                                    </div>
                                    <div className="mt-6 flex items-center gap-1.5 text-xs font-bold text-[#c98b08]">
                                        <CheckCircle2 size={14} /> 100% Guaranteed
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Medium-Height Royal Certifications & Banking Tie-ups Entablature */}
            <section
                aria-label="Certifications and Bank Approvals"
                className="border-t border-[#f2ce85]/35 bg-linear-to-r from-[#02122e] via-[#062866] to-[#02122e] py-4.5 text-white shadow-inner sm:py-5"
            >
                <div className="mx-auto max-w-7xl px-5">
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-0 md:divide-x md:divide-[#f2ce85]/20">
                        <div className="flex items-center gap-3.5 md:justify-center md:pr-5">
                            <span className="grid size-10 shrink-0 place-items-center rounded-[12px_3px_12px_3px] border border-[#f2ce85]/45 bg-[#041e4a] text-[#f2ce85] shadow-md">
                                <ShieldCheck size={20} aria-hidden="true" />
                            </span>
                            <div className="min-w-0">
                                <p className="text-sm font-extrabold uppercase tracking-wide text-white">
                                    RERA Registered Developer
                                </p>
                                <p className="mt-0.5 truncate font-mono text-xs text-amber-200/95">
                                    Reg. No: {settings.rera_number}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3.5 md:justify-center md:px-5">
                            <span className="grid size-10 shrink-0 place-items-center rounded-[12px_3px_12px_3px] border border-[#f2ce85]/45 bg-[#041e4a] text-[#f2ce85] shadow-md">
                                <Landmark size={20} aria-hidden="true" />
                            </span>
                            <div className="min-w-0">
                                <p className="text-sm font-extrabold uppercase tracking-wide text-white">
                                    Pre-Approved Bank Loans
                                </p>
                                <p className="mt-0.5 truncate text-xs text-blue-100/90">
                                    SBI &bull; HDFC &bull; ICICI &bull; BOB &bull; PNB &bull; Axis
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3.5 md:justify-center md:pl-5">
                            <span className="grid size-10 shrink-0 place-items-center rounded-[12px_3px_12px_3px] border border-[#f2ce85]/45 bg-[#041e4a] text-[#f2ce85] shadow-md">
                                <BadgeCheck size={20} aria-hidden="true" />
                            </span>
                            <div className="min-w-0">
                                <p className="text-sm font-extrabold uppercase tracking-wide text-white">
                                    100% Registry Ready Titles
                                </p>
                                <p className="mt-0.5 truncate text-xs text-blue-100/90">
                                    Zero Legal Disputes &bull; Immediate Possession
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Medium-Height Royal Architectural Villa CTA Showcase Section */}
            <section
                aria-labelledby="about-cta-heading"
                className="relative overflow-hidden border-t border-[#f2ce85]/30 bg-[#02122e] py-10 text-white sm:py-12"
            >
                {/* Twilight Villa Backdrop with Balanced Directional Depth Vignette */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="/images/villas.jpg"
                        alt=""
                        aria-hidden="true"
                        className="size-full object-cover object-center opacity-65 brightness-105"
                    />
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-linear-to-r from-[#020e24]/95 via-[#042156]/72 to-[#02122e]/65"
                    />
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#020e24]/88 via-transparent to-[#020e24]/45"
                    />
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-20 left-[14%] size-72 rounded-full bg-[#c98b08]/16 blur-3xl"
                    />
                </div>

                <div className="relative z-10 mx-auto max-w-7xl px-5">
                    <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
                        {/* Left Column: Architectural Typography & Horizontal 3-Column Metric Rail */}
                        <div className="min-w-0 lg:col-span-7">
                            <p className="inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.24em] text-[#f2ce85]">
                                <span aria-hidden="true" className="h-3 w-6 -skew-x-12 border-x-4 border-[#c98b08] bg-amber-300/20" />
                                <span>Start Your Journey Today</span>
                                <span aria-hidden="true" className="hidden h-px w-12 bg-linear-to-r from-[#f2ce85]/70 to-transparent sm:inline-block" />
                            </p>

                            <h2
                                id="about-cta-heading"
                                className="mt-3 font-heading text-3xl font-black uppercase leading-[1.08] tracking-tight text-white drop-shadow-[0_4px_14px_rgba(0,0,0,0.75)] sm:text-4xl lg:text-[2.75rem]"
                            >
                                Ready to Build Your{" "}
                                <span className="block font-serif font-semibold normal-case italic text-[#f2ce85]">
                                    Dream Future?
                                </span>
                            </h2>

                            <p className="mt-3 max-w-xl text-sm leading-relaxed text-blue-100/95 sm:text-base">
                                Explore Jaipur&apos;s sought-after residential plots &amp; luxury villas with crystal-clear titles, expressway access, and long-term appreciation.
                            </p>

                            {/* Sleek Architectural 3-Column Verification Strip */}
                            <div className="mt-6 grid grid-cols-1 gap-3 border-t border-[#f2ce85]/25 pt-5 sm:grid-cols-3 sm:gap-4">
                                <div className="flex items-center gap-3 sm:border-r sm:border-[#f2ce85]/20 sm:pr-3">
                                    <span className="grid size-9 shrink-0 place-items-center rounded-[10px_3px_10px_3px] border border-[#f2ce85]/45 bg-[#041e4a]/90 text-[#f2ce85]">
                                        <ShieldCheck size={17} aria-hidden="true" />
                                    </span>
                                    <div className="min-w-0">
                                        <p className="font-mono text-[10px] font-bold tracking-widest text-[#f2ce85]/80">01</p>
                                        <p className="truncate text-xs font-extrabold text-white">RERA Approved</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 sm:border-r sm:border-[#f2ce85]/20 sm:pr-3">
                                    <span className="grid size-9 shrink-0 place-items-center rounded-[10px_3px_10px_3px] border border-[#f2ce85]/45 bg-[#041e4a]/90 text-[#f2ce85]">
                                        <FileCheck2 size={17} aria-hidden="true" />
                                    </span>
                                    <div className="min-w-0">
                                        <p className="font-mono text-[10px] font-bold tracking-widest text-[#f2ce85]/80">02</p>
                                        <p className="truncate text-xs font-extrabold text-white">{counterText(transparency)}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <span className="grid size-9 shrink-0 place-items-center rounded-[10px_3px_10px_3px] border border-[#f2ce85]/45 bg-[#041e4a]/90 text-[#f2ce85]">
                                        <HeartHandshake size={17} aria-hidden="true" />
                                    </span>
                                    <div className="min-w-0">
                                        <p className="font-mono text-[10px] font-bold tracking-widest text-[#f2ce85]/80">03</p>
                                        <p className="truncate text-xs font-extrabold text-white">{counterText(customers)}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: High-Contrast Ivory & Royal Sapphire Concierge Pass */}
                        <div className="lg:col-span-5">
                            <div className="relative overflow-hidden rounded-[26px_6px_26px_6px] border border-[#f2ce85]/70 bg-linear-to-br from-[#fffdf8] via-[#fcf7eb] to-[#f7edd6] text-[#092a72] shadow-[0_24px_56px_-10px_rgba(1,8,22,0.85)]">
                                {/* Top Royal Sapphire Header Band */}
                                <div className="flex flex-wrap items-center justify-between gap-2.5 bg-linear-to-r from-[#02122e] via-[#06255c] to-[#031638] px-5 py-3.5 text-white">
                                    <div className="flex items-center gap-3">
                                        <span
                                            aria-hidden="true"
                                            className="grid size-9 place-items-center rounded-full border border-[#f2ce85]/65 bg-[#041e4a] font-serif text-xs font-black tracking-wider text-[#f2ce85]"
                                        >
                                            GD
                                        </span>
                                        <div>
                                            <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#f2ce85]">
                                                Direct Developer Desk
                                            </p>
                                            <p className="font-mono text-[11px] text-blue-100/90">
                                                RERA: {settings.rera_number}
                                            </p>
                                        </div>
                                    </div>

                                    <span className="inline-flex items-center gap-1 rounded-full border border-[#f2ce85]/50 bg-[#c98b08]/25 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-200">
                                        <Sparkles size={11} aria-hidden="true" /> 0% Brokerage
                                    </span>
                                </div>

                                {/* Ivory Action Body */}
                                <div className="p-5">
                                    <div className="space-y-2.5">
                                        <Link
                                            to="/projects"
                                            className="group flex w-full items-center justify-center gap-2.5 rounded-[14px_4px_14px_4px] bg-linear-to-r from-[#c98b08] to-[#b07907] px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-lg shadow-amber-900/20 motion-safe:transition hover:from-[#092a72] hover:to-[#041e4a] sm:text-sm"
                                        >
                                            <span>Explore Our Projects</span>
                                            <ArrowRight size={17} className="motion-safe:transition-transform group-hover:translate-x-1" aria-hidden="true" />
                                        </Link>

                                        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                                            <a
                                                href={`tel:${settings.phone_raw}`}
                                                className="flex items-center justify-center gap-2 rounded-[12px_4px_12px_4px] border border-[#092a72]/20 bg-white px-3.5 py-2.5 text-xs font-extrabold text-[#092a72] shadow-xs motion-safe:transition hover:border-[#092a72] hover:bg-[#092a72] hover:text-white"
                                            >
                                                <Phone size={14} className="shrink-0 text-[#c98b08]" aria-hidden="true" />
                                                <span className="truncate">{settings.phone_display}</span>
                                            </a>

                                            <Link
                                                to="/contact"
                                                className="flex items-center justify-center gap-2 rounded-[12px_4px_12px_4px] border border-[#041e4a] bg-[#041e4a] px-3.5 py-2.5 text-xs font-extrabold text-[#f2ce85] shadow-xs motion-safe:transition hover:border-[#092a72] hover:bg-[#092a72] hover:text-white"
                                            >
                                                <MessageSquare size={14} className="shrink-0" aria-hidden="true" />
                                                <span>Enquire Now</span>
                                            </Link>
                                        </div>
                                    </div>

                                    {/* Bottom Trust Footnotes */}
                                    <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-[#e5d2a7] pt-3 text-[11px] font-bold text-[#092a72]/85">
                                        <span className="inline-flex items-center gap-1">
                                            <CheckCircle2 size={13} className="text-[#c98b08]" aria-hidden="true" /> Free Site Visit
                                        </span>
                                        <span className="inline-flex items-center gap-1">
                                            <CheckCircle2 size={13} className="text-[#c98b08]" aria-hidden="true" /> 80% Bank Loan
                                        </span>
                                        <span className="inline-flex items-center gap-1">
                                            <CheckCircle2 size={13} className="text-[#c98b08]" aria-hidden="true" /> Prompt Registry
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
