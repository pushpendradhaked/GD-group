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
    Download,
    FileCheck2,
    HeartHandshake,
    Landmark,
    MapPin,
    Milestone,
    Phone,
    ShieldCheck,
    Sparkles,
    Target,
    TrendingUp,
} from "lucide-react";

function AnimatedStat({ target, suffix = "+", label, sub, duration = 1600 }) {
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
            className="group flex flex-col items-center justify-center px-2 py-1 text-center transition hover:-translate-y-0.5 cursor-pointer outline-none w-full min-w-0"
            title="Click to replay animation"
        >
            <p className="font-heading text-2xl sm:text-3xl lg:text-4xl leading-none font-black text-[#092a72] transition-transform group-hover:scale-105">
                {count}{suffix}
            </p>
            <p className="mt-1 text-[11px] sm:text-xs font-bold text-[#c98b08] uppercase tracking-wider leading-tight">
                {label}
            </p>
            {sub && <p className="text-[11px] text-slate-500 mt-0.5 leading-tight">{sub}</p>}
        </button>
    );
}

export default function About() {
    const { settings } = useSiteData();
    const stats = websiteCounters(settings);
    const [years, customers, , transparency] = stats;
    const counterText = stat => `${stat.target}${stat.suffix} ${stat.label}`;
    return (
        <div className="bg-white text-slate-800 antialiased selection:bg-[#c98b08] selection:text-white">
            {/* Hero Banner Section with Clear Luxury Background Image */}
            <section className="relative overflow-hidden py-14 sm:py-16 lg:py-20 text-white bg-[#041e4a]">
                {/* Clear Master Villa Background Image: Vivid, High-Res & Atmospheric */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="/images/hero-villa.jpg"
                        alt="Girisha Dham Group Luxury Township"
                        className="w-full h-full object-cover object-center brightness-105"
                    />
                    {/* Balanced Luminous Royal Navy Gradient: Keeps Villa Image Recognizable & Text Razor-Sharp */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#041e4a]/92 via-[#062c7a]/78 to-[#041e4a]/88" />
                    {/* Golden Radial Glow */}
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,139,8,0.22),transparent_70%)]" />
                </div>

                {/* Content */}
                <div className="relative z-10 mx-auto max-w-7xl px-5 text-center">
                    <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/50 bg-[#041e4a]/70 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.25em] text-amber-300 shadow-md backdrop-blur-md">
                        <Sparkles size={14} className="text-[#c98b08]" /> A Bond of Trust
                    </div>

                    <h1 className="mt-5 font-heading text-3xl font-black uppercase tracking-tight text-white sm:text-5xl lg:text-6xl drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]">
                        <span className="text-[#c98b08]">Girisha Dham Group</span>
                    </h1>

                    <p className="mx-auto mt-4 max-w-3xl text-base sm:text-xl font-medium text-slate-100 leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                        Turning Land into a Brighter Tomorrow with integrity, legal transparency, and world-class architectural excellence across Jaipur, Rajasthan.
                    </p>

                    {/* Quick Trust Badges in Banner */}
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs sm:text-sm font-semibold text-white">
                        <span className="flex items-center gap-2 bg-[#041e4a]/80 backdrop-blur-md px-4 py-2 rounded-full border border-amber-400/30 shadow-md">
                            <ShieldCheck size={16} className="text-[#c98b08]" /> RERA Registered ({settings.rera_number})
                        </span>
                        <span className="flex items-center gap-2 bg-[#041e4a]/80 backdrop-blur-md px-4 py-2 rounded-full border border-amber-400/30 shadow-md">
                            <Sparkles size={16} className="text-[#c98b08]" /> {counterText(transparency)}
                        </span>
                        <span className="flex items-center gap-2 bg-[#041e4a]/80 backdrop-blur-md px-4 py-2 rounded-full border border-amber-400/30 shadow-md">
                            <HeartHandshake size={16} className="text-[#c98b08]" /> {counterText(customers)}
                        </span>
                    </div>
                </div>
            </section>

            {/* Floating Stats Bar */}
            <section className="relative z-20 -mt-8 sm:-mt-10 mx-auto max-w-6xl px-4 sm:px-6">
                <div className="rounded-2xl border border-slate-200/80 bg-white shadow-xl shadow-slate-900/10 px-4 py-3 sm:px-6 sm:py-3.5">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-0 lg:divide-x divide-slate-200 text-center">
                        {stats.map(({ key, ...stat }) => (
                            <div key={key} className="min-w-0 [overflow-wrap:anywhere]">
                                <AnimatedStat {...stat} />
                            </div>
                        ))}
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
                                    className="aspect-[4/3] w-full object-cover object-center transition-transform duration-700 hover:scale-105"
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
                                Girisha Dham Group is one of Rajasthan's most trusted real estate developers, dedicated to transforming premium land parcels into vibrant, integrated, and secure residential townships and commercial destinations.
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

            {/* Vision, Mission & Core Values Section */}
            <section className="py-10 sm:py-12 bg-white">
                <div className="mx-auto max-w-7xl px-5">
                    <div className="text-center max-w-3xl mx-auto">
                        <p className="font-bold uppercase tracking-[0.25em] text-[#c98b08] text-xs">
                            OUR PURPOSE &amp; PHILOSOPHY
                        </p>
                        <h2 className="mt-2 text-2xl font-black uppercase text-[#092a72] sm:text-4xl">
                            Guiding Principles Behind Every Landmark
                        </h2>
                        <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                            Driven by uncompromising legal integrity, customer happiness, and visionary urban planning across Rajasthan.
                        </p>
                    </div>

                    <div className="mt-8 grid gap-8 lg:grid-cols-3">
                        {/* Vision Card */}
                        <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-b from-white to-slate-50 p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-amber-400/50">
                            <div className="flex size-14 items-center justify-center rounded-2xl bg-[#092a72] text-[#c98b08] shadow-md shadow-blue-950/20">
                                <Compass size={28} />
                            </div>
                            <h3 className="mt-6 text-xl font-black text-[#092a72]">Our Vision</h3>
                            <p className="mt-3 text-sm leading-relaxed text-slate-600">
                                To be Rajasthan&apos;s most trusted and progressive real estate developer, setting national benchmarks in planned gated living, sustainable green infrastructure, and creating generational wealth for property owners.
                            </p>
                            <div className="mt-6 flex items-center gap-2 text-xs font-bold text-[#c98b08] uppercase tracking-wider">
                                <Sparkles size={14} /> Generational Prosperity
                            </div>
                        </div>

                        {/* Mission Card */}
                        <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-b from-white to-slate-50 p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-amber-400/50">
                            <div className="flex size-14 items-center justify-center rounded-2xl bg-[#c98b08] text-white shadow-md shadow-amber-600/20">
                                <Target size={28} />
                            </div>
                            <h3 className="mt-6 text-xl font-black text-[#092a72]">Our Mission</h3>
                            <p className="mt-3 text-sm leading-relaxed text-slate-600">
                                To democratize premium land ownership by delivering 100% legally clear, RERA-compliant residential and commercial spaces with world-class avenues, prompt registries, and zero hidden costs.
                            </p>
                            <div className="mt-6 flex items-center gap-2 text-xs font-bold text-[#c98b08] uppercase tracking-wider">
                                <CheckCircle2 size={14} /> {counterText(transparency)}
                            </div>
                        </div>

                        {/* Leadership Promise Card */}
                        <div className="relative overflow-hidden rounded-3xl border border-[#c98b08]/30 bg-gradient-to-b from-amber-50/50 via-white to-slate-50 p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-[#c98b08]">
                            <div className="flex size-14 items-center justify-center rounded-2xl bg-[#092a72] text-amber-300 shadow-md">
                                <Award size={28} />
                            </div>
                            <h3 className="mt-6 text-xl font-black text-[#092a72]">Founder&apos;s Promise</h3>
                            <p className="mt-3 text-sm leading-relaxed italic text-slate-700">
                                &ldquo;Every square yard developed under the banner of Girisha Dham Group carries our sacred commitment to quality, timely possession, and honest dealings. Your family&apos;s trust is our greatest asset.&rdquo;
                            </p>
                            <div className="mt-6 border-t border-slate-200/80 pt-4">
                                <p className="text-xs font-bold uppercase tracking-wider text-[#092a72]">Girisha Dham Management</p>
                                <p className="text-[11px] text-[#c98b08] font-semibold">{settings.office_address}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 10-Year Journey & Growth Milestones Section */}
            <section className="bg-slate-50 py-10 sm:py-12 border-y border-slate-200">
                <div className="mx-auto max-w-7xl px-5">
                    <div className="text-center max-w-3xl mx-auto">
                        <p className="font-bold uppercase tracking-[0.25em] text-[#c98b08] text-xs">
                            A DECADE OF EXCELLENCE
                        </p>
                        <h2 className="mt-2 text-2xl font-black uppercase text-[#092a72] sm:text-4xl">
                            Our {years.target}{years.suffix} Years Journey &amp; Milestones
                        </h2>
                        <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                            How Girisha Dham Group evolved from a bold vision into one of Jaipur&apos;s most reliable township developers.
                        </p>
                    </div>

                    {/* Timeline Grid (5 Key Milestones) */}
                    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
                        {[
                            {
                                year: "2014",
                                title: "The Inception",
                                desc: "Founded with a mission to bring transparent title documentation to Jaipur's plotting market.",
                                icon: Milestone,
                            },
                            {
                                year: "2017",
                                title: "First Mega Township",
                                desc: "Delivered our flagship 25+ acre gated project with 80ft wide asphalt roads and electrification.",
                                icon: Landmark,
                            },
                            {
                                year: "2020",
                                title: "250+ Happy Buyers",
                                desc: "Celebrated milestone of 250+ satisfied home builders with 100% immediate registry deeds.",
                                icon: HeartHandshake,
                            },
                            {
                                year: "2023",
                                title: "RERA Accreditation",
                                desc: "Formalized official RERA certification (RAJ/A/2026/2029) and luxury villa development enclaves.",
                                icon: BadgeCheck,
                            },
                            {
                                year: "2026+",
                                title: "5+ Active Townships",
                                desc: "Expanding across prime expressway corridors with 500+ happy families and eco-friendly features.",
                                icon: TrendingUp,
                            },
                        ].map((m, idx) => {
                            const IconComponent = m.icon;
                            return (
                                <div
                                    key={m.year}
                                    className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#c98b08] hover:shadow-lg"
                                >
                                    <div>
                                        <div className="flex items-center justify-between">
                                            <span className="font-heading text-2xl font-black text-[#c98b08] group-hover:scale-105 transition-transform">
                                                {m.year}
                                            </span>
                                            <div className="flex size-9 items-center justify-center rounded-xl bg-slate-100 text-[#092a72] group-hover:bg-[#092a72] group-hover:text-white transition-colors">
                                                <IconComponent size={18} />
                                            </div>
                                        </div>
                                        <h3 className="mt-4 text-base font-bold text-[#092a72]">
                                            {m.title}
                                        </h3>
                                        <p className="mt-2 text-xs leading-relaxed text-slate-600">
                                            {m.desc}
                                        </p>
                                    </div>
                                    <div className="mt-5 pt-3 border-t border-slate-100 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                        Phase {idx + 1}
                                    </div>
                                </div>
                            );
                        })}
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

            {/* Official Certifications & Bank Loan Tie-ups Strip */}
            <section className="bg-gradient-to-r from-[#031533] via-[#062c7a] to-[#041e4a] py-8 text-white shadow-inner">
                <div className="mx-auto max-w-7xl px-5">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:divide-x divide-white/15">
                        <div className="flex flex-col items-center p-2">
                            <ShieldCheck size={32} className="text-[#c98b08]" />
                            <h4 className="mt-2.5 text-base font-bold text-white">RERA Registered Developer</h4>
                            <p className="mt-1 text-xs text-blue-100 font-mono">Reg. No: RAJ/A/2026/2029</p>
                        </div>
                        <div className="flex flex-col items-center p-2 md:pl-6">
                            <Landmark size={32} className="text-[#c98b08]" />
                            <h4 className="mt-2.5 text-base font-bold text-white">Pre-Approved Bank Loans</h4>
                            <p className="mt-1 text-xs text-blue-100">SBI • HDFC • ICICI • Bank of Baroda • PNB • Axis</p>
                        </div>
                        <div className="flex flex-col items-center p-2 md:pl-6">
                            <BadgeCheck size={32} className="text-[#c98b08]" />
                            <h4 className="mt-2.5 text-base font-bold text-white">100% Registry Ready Titles</h4>
                            <p className="mt-1 text-xs text-blue-100">Zero Legal Disputes • Immediate Possession</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Luxury Master Villa CTA Showcase Section */}
            <section className="relative overflow-hidden py-14 sm:py-16 lg:py-20 text-center text-white bg-[#021430]">
                {/* Background Image: Crystal-Clear Modern Luxury Villa with Ambient Illumination */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="/images/villas.jpg"
                        alt="Girisha Dham Luxury Villa Township"
                        className="h-full w-full object-cover object-center scale-102 transform duration-1000 ease-out"
                    />
                    {/* Balanced Luminous Royal Navy Gradient: Villa is Vividly Visible & Text is Razor-Sharp */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#021430]/95 via-[#042866]/70 to-[#021430]/85" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#021430]/90 via-transparent to-[#021430]/90" />
                    {/* Warm Golden Sunset Ambient Glow */}
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,139,8,0.22),transparent_70%)]" />
                </div>

                <div className="relative z-10 mx-auto max-w-5xl px-5">
                    {/* Top Pill Badge */}
                    <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/15 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.25em] text-amber-300 shadow-md backdrop-blur-md">
                        <Sparkles size={14} className="text-[#c98b08]" /> START YOUR JOURNEY TODAY
                    </div>

                    {/* Grand Main Headline */}
                    <h2 className="mt-5 font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.8)]">
                        Ready to Build Your <span className="text-[#c98b08]">Dream Future?</span>
                    </h2>

                    {/* Engaging Subtitle */}
                    <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg lg:text-xl font-medium text-slate-100 leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                        Explore Jaipur&apos;s most sought-after residential plots &amp; luxury villas with 100% legal clarity, prime connectivity, and guaranteed value appreciation.
                    </p>

                    {/* 3 Glassmorphic Trust Highlights */}
                    <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3.5 max-w-3xl mx-auto">
                        <div className="flex items-center justify-center gap-2.5 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-md shadow-md text-white">
                            <ShieldCheck size={20} className="text-[#c98b08] shrink-0" />
                            <span className="text-xs sm:text-sm font-bold">RERA Approved Townships</span>
                        </div>
                        <div className="flex items-center justify-center gap-2.5 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-md shadow-md text-white">
                            <FileCheck2 size={20} className="text-[#c98b08] shrink-0" />
                            <span className="text-xs sm:text-sm font-bold">{counterText(transparency)}</span>
                        </div>
                        <div className="flex items-center justify-center gap-2.5 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-md shadow-md text-white">
                            <HeartHandshake size={20} className="text-[#c98b08] shrink-0" />
                            <span className="text-xs sm:text-sm font-bold">{counterText(customers)}</span>
                        </div>
                    </div>

                    {/* 3 Action CTA Buttons */}
                    <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                        <Link
                            to="/projects"
                            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#c98b08] hover:bg-[#b07907] px-8 py-4 text-sm sm:text-base font-bold text-white shadow-xl shadow-amber-600/30 transition-all duration-300 hover:scale-103 active:scale-98"
                        >
                            <span>Explore Our Projects</span>
                            <ArrowRight size={18} />
                        </Link>

                        <a
                            href={`tel:${settings.phone_raw}`}
                            className="inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-white/90 bg-white/15 hover:bg-white hover:text-[#041e4a] px-8 py-4 text-sm sm:text-base font-bold text-white shadow-xl backdrop-blur-md transition-all duration-300 hover:scale-103 active:scale-98"
                        >
                            <Phone size={18} />
                            <span>Call: {settings.phone_display}</span>
                        </a>

                        <a
                            href={resolveMediaUrl(settings.brochure_url || "/Girisha-Dham-Group-Brochure.pdf")}
                            download="Girisha-Dham-Group-Brochure.pdf"
                            className="inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-amber-400/80 bg-amber-400/20 hover:bg-amber-400 hover:text-slate-900 px-6 py-4 text-sm sm:text-base font-bold text-amber-300 shadow-xl backdrop-blur-md transition-all duration-300 hover:scale-103 active:scale-98"
                        >
                            <Download size={18} />
                            <span>Get Brochure</span>
                        </a>
                    </div>

                    {/* Reassurance Bottom Strip */}
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-blue-100/90">
                        <span className="flex items-center gap-1.5">
                            <CheckCircle2 size={14} className="text-[#c98b08]" /> Free Guided Site Visit
                        </span>
                        <span className="hidden sm:inline text-white/40">•</span>
                        <span className="flex items-center gap-1.5">
                            <CheckCircle2 size={14} className="text-[#c98b08]" /> Bank Loan Support Available
                        </span>
                        <span className="hidden sm:inline text-white/40">•</span>
                        <span className="flex items-center gap-1.5">
                            <CheckCircle2 size={14} className="text-[#c98b08]" /> Zero Brokerage Direct Developer
                        </span>
                    </div>
                </div>
            </section>
        </div>
    );
}