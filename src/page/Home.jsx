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

import ProjectCard from "../components/ProjectCard";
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
            <p className="mt-1 text-[9px] min-[360px]:text-[10px] sm:text-xs font-bold text-slate-800 leading-tight break-words px-0.5">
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
        <div role="region" aria-label="Property photos" className="relative isolate w-full aspect-[709/468] max-h-[480px] overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:max-h-none lg:w-[55%] xl:w-[56%] 2xl:w-[57%]">
            {slides.map(([src, alt], index) => (
                <div key={src + index} aria-hidden={active !== index}
                    className={`absolute inset-0 ${index === active ? "hero-villa z-10" : index === previous ? "z-0" : "invisible"}`}>
                    <img src={src} alt={alt}
                        className={`h-full w-full object-cover ${index === 0 ? "object-right origin-right" : "object-center"}`} />
                </div>
            ))}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-10 bg-gradient-to-t from-white to-transparent lg:inset-y-0 lg:left-0 lg:right-auto lg:h-full lg:w-28 lg:bg-gradient-to-r lg:backdrop-blur-md lg:[mask-image:linear-gradient(to_right,black_15%,transparent_100%)]" />

        </div>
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
                <div className="property-intro relative flex items-center px-5 py-8 sm:px-8 lg:min-h-[500px] lg:w-[45%] lg:pl-[2vw] lg:pr-4 xl:min-h-[540px] xl:w-[44%] 2xl:min-h-[600px] 2xl:w-[43%]">
                    <div className="property-copy mx-auto w-full min-w-0 max-w-xl lg:ml-0 lg:-translate-y-4">
                        <div className="property-brand">
                            <p className="font-heading text-base font-extrabold uppercase leading-tight tracking-wide text-[#092a72] sm:text-xl xl:text-2xl">{settings.company_name}</p>
                            <p className="mt-1.5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.15em] text-[#91600a] sm:text-sm xl:text-base">
                                {settings.tagline}
                                <span aria-hidden="true" className="h-px w-16 bg-gradient-to-r from-[#c98b08] to-transparent" />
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
            <section className="bg-[#063b8f] py-6 text-white shadow-inner w-full max-w-full overflow-hidden">
                <div className="mx-auto grid max-w-7xl grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-4 gap-4 md:gap-0 md:divide-x divide-white/20 px-5">
                    <div className="flex items-center gap-3.5 p-3 sm:p-4 lg:p-5 min-w-0">
                        <MapPin size={28} className="text-white shrink-0" />
                        <div className="min-w-0 flex-1">
                            <h3 className="text-sm font-bold lg:text-base leading-tight break-words">Prime Locations</h3>
                            <p className="text-xs text-blue-100 break-words mt-0.5">Well Connected Areas</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3.5 p-3 sm:p-4 lg:p-5 min-w-0">
                        <Building2 size={28} className="text-white shrink-0" />
                        <div className="min-w-0 flex-1">
                            <h3 className="text-sm font-bold lg:text-base leading-tight break-words">Quality Construction</h3>
                            <p className="text-xs text-blue-100 break-words mt-0.5">Built for Generations</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3.5 p-3 sm:p-4 lg:p-5 min-w-0">
                        <Trees size={28} className="text-white shrink-0" />
                        <div className="min-w-0 flex-1">
                            <h3 className="text-sm font-bold lg:text-base leading-tight break-words">Modern Amenities</h3>
                            <p className="text-xs text-blue-100 break-words mt-0.5">For a Comfortable Life</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3.5 p-3 sm:p-4 lg:p-5 min-w-0">
                        <Users size={28} className="text-white shrink-0" />
                        <div className="min-w-0 flex-1">
                            <h3 className="text-sm font-bold lg:text-base leading-tight break-words">Trusted by Hundreds</h3>
                            <p className="text-xs text-blue-100 break-words mt-0.5">of Happy Families</p>
                        </div>
                    </div>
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

                        <h2 className="mt-2 text-2xl min-[400px]:text-3xl font-black text-[#092a72] sm:text-4xl md:text-5xl break-words">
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
                                className="w-full aspect-[16/10] object-cover object-center transition-transform duration-700 ease-out hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

                            {/* Quote Overlay in bottom-right (Responsive & Zero Mobile Cut-off) */}
                            <div className="absolute right-3 bottom-3 sm:right-6 sm:bottom-6 max-w-[85%] sm:max-w-none text-right">
                                <p className="text-xs min-[400px]:text-sm sm:text-base lg:text-lg font-bold text-white leading-snug drop-shadow-md break-words">
                                    &ldquo;{settings.about_gate_quote || "A Strong Foundation for Your Better Tomorrow"}&rdquo;
                                </p>
                                <div className="mt-1 sm:mt-1.5 h-0.5 w-12 sm:w-16 bg-[#c98b08] ml-auto" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* OUR PROJECTS SECTION */}
            <section id="projects" aria-labelledby="projects-title" className="scroll-mt-20 bg-gradient-to-b from-[#fffcf5] to-white py-12 sm:py-16">
                <div className="mx-auto max-w-7xl px-5 sm:px-6">
                    <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
                        <div>
                            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.19em] text-[#896010]">
                                <span aria-hidden="true" className="h-3 w-8 -skew-x-12 border-x-4 border-[#c98b08] bg-amber-100" />
                                Our Projects
                            </p>
                            <h2 id="projects-title" className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-[#041e4a] sm:text-4xl lg:text-5xl">
                                Premium <span className="font-serif font-medium italic text-[#97630d]">Living Spaces</span>
                            </h2>
                        </div>
                        <Link to="/projects" className="group inline-flex items-center gap-4 rounded-lg bg-[#041e4a] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#0a347a]">
                            Enquire For All Projects
                            <ArrowRight aria-hidden="true" size={18} className="text-amber-300 motion-safe:transition-transform group-hover:translate-x-1" />
                        </Link>
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4 lg:pb-6 xl:gap-6">
                        {projectCategories.map((project, index) => (
                            <ProjectCard key={project.slug || project.id || project.title} {...project} position={index + 1} />
                        ))}
                    </div>
                </div>
            </section>

            {/* WORLD-CLASS AMENITIES (FULL-WIDTH RIGHT-TO-LEFT AUTO-SCROLL, ZERO BORDER, NO CLICK POPUP) */}
            <section id="amenities" className="py-10 w-full max-w-full overflow-hidden bg-white scroll-mt-20">
                <div className="mx-auto max-w-7xl px-5">
                    <div className="mb-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-left">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-widest text-[#092a72]">
                                WORLD-CLASS AMENITIES <span className="ml-2 text-[#c98b08]">━━━━━</span>
                            </p>
                            <h2 className="mt-1 text-xl min-[400px]:text-2xl font-black uppercase text-[#092a72] tracking-wide sm:text-3xl break-words">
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
                    <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-slate-50 to-transparent z-10" />
                    <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-slate-50 to-transparent z-10" />

                    {/* Continuous Right-to-Left Scrolling Track (Pauses on Hover, Zero Border) */}
                    <div className="amenity-scroll-track gap-4 sm:gap-6 px-4">
                        {[...amenitiesList, ...amenitiesList, ...amenitiesList].map((item, idx) => {
                            const Icon = getLucideIcon(item.icon, Sparkles);
                            return (
                                <div
                                    key={`${item.slug || item.id}-${idx}`}
                                    className="group flex w-[160px] sm:w-[180px] lg:w-[200px] shrink-0 flex-col items-center justify-center p-5 text-center transition-all duration-300 rounded-2xl bg-white hover:bg-gradient-to-b hover:from-amber-50/70 hover:to-white hover:shadow-lg hover:-translate-y-1 select-none cursor-default"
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
            <section id="testimonials" className="relative overflow-hidden py-8 lg:py-10 w-full max-w-full">
                <div className="mx-auto max-w-7xl px-5">
                    <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
                        {/* Left: Why Choose Us (~65% width) */}
                        <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#041a42] p-6 sm:p-8 lg:p-10 text-white shadow-xl lg:col-span-7">
                            {/* Full Color Family Photo on Right with Soft Gradient Fade */}
                            <div className="absolute inset-y-0 right-0 w-full sm:w-3/5 overflow-hidden">
                                <img
                                    src="/images/family.jpg?v=3"
                                    alt="Building Dreams Together"
                                    className="h-full w-full object-cover object-center"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-[#041a42] via-[#041a42]/60 to-transparent" />
                            </div>

                            <div className="relative z-10 max-w-md">
                                <p className="text-xs font-bold uppercase tracking-widest text-[#c98b08]">
                                    WHY CHOOSE US ━━━━━
                                </p>
                                <h2 className="mt-2 text-2xl min-[400px]:text-3xl font-black text-white sm:text-4xl break-words">
                                    A Partner You Can Trust
                                </h2>

                                {/* 4 Feature Cards Grid */}
                                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                                    <div className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-md text-slate-800">
                                        <div className="rounded-lg bg-amber-50 p-2 text-[#c98b08]">
                                            <Handshake size={22} />
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-bold text-slate-900">
                                                Transparent Deals
                                            </h3>
                                            <p className="mt-0.5 text-xs text-slate-500">
                                                No hidden costs, complete clarity
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-md text-slate-800">
                                        <div className="rounded-lg bg-amber-50 p-2 text-[#c98b08]">
                                            <IndianRupee size={22} />
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-bold text-slate-900">
                                                Affordable Pricing
                                            </h3>
                                            <p className="mt-0.5 text-xs text-slate-500">
                                                Best value for your investment
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-md text-slate-800">
                                        <div className="rounded-lg bg-amber-50 p-2 text-[#c98b08]">
                                            <FileCheck size={22} />
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-bold text-slate-900">
                                                RERA Registered
                                            </h3>
                                            <p className="mt-0.5 text-xs text-slate-500">
                                                Secure & legal investments
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-md text-slate-800">
                                        <div className="rounded-lg bg-amber-50 p-2 text-[#c98b08]">
                                            <Users size={22} />
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-bold text-slate-900">
                                                Customer Support
                                            </h3>
                                            <p className="mt-0.5 text-xs text-slate-500">
                                                Always here for you
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Script decorative text */}
                            <div className="relative z-10 mt-6 sm:mt-8 self-end text-right">
                                <p className="font-script text-2xl sm:text-3xl md:text-4xl text-amber-200/90 leading-tight drop-shadow-md break-words">
                                    Building Dreams Together
                                </p>
                            </div>
                        </div>

                        {/* Right: Testimonials with Auto-Scroll (~35% width) */}
                        <div
                            onMouseEnter={() => setIsTestimonialPaused(true)}
                            onMouseLeave={() => setIsTestimonialPaused(false)}
                            className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 sm:p-8 lg:p-10 shadow-lg lg:col-span-5 transition-all duration-300"
                        >
                            {/* Auto-Scroll Top Progress Bar */}
                            {!isTestimonialPaused && (
                                <div
                                    key={activeTestimonial}
                                    style={{
                                        animation: "amenityProgress 4s linear infinite"
                                    }}
                                    className="absolute top-0 left-0 h-1 bg-gradient-to-r from-amber-400 via-amber-300 to-[#c98b08]"
                                />
                            )}

                            <div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <p className="text-xs font-bold uppercase tracking-widest text-[#c98b08]">
                                            TESTIMONIALS ━━━━━
                                        </p>
                                    </div>

                                    {/* Manual Next / Prev Buttons */}
                                    <div className="flex gap-2">
                                        <button
                                            type="button"
                                            onClick={prevTestimonial}
                                            aria-label="Previous testimonial"
                                            className="grid size-8 place-items-center rounded-full border border-slate-300 text-slate-600 transition hover:bg-slate-100 hover:text-[#092a72] cursor-pointer"
                                        >
                                            <ChevronLeft size={16} />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={nextTestimonial}
                                            aria-label="Next testimonial"
                                            className="grid size-8 place-items-center rounded-full border border-slate-300 text-slate-600 transition hover:bg-slate-100 hover:text-[#092a72] cursor-pointer"
                                        >
                                            <ChevronRight size={16} />
                                        </button>
                                    </div>
                                </div>

                                <h2 className="mt-2 text-xl sm:text-2xl font-black text-[#092a72] break-words">
                                    What Our Customers Say
                                </h2>

                                {/* Animated Testimonial Card */}
                                {currentTestimonial && (
                                <div
                                    key={safeTestimonialIndex}
                                    className="transition-all duration-300 animate-slide-rtl"
                                >
                                    <div className="mt-5 sm:mt-7 flex items-center gap-3 sm:gap-4">
                                        <img
                                            src={resolveMediaUrl(currentTestimonial.image || "/images/customer.jpg")}
                                            alt={currentTestimonial.name}
                                            className="size-14 sm:size-16 rounded-full border-2 border-[#c98b08] object-cover shadow-md shrink-0"
                                        />
                                        <div className="min-w-0 flex-1">
                                            <h3 className="font-bold text-slate-900 text-sm sm:text-base leading-tight break-words">
                                                {currentTestimonial.name}
                                            </h3>
                                            <p className="text-xs text-slate-500 font-medium mt-0.5 break-words leading-snug">
                                                {currentTestimonial.role}
                                            </p>
                                            <div
                                                className="mt-1 flex items-center gap-0.5"
                                                aria-label={`${currentTestimonial.rating} out of 5 stars`}
                                            >
                                                {[...Array(5)].map((_, i) => {
                                                    const rating = Number(currentTestimonial.rating) || 5;
                                                    const isFull = rating >= i + 1;
                                                    const isHalf = !isFull && rating >= i + 0.5;

                                                    if (isHalf) {
                                                        return (
                                                            <span key={i} className="relative inline-block size-[14px]">
                                                                <Star
                                                                    size={14}
                                                                    fill="currentColor"
                                                                    className="text-slate-200"
                                                                />
                                                                <span className="absolute inset-y-0 left-0 w-1/2 overflow-hidden">
                                                                    <Star
                                                                        size={14}
                                                                        fill="currentColor"
                                                                        className="text-amber-400"
                                                                    />
                                                                </span>
                                                            </span>
                                                        );
                                                    }

                                                    return (
                                                        <Star
                                                            key={i}
                                                            size={14}
                                                            fill="currentColor"
                                                            className={isFull ? "text-amber-400" : "text-slate-200"}
                                                        />
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    </div>

                                    <p className="mt-4 sm:mt-5 text-xs sm:text-sm leading-relaxed italic text-slate-600 min-h-[64px] sm:min-h-[72px] break-words">
                                        &ldquo;{currentTestimonial.quote}&rdquo;
                                    </p>
                                </div>
                                )}
                            </div>

                            {/* Dots pagination & Status */}
                            <div className="mt-6 sm:mt-8 flex items-center justify-between border-t border-slate-100 pt-4">
                                <div className="flex gap-1.5">
                                    {testimonialList.map((_, i) => (
                                        <button
                                            key={i}
                                            onClick={() => setActiveTestimonial(i)}
                                            aria-label={`Slide ${i + 1}`}
                                            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                                                safeTestimonialIndex === i
                                                    ? "w-7 bg-[#c98b08]"
                                                    : "w-2 bg-slate-200 hover:bg-slate-300"
                                            }`}
                                        />
                                    ))}
                                </div>

                                <span className="text-[11px] font-semibold text-slate-400 flex items-center gap-1.5">
                                    <span
                                        className={`size-1.5 rounded-full ${
                                            isTestimonialPaused
                                                ? "bg-amber-400"
                                                : "bg-emerald-500 animate-pulse"
                                        }`}
                                    />
                                    {isTestimonialPaused ? "Paused" : "Auto-Scroll"}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
