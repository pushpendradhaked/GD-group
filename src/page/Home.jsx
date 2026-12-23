import { websiteCounters } from "../lib/websiteCounters";
// Girisha Dham Group - Home Page
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
    ArrowRight,
    Building2,
    ChevronLeft,
    ChevronRight,
    Droplets,
    FileCheck,
    GraduationCap,
    Handshake,
    IndianRupee,
    Landmark,
    Leaf,
    MapPin,
    Milestone,
    ShieldCheck,
    ShoppingCart,
    Sparkles,
    Star,
    Trees,
    Users,
    Zap,
} from "lucide-react";

import ProjectsShowcase from "../components/ProjectsShowcase";
import { useSiteData } from "../context/useSiteData";
import { resolveMediaUrl } from "../lib/api";
import { getLucideIcon } from "../lib/iconMap";

const fallbackProjects = [
    {
        id: "plots",
        image: "/images/plots.jpg?v=3",
        title: "Residential Plots",
        subtitle: "In Prime Locations",
    },
    {
        id: "flats",
        image: "/images/flats.jpg?v=3",
        title: "Luxury Flats",
        subtitle: "Modern Lifestyle",
    },
    {
        id: "villas",
        image: "/images/villas.jpg?v=3",
        title: "Premium Villas",
        subtitle: "Spacious & Elegant",
    },
    {
        id: "commercial",
        image: "/images/commercial.jpg?v=3",
        title: "Commercial Spaces",
        subtitle: "For Growing Businesses",
    },
];

const fallbackAmenities = [
    {
        id: "parks",
        icon: Trees,
        title: "Parks & Green Area",
        desc: "Over 40% open green landscaped spaces featuring jogging tracks, meditation gazebos, aromatic flower beds, and dedicated children play arenas.",
        features: ["Themed Landscaped Gardens", "Herbal & Flower Plantation", "Senior Citizen Sit-out Gazebos"],
    },
    {
        id: "roads",
        icon: Milestone,
        title: "Wide Roads",
        desc: "Meticulously engineered 80 ft and 60 ft wide black-top asphalt avenues with pedestrian walking pavements and storm-water drainage.",
        features: ["80 & 60 Feet Wide Arterial Roads", "Paver-block Footpaths", "Underground Drainage System"],
    },
    {
        id: "lighting",
        icon: Zap,
        title: "Street Lighting",
        desc: "Energy-efficient automated solar & LED street illumination across every street ensuring complete nighttime safety and clear visibility.",
        features: ["Smart Automated Dusk-to-Dawn LEDs", "Solar Powered Backups", "Uniform Avenue Illumination"],
    },
    {
        id: "security",
        icon: ShieldCheck,
        title: "24/7 Security",
        desc: "Multi-tier gated security architecture with automated boom barriers, HD CCTV surveillance cameras, and round-the-clock trained security guards.",
        features: ["24/7 CCTV Campus Monitoring", "Boom Barriers at Gateways", "Trained Security Personnel"],
    },
    {
        id: "water",
        icon: Droplets,
        title: "Water Supply",
        desc: "Uninterrupted 24/7 potable water infrastructure with overhead reservoirs, dedicated deep borewells, and modern rainwater harvesting pits.",
        features: ["Dedicated Overhead Water Reservoir", "24/7 High-Pressure Supply", "Rainwater Harvesting Pits"],
    },
    {
        id: "electricity",
        icon: Zap,
        title: "Electricity Connection",
        desc: "Modern underground electrification layout ensuring zero exposed overhead wires, dedicated transformers, and full power reliability.",
        features: ["100% Underground Cabling", "High-Capacity Transformers", "Dedicated Street Substation"],
    },
    {
        id: "shopping",
        icon: ShoppingCart,
        title: "Shopping Area",
        desc: "Integrated daily-needs retail arcade with supermarkets, pharmacies, dairy, and local convenience stores right within the township.",
        features: ["Daily Grocery & Supermarket", "Pharmacy & Medical Center", "ATM & Convenience Kiosks"],
    },
    {
        id: "schools",
        icon: GraduationCap,
        title: "Schools Nearby",
        desc: "Surrounded by leading CBSE/ICSE international schools and reputed colleges within a convenient 5 to 10 minute driving radius.",
        features: ["Renowned Schools within 3-5 KM", "Direct School Bus Accessibility", "Top Coaching & Institutes"],
    },
    {
        id: "temple",
        icon: Landmark,
        title: "Temple/ Community Space",
        desc: "Beautiful sacred temple premises and multipurpose community celebration clubhouse for social gatherings, festivals, and spiritual peace.",
        features: ["Grand Radha Krishna Temple", "Multipurpose Community Hall", "Peaceful Spiritual Ambience"],
    },
];

const fallbackTestimonials = [
    {
        name: "Kailash Sharma",
        role: "Govt. Contractor, Mansarovar",
        image: "/images/testimial-1.jpeg",
        rating: 4,
        quote: "Excellent experience with Girisha Dham Group. Very transparent and professional team. Highly recommended!",
    },
    {
        name: "Amit & Pooja Verma",
        role: "IT Professionals, Jagatpura",
        image: "/images/testimonial-2.jpg",
        rating: 3.5,
        quote: "Best investment in residential plots. Clean paperwork, prime location, and trusted developer!",
    },
    {
        name: "Dr. Rajesh Meena",
        role: "Senior Consultant, SMS Hospital",
        image: "/images/testimonial-3.jpg",
        rating: 4,
        quote: "Modern amenities and prime location. The team delivered everything on committed time. 100% trustworthy!",
    },
    {
        name: "Sunita & Vikram Choudhary",
        role: "Government Officers, Jaipur",
        image: "/images/testimonial-4.jpg",
        rating: 3.5,
        quote: "We booked our dream villa plot here. Gated township, wide roads and clear documentation gave us complete peace of mind.",
    },
    {
        name: "CA Manoj Agarwal",
        role: "Chartered Accountant, C-Scheme",
        image: "/images/testimonial-5.jpg",
        rating: 4,
        quote: "Girisha Dham Group stands for true transparency and excellence. Best residential township for long-term value appreciation.",
    },
];

function AnimatedStat({ target, suffix = "+", label, duration = 1600 }) {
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
            className="group flex flex-col items-center justify-center p-1 sm:p-2 text-center transition hover:-translate-y-0.5 cursor-pointer outline-none w-full min-w-0"
            title="Click to replay animation"
        >
            <div className="text-xl min-[360px]:text-2xl sm:text-3xl lg:text-4xl font-black text-[#c98b08] transition-transform group-hover:scale-105">
                {count}{suffix}
            </div>
            <p className="mt-1 text-[9px] min-[360px]:text-[10px] sm:text-xs font-bold text-slate-800 leading-tight wrap-break-word px-0.5">
                {label}
            </p>
        </button>
    );
}

function HeroGallery({ settings }) {
    const defaults = ["/images/hero-villa-clean.jpg", "/images/villas.jpg", "/images/flats.jpg", "/images/commercial.jpg"];
    const photos = defaults.map((fallback, index) => settings[index ? `hero_image_${index + 1}` : "hero_image"] || fallback);
    const extraPhotos = Object.keys(settings)
        .filter(key => /^hero_image_\d+$/.test(key) && Number(key.slice(11)) > 4 && settings[key])
        .sort((a, b) => Number(a.slice(11)) - Number(b.slice(11)))
        .map(key => settings[key]);
    const slides = [...photos, ...extraPhotos].map((path, index) => [
        resolveMediaUrl(path), `Girisha Dham property ${index + 1}`,
    ]);
    const [{ active, previous }, setSlide] = useState({ active: 0, previous: null });
    
    const total = slides.length;

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const timer = setInterval(() => setSlide(({ active }) => ({ active: (active + 1) % total, previous: active })), 3000);
        return () => clearInterval(timer);
    }, [total]);

    return (
        <section aria-label="Property photos" className="relative isolate w-full aspect-709/468 max-h-120 overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:max-h-none lg:w-[55%] xl:w-[56%] 2xl:w-[57%]">
            {slides.map(([src, alt], index) => {
                let slideClass = "invisible";
                if (index === active) {
                    slideClass = "hero-villa z-10";
                } else if (index === previous) {
                    slideClass = "z-0";
                }
                return (
                <div key={src + index} aria-hidden={active !== index}
                    className={`absolute inset-0 ${slideClass}`}>
                    <img src={src} alt={alt}
                        className={`h-full w-full object-cover ${index === 0 ? "object-right origin-right" : "object-center"}`} />
                </div>
                );
            })}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-10 bg-linear-to-t from-white to-transparent lg:inset-y-0 lg:left-0 lg:right-auto lg:h-full lg:w-28 lg:bg-linear-to-r lg:backdrop-blur-md lg:mask-[linear-gradient(to_right,black_15%,transparent_100%)]" />

        </section>
    );
}

export default function Home() {
    const { settings, categories, amenities: apiAmenities, testimonials: apiTestimonials } = useSiteData();
    const [activeTestimonial, setActiveTestimonial] = useState(0);
    const [isTestimonialPaused, setIsTestimonialPaused] = useState(false);

    const projectCategories = categories.length > 0 ? categories : fallbackProjects;
    const amenitiesList = apiAmenities.length > 0 ? apiAmenities : fallbackAmenities;
    const testimonialList = apiTestimonials.length > 0 ? apiTestimonials : fallbackTestimonials;
    const safeTestimonialIndex = testimonialList.length > 0 ? activeTestimonial % testimonialList.length : 0;
    const currentTestimonial = testimonialList[safeTestimonialIndex];

    // Auto-scroll testimonials every 4 seconds unless hovered/paused
    useEffect(() => {
        if (isTestimonialPaused || testimonialList.length <= 1) return;
        const interval = setInterval(() => {
            setActiveTestimonial((prev) => (prev + 1) % testimonialList.length);
        }, 4000);
        return () => clearInterval(interval);
    }, [isTestimonialPaused, testimonialList.length]);

    const prevTestimonial = () => {
        if (testimonialList.length === 0) return;
        setActiveTestimonial((prev) =>
            prev === 0 ? testimonialList.length - 1 : prev - 1
        );
    };

    const nextTestimonial = () => {
        if (testimonialList.length === 0) return;
        setActiveTestimonial((prev) =>
            prev === testimonialList.length - 1 ? 0 : prev + 1
        );
    };

    return (
        <div className="bg-white text-slate-800 antialiased selection:bg-[#c98b08] selection:text-white w-full max-w-full overflow-x-clip">
            {/* HERO SECTION - SAAF TEXT (CRISP HTML) + PURI VILLA IMAGE (100% VISIBLE, ZERO CROPPING) */}
            <section id="home" className="relative w-full max-w-full overflow-hidden bg-white border-b border-slate-200/80">
                <HeroGallery settings={settings} />
                <div className="property-intro relative flex items-center px-5 py-8 sm:px-8 lg:min-h-125 lg:w-[45%] lg:pl-[2vw] lg:pr-4 xl:min-h-135 xl:w-[44%] 2xl:min-h-150 2xl:w-[43%]">
                    <div className="property-copy mx-auto w-full min-w-0 max-w-xl lg:ml-0 lg:-translate-y-4">
                        <div className="property-brand">
                            <p className="font-heading text-base font-extrabold uppercase leading-tight tracking-wide text-[#092a72] sm:text-xl xl:text-2xl">{settings.company_name}</p>
                            <p className="mt-1.5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.15em] text-[#91600a] sm:text-sm xl:text-base">
                                {settings.tagline}
                                <span aria-hidden="true" className="h-px w-16 bg-linear-to-r from-[#c98b08] to-transparent" />
                            </p>
                        </div>
                        <h1 className="property-title mt-6 font-heading font-black italic uppercase">
                            <span className="block text-[#1a2638]">{settings.hero_line_1 || "TURNING"}</span>
                            <span className="mt-1 block text-[#a66b04]">{settings.hero_line_2 || "LAND INTO A"}</span>
                            <span className="mt-1 block text-[#0038a8]">{settings.hero_line_3 || "BRIGHTER TOMORROW"}</span>
                        </h1>
                        <p className="mt-4 max-w-[44ch] text-pretty text-[15px] font-medium leading-relaxed text-slate-700 sm:text-base xl:text-lg">
                            {settings.hero_subtitle}
                        </p>
                        <ul className="property-benefits mt-6 grid grid-cols-2 gap-y-4 pt-5 sm:grid-cols-4">
                            {[
                                [Handshake, "Trusted", "Developer"],
                                [Leaf, "Modern", "Amenities"],
                                [ShieldCheck, "RERA", "Registered"],
                                [Users, "Customer", "Centric"],
                            ].map(([Icon, first, second]) => (
                                <li key={first} className="flex items-center gap-2 sm:flex-col sm:items-start">
                                    <span className="grid size-10 shrink-0 place-items-center rounded-full border border-[#ebd5a1] bg-[#fff8e8] text-[#a36b06]">
                                        <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                                    </span>
                                    <span className="text-xs font-bold leading-snug text-[#092a52] xl:text-sm">{first}<br />{second}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* BLUE FEATURES STRIP */}
            <section aria-label="Core Township Pillars" className="pillars-band relative w-full max-w-full overflow-hidden py-5 sm:py-6 text-white">
                <div aria-hidden="true" className="pointer-events-none absolute top-0 left-0 h-0.5 w-32 -skew-x-24 bg-linear-to-r from-[#f2ce85] to-transparent" />
                <div className="mx-auto grid max-w-7xl grid-cols-2 gap-2.5 px-3 sm:gap-4 sm:px-5 lg:grid-cols-4">
                    {[
                        { icon: MapPin, num: "01", title: "Prime Locations", desc: "Well Connected Areas" },
                        { icon: Building2, num: "02", title: "Quality Construction", desc: "Built for Generations" },
                        { icon: Trees, num: "03", title: "Modern Amenities", desc: "For a Comfortable Life" },
                        { icon: Users, num: "04", title: "Trusted by Hundreds", desc: "of Happy Families" },
                    ].map(({ icon: PillarIcon, num, title, desc }) => (
                        <div
                            key={num}
                            className="pillar-card group relative flex min-w-0 flex-col justify-between gap-3 p-3.5 transition-all duration-300 sm:flex-row sm:items-center sm:gap-3.5 sm:p-4 lg:p-5"
                        >
                            <div className="flex items-center justify-between sm:block">
                                <span className="grid size-10 shrink-0 place-items-center rounded-[11px_3px_11px_3px] border border-amber-300/45 bg-amber-300/12 text-amber-200 transition-all duration-300 group-hover:scale-105 group-hover:border-amber-300 group-hover:bg-[#c98b08] group-hover:text-[#031535] sm:size-11">
                                    <PillarIcon size={20} strokeWidth={1.9} aria-hidden="true" />
                                </span>
                                <span aria-hidden="true" className="font-mono text-[11px] font-bold tracking-widest text-amber-300/70 sm:hidden">
                                    {num}
                                </span>
                            </div>

                            <div className="min-w-0 flex-1">
                                <div className="flex items-baseline justify-between gap-2">
                                    <h3 className="wrap-break-word text-[13px] font-extrabold leading-tight tracking-tight text-white sm:text-sm lg:text-base">
                                        {title}
                                    </h3>
                                    <span aria-hidden="true" className="hidden font-mono text-[10px] font-bold tracking-widest text-amber-300/65 transition-colors group-hover:text-amber-300 sm:inline">
                                        {num}
                                    </span>
                                </div>
                                <p className="mt-1 wrap-break-word text-[11px] font-medium text-blue-100/85 sm:text-xs">
                                    {desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ABOUT US SECTION */}
            <section id="about" className="relative overflow-hidden py-10 lg:py-12 w-full max-w-full">
                <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-12">
                    {/* Left text */}
                    <div className="lg:col-span-6">
                        <p className="text-xs font-bold uppercase tracking-widest text-[#092a72]">
                            ABOUT US <span className="ml-2 text-[#c98b08]">━━━━━</span>
                        </p>

                        <h2 className="mt-2 text-2xl min-[400px]:text-3xl font-black text-[#092a72] sm:text-4xl md:text-5xl wrap-break-word">
                            Girisha Dham Group
                        </h2>

                        <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base">
                            {settings.about_description}
                        </p>

                        {/* 4 Animated Dynamic Stats */}
                        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-0 sm:divide-x divide-slate-300 rounded-2xl border border-slate-200 bg-slate-50 p-3 shadow-xs">
                            {websiteCounters(settings).map(({ key, target, suffix, label }) => (
                                <AnimatedStat key={key} target={target} suffix={suffix} label={label} />
                            ))}
                        </div>

                        <div className="mt-8">
                            <Link
                                to="/about"
                                className="inline-flex items-center gap-2 rounded-xl bg-[#c98b08] px-7 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#b07907]"
                            >
                                Know More About Us
                                <ArrowRight size={18} />
                            </Link>
                        </div>
                    </div>

                    {/* Right Gate Photo with Creative Asymmetric Radius & Quote */}
                    <div className="relative lg:col-span-6 overflow-hidden sm:overflow-visible">
                        <div className="relative overflow-hidden rounded-[50px_0_50px_0] sm:rounded-[80px_0_80px_0] shadow-2xl border border-slate-200/80">
                            <img
                                src={resolveMediaUrl(settings.about_gate_image || "/images/about-gate.jpg?v=3")}
                                alt="Girisha Dham Entrance Gate"
                                className="w-full aspect-16/10 object-cover object-center transition-transform duration-700 ease-out hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

                            {/* Quote Overlay in bottom-right (Responsive & Zero Mobile Cut-off) */}
                            <div className="absolute right-3 bottom-3 sm:right-6 sm:bottom-6 max-w-[85%] sm:max-w-none text-right">
                                <p className="text-xs min-[400px]:text-sm sm:text-base lg:text-lg font-bold text-white leading-snug drop-shadow-md wrap-break-word">
                                    &ldquo;{settings.about_gate_quote || "A Strong Foundation for Your Better Tomorrow"}&rdquo;
                                </p>
                                <div className="mt-1 sm:mt-1.5 h-0.5 w-12 sm:w-16 bg-[#c98b08] ml-auto" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* OUR PROJECTS SECTION */}
            <ProjectsShowcase items={projectCategories} />

            {/* WORLD-CLASS AMENITIES (FULL-WIDTH RIGHT-TO-LEFT AUTO-SCROLL, ZERO BORDER, NO CLICK POPUP) */}
            <section id="amenities" className="py-10 w-full max-w-full overflow-hidden bg-white scroll-mt-20">
                <div className="mx-auto max-w-7xl px-5">
                    <div className="mb-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-left">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-widest text-[#092a72]">
                                WORLD-CLASS AMENITIES <span className="ml-2 text-[#c98b08]">━━━━━</span>
                            </p>
                            <h2 className="mt-1 text-xl min-[400px]:text-2xl font-black uppercase text-[#092a72] tracking-wide sm:text-3xl wrap-break-word">
                                Designed For Modern Living
                            </h2>
                        </div>
                        <span className="text-xs font-bold text-[#c98b08] inline-flex items-center gap-1.5 self-start sm:self-auto bg-amber-50 px-3 py-1.5 rounded-xl border border-amber-200/80">
                            <Sparkles size={14} /> Township Amenities
                        </span>
                    </div>
                </div>

                {/* Inline Style for Self-Contained Right-to-Left Auto-Scroll Marquee */}
                <style>{`
                    @keyframes amenityMarqueeRTL {
                        0% { transform: translateX(0); }
                        100% { transform: translateX(-33.333333%); }
                    }
                    .amenity-scroll-track {
                        display: flex;
                        width: max-content;
                        animation: amenityMarqueeRTL 28s linear infinite;
                    }
                    .amenity-scroll-track:hover {
                        animation-play-state: paused;
                    }
                `}</style>

                {/* FULL SECTION WIDTH AUTO-SCROLL (ZERO BORDER, EDGE-TO-EDGE, NO CLICK OPTIONS) */}
                <div className="relative w-full max-w-full overflow-hidden py-4 bg-slate-50/70">
                    {/* Left & Right Smooth Fade Masks */}
                    <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-linear-to-r from-slate-50 to-transparent z-10" />
                    <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-linear-to-l from-slate-50 to-transparent z-10" />

                    {/* Continuous Right-to-Left Scrolling Track (Pauses on Hover, Zero Border) */}
                    <div className="amenity-scroll-track gap-4 sm:gap-6 px-4">
                        {[...amenitiesList, ...amenitiesList, ...amenitiesList].map((item, idx) => {
                            const Icon = getLucideIcon(item.icon, Sparkles);
                            return (
                                <div
                                    key={`${item.slug || item.id}-${idx}`}
                                    className="group flex w-40 sm:w-45 lg:w-50 shrink-0 flex-col items-center justify-center p-5 text-center transition-all duration-300 rounded-2xl bg-white hover:bg-linear-to-b hover:from-amber-50/70 hover:to-white hover:shadow-lg hover:-translate-y-1 select-none cursor-default"
                                >
                                    <div className="grid size-14 place-items-center rounded-2xl bg-slate-100 text-[#092a72] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#c98b08] group-hover:text-white group-hover:shadow-[0_4px_12px_rgba(201,139,8,0.4)]">
                                        <Icon size={28} className="stroke-[1.8]" />
                                    </div>
                                    <h3 className="mt-3.5 text-xs sm:text-sm font-bold text-slate-800 leading-tight transition-colors group-hover:text-[#092a72]">
                                        {item.title}
                                    </h3>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* WHY CHOOSE US & TESTIMONIALS SECTION */}
            <section id="testimonials" className="trust-section py-7 sm:py-9">
                <div className="mx-auto max-w-7xl px-5">
                    <div className="trust-layout grid gap-4 lg:grid-cols-12">
                        <div className="trust-promise relative overflow-hidden text-white lg:col-span-7">
                            <img src="/images/family.jpg?v=3" alt="A family looking towards their new home" className="trust-family absolute inset-y-0 right-0 h-full object-cover object-center" />
                            <div className="absolute inset-0 bg-linear-to-r from-[#041a42] via-[#041a42]/95 to-[#041a42]/20" />
                            <div className="absolute inset-0 bg-linear-to-t from-[#041a42] via-transparent to-transparent" />
                            <div className="relative p-5 sm:p-7 lg:pr-16">
                                <div className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[.2em] text-[#f2ce85]">
                                    <span className="h-px w-8 bg-[#f2ce85]" /> Why choose us
                                </div>
                                <h3 className="max-w-md text-2xl font-extrabold leading-tight sm:text-3xl">Built on trust.<br /><span className="font-serif font-normal italic text-[#f2ce85]">Made for your future.</span></h3>
                                <div className="mt-5 grid max-w-lg grid-cols-1 gap-x-5 min-[420px]:grid-cols-2">
                                    {[
                                        { icon: Handshake, title: "Transparent Deals", text: "No hidden costs. Just complete clarity." },
                                        { icon: IndianRupee, title: "Affordable Pricing", text: "Thoughtful pricing for your investment." },
                                        { icon: FileCheck, title: "RERA Registered", text: "Confidence with every step forward." },
                                        { icon: Users, title: "Customer Support", text: "By your side, beyond the purchase." },
                                    ].map(({ icon: Icon, title, text }) => (
                                        <div key={title} className="trust-benefit relative flex items-start gap-3 border-t border-white/20 py-3">
                                            <div className="trust-icon grid size-9 shrink-0 place-items-center text-[#f2ce85]">
                                                <Icon size={19} aria-hidden="true" />
                                            </div>
                                            <div className="min-w-0">
                                                <h4 className="text-xs font-bold sm:text-sm">{title}</h4>
                                                <p className="mt-1 max-w-47.5 text-[11px] leading-snug text-blue-100/80">{text}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/20 pt-3">
                                    <p className="font-script text-2xl text-[#f2ce85]">Building Dreams Together</p>
                                    <Link to="/about" className="inline-flex items-center gap-2 text-xs font-bold text-white transition hover:text-[#f2ce85]">Our story <ArrowRight size={16} /></Link>
                                </div>
                            </div>
                        </div>
                        <div
                            onMouseEnter={() => setIsTestimonialPaused(true)}
                            onMouseLeave={() => setIsTestimonialPaused(false)}
                            onFocusCapture={() => setIsTestimonialPaused(true)}
                            onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setIsTestimonialPaused(false); }}
                            className="trust-testimonial relative flex min-w-0 flex-col bg-[#fffdf8] p-5 sm:p-7 lg:col-span-5"
                            aria-label="Customer testimonials"
                            aria-roledescription="carousel"
                        >
                            <div className="flex items-center justify-between gap-3">
                                <p className="trust-eyebrow">VOICES OF TRUST</p>
                                <span className="rounded-full border border-[#ddc99e] px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest text-[#94651c]">A bond of trust</span>
                            </div>
                            <h3 className="relative z-10 mt-3 text-xl font-extrabold leading-tight text-[#071f43] sm:text-2xl">Real people. <span className="font-serif font-normal italic text-[#a57220]">Real trust.</span></h3>
                            <span aria-hidden="true" className="pointer-events-none absolute right-5 top-12 font-serif text-[120px] leading-none text-[#dec18a]/20">&ldquo;</span>
                            {currentTestimonial ? (
                                <div className="flex flex-1 flex-col" aria-live={isTestimonialPaused ? "polite" : "off"}>
                                    <blockquote className="trust-quote relative mt-4 text-sm leading-relaxed text-[#34445c]">{currentTestimonial.quote}</blockquote>
                                    <div className="mt-4 flex items-center gap-3">
                                        <img src={resolveMediaUrl(currentTestimonial.image || "/images/customer.jpg")} alt={currentTestimonial.name} className="size-11 shrink-0 rounded-full border-2 border-white object-cover ring-1 ring-[#cfb37b]" />
                                        <div className="min-w-0">
                                            <h4 className="text-sm font-bold text-[#071f43]">{currentTestimonial.name}</h4>
                                            <p className="mt-1 text-xs leading-relaxed text-slate-500">{currentTestimonial.role}</p>
                                            <div className="mt-2 flex gap-1" aria-label={`${Number(currentTestimonial.rating) || 5} out of 5 stars`}>
                                                {Array.from({ length: 5 }, (_, index) => (
                                                    <span key={index} className="relative block size-3.5" aria-hidden="true">
                                                        <Star size={14} className="fill-current text-[#e5dfd2]" />
                                                        <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${Math.min(1, Math.max(0, (Number(currentTestimonial.rating) || 5) - index)) * 100}%` }}><Star size={14} className="fill-current text-[#bf8c2d]" /></span>
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ) : <p className="my-8 flex-1 text-slate-500">Your next chapter starts here. Get to know our community.</p>}
                            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#e9dfcc] pt-3">
                                <div className="flex flex-wrap items-center gap-1">
                                    {testimonialList.map((testimonial, index) => (
                                        <button key={testimonial.id ?? `${testimonial.name}-${testimonial.role}-${testimonial.quote}`} type="button" onClick={() => setActiveTestimonial(index)} aria-label={`Show testimonial ${index + 1}`} aria-current={safeTestimonialIndex === index ? "true" : undefined} className="grid h-8 w-6 cursor-pointer place-items-center rounded focus-visible:outline-2 focus-visible:outline-[#a57220]">
                                            <span className={`h-1.5 rounded-full transition-all ${safeTestimonialIndex === index ? "w-6 bg-[#a57220]" : "w-1.5 bg-[#d9d2c5]"}`} />
                                        </button>
                                    ))}
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="mr-2 text-xs tabular-nums text-slate-500">{testimonialList.length ? String(safeTestimonialIndex + 1).padStart(2, "0") : "00"} / {String(testimonialList.length).padStart(2, "0")}</span>
                                    <button type="button" disabled={testimonialList.length < 2} onClick={prevTestimonial} aria-label="Previous testimonial" className="trust-arrow"><ChevronLeft size={18} /></button>
                                    <button type="button" disabled={testimonialList.length < 2} onClick={nextTestimonial} aria-label="Next testimonial" className="trust-arrow"><ChevronRight size={18} /></button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
