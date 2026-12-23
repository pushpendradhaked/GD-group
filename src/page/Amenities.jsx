import { useState, useMemo, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { useSiteData } from "../context/useSiteData";
import { fetchGallery, resolveMediaUrl } from "../lib/api";
import { safeBrochureUrl, safeWhatsappUrl } from "../lib/safeLinks";
import { getLucideIcon } from "../lib/iconMap";
import {
    ArrowRight,
    Camera,
    CheckCircle2,
    ChevronLeft,
    ChevronRight,
    Download,
    Dumbbell,
    Expand,
    Landmark,
    Milestone,
    Phone,
    Search,
    ShieldCheck,
    Sparkles,
    Trees,
    X,
    Zap,
} from "lucide-react";

// =========================================================================
// Category Tabs for the Amenities Photo Gallery
// =========================================================================
const galleryCategories = [
    { id: "all", label: "All Photos" },
    { id: "nature", label: "Parks & Greenery" },
    { id: "infrastructure", label: "Roads & Layout" },
    { id: "security", label: "Security Gate" },
    { id: "fitness", label: "Sports & Gym" },
    { id: "community", label: "Temple & Lounge" },
];

const fallbackGalleryPhotos = [
    {
        id: "radha-krishna-temple",
        category: "community",
        title: "Grand Sacred Radha Krishna Temple",
        subtitle: "Vedic Sanctum & Lotus Pond",
        badge: "Temple & Community",
        icon: Landmark,
        image: "/images/amenity-temple.jpg",
        caption:
            "Hand-carved white Makrana marble Radha Krishna temple with serene lotus pond, carved pillars, and peaceful community courtyard.",
    },
    {
        id: "gated-entrance",
        category: "security",
        title: "Grand Gated Entrance & 24/7 Security",
        subtitle: "Royal Archway & Manned Guard Cabin",
        badge: "Security Gate",
        icon: ShieldCheck,
        image: "/images/creative/about-gate.jpg",
        caption:
            "Monumental illuminated 'GIRISHA DHAM GROUP' entrance archway with 24/7 manned security cabin, boom barriers, and CCTV surveillance.",
    },
    {
        id: "wide-roads",
        category: "infrastructure",
        title: "80ft & 60ft Wide Asphalt Boulevards",
        subtitle: "Palm-Lined Avenues & LED Street Lights",
        badge: "Roads & Layout",
        icon: Milestone,
        image: "/images/amenity-roads.jpg",
        caption:
            "Heavy-duty wide bitumen roads lined with palm trees, paved walkways, underground electricity cabling, and warm LED street lighting.",
    },
    {
        id: "green-parks",
        category: "nature",
        title: "Landscaped Green Parks & Kids Play Zone",
        subtitle: "40% Open Green Space & Jogging Track",
        badge: "Parks & Greenery",
        icon: Trees,
        image: "/images/amenity-parks.jpg",
        caption:
            "Lush manicured lawns, curved paved jogging tracks, colorful children's adventure play zone, and shaded wooden sit-out gazebos.",
    },
    {
        id: "sports-gym",
        category: "fitness",
        title: "Outdoor Gym & Floodlit Sports Court",
        subtitle: "Calisthenics Arena & Acrylic Court",
        badge: "Sports & Gym",
        icon: Dumbbell,
        image: "/images/amenity-sports-gym.jpg",
        caption:
            "Covered outdoor fitness gym on shock-absorbent turf beside an all-weather floodlit acrylic badminton and pickleball court.",
    },
    {
        id: "garden-gazebo",
        category: "community",
        title: "Evening Gazebo & Community Sit-Out Lounge",
        subtitle: "Ambient Pergola & Senior Citizen Zone",
        badge: "Temple & Community",
        icon: Sparkles,
        image: "/images/amenity-gazebo.jpg",
        caption:
            "Warmly lit wooden pergola lounge surrounded by palm gardens and flowering beds for family evenings and community gatherings.",
    },
    {
        id: "master-township-layout",
        category: "infrastructure",
        title: "Aerial View of Master-Planned Township",
        subtitle: "Demarcated Plots, Clubhouse & Wide Roads",
        badge: "Roads & Layout",
        icon: Milestone,
        image: "/images/creative/plots.jpg",
        caption:
            "Bird's-eye view of cleanly demarcated residential blocks, dual entrance gates, central clubhouse, and green buffer zones.",
    },
    {
        id: "villa-landscape-walkway",
        category: "nature",
        title: "Designer Villa Lawns & Garden Walkways",
        subtitle: "Illuminated Pathways & Eco-Landscaping",
        badge: "Parks & Greenery",
        icon: Trees,
        image: "/images/creative/villas.jpg",
        caption:
            "Architectural stone pathways with bollard lighting, manicured lawns, and tropical palms creating a tranquil resort-style ambience.",
    },
    {
        id: "clubhouse-residences",
        category: "community",
        title: "Luxury Clubhouse & Modern Residences",
        subtitle: "Grand Drop-Off Porch & Poolside Living",
        badge: "Temple & Community",
        icon: Sparkles,
        image: "/images/creative/flats.jpg",
        caption:
            "Contemporary glass-and-timber architecture with landscaped driveway, illuminated entrance porch, and poolside leisure decks.",
    },
];

// Asymmetric Bento Mosaic spans for All Photos view on desktop (zero-gap 4x4 grid)
const bentoGridSpans = [
    "sm:col-span-2 lg:col-span-2 lg:row-span-2", // 1. Hero Temple (2x2)
    "lg:col-span-2 lg:row-span-1",              // 2. Grand Gate (2x1)
    "lg:col-span-1 lg:row-span-1",              // 3. Wide Roads (1x1)
    "lg:col-span-1 lg:row-span-1",              // 4. Green Parks (1x1)
    "lg:col-span-1 lg:row-span-2",              // 5. Sports & Gym (1x2 tall)
    "lg:col-span-2 lg:row-span-1",              // 6. Aerial Layout (2x1 wide)
    "lg:col-span-1 lg:row-span-1",              // 7. Garden Gazebo (1x1)
    "lg:col-span-2 lg:row-span-1",              // 8. Villa Walkways (2x1 wide)
    "lg:col-span-1 lg:row-span-1",              // 9. Luxury Clubhouse (1x1)
];

export default function Amenities() {
    const { settings } = useSiteData();
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [activeIndex, setActiveIndex] = useState(null);
    const [photosData, setPhotosData] = useState(fallbackGalleryPhotos);
    const [categoriesData, setCategoriesData] = useState(galleryCategories);

    useEffect(() => {
        let active = true;
        fetchGallery()
            .then((res) => {
                if (!active) return;
                if (Array.isArray(res.data)) {
                    setPhotosData(res.data);
                }
                if (Array.isArray(res.categories) && res.categories.length > 0) {
                    setCategoriesData([{ id: "all", label: "All Photos" }, ...res.categories]);
                }
            })
            .catch(() => {
                // Keep fallbackGalleryPhotos if API is temporarily unavailable
            });
        return () => {
            active = false;
        };
    }, []);

    const filteredPhotos = useMemo(() => {
        return photosData.filter((item) => {
            const matchesCat =
                selectedCategory === "all" || item.category === selectedCategory;
            const q = searchQuery.trim().toLowerCase();
            const matchesSearch =
                q === "" ||
                (item.title || "").toLowerCase().includes(q) ||
                (item.subtitle || "").toLowerCase().includes(q) ||
                (item.caption || "").toLowerCase().includes(q) ||
                (item.badge || "").toLowerCase().includes(q);
            return matchesCat && matchesSearch;
        });
    }, [photosData, selectedCategory, searchQuery]);

    const closeLightbox = useCallback(() => setActiveIndex(null), []);

    const showPrev = useCallback(() => {
        setActiveIndex((prev) => {
            if (prev === null || filteredPhotos.length === 0) return null;
            return prev === 0 ? filteredPhotos.length - 1 : prev - 1;
        });
    }, [filteredPhotos.length]);

    const showNext = useCallback(() => {
        setActiveIndex((prev) => {
            if (prev === null || filteredPhotos.length === 0) return null;
            return prev === filteredPhotos.length - 1 ? 0 : prev + 1;
        });
    }, [filteredPhotos.length]);

    // Keyboard navigation & body scroll lock while lightbox is open
    useEffect(() => {
        if (activeIndex === null) return;
        document.body.style.overflow = "hidden";

        const handleKeyDown = (e) => {
            if (e.key === "Escape") closeLightbox();
            if (e.key === "ArrowLeft") showPrev();
            if (e.key === "ArrowRight") showNext();
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [activeIndex, closeLightbox, showPrev, showNext]);

    const isBentoMode =
        selectedCategory === "all" && searchQuery.trim() === "";

    const activePhoto =
        activeIndex !== null && filteredPhotos[activeIndex]
            ? filteredPhotos[activeIndex]
            : null;

    return (
        <div className="bg-slate-50 text-slate-800 antialiased selection:bg-[#c98b08] selection:text-white">
            {/* ========================================================= */}
            {/* 1. HERO BANNER */}
            {/* ========================================================= */}
            <section className="relative overflow-hidden bg-gradient-to-b from-[#021533] via-[#052c77] to-[#031d4e] py-10 sm:py-12 text-white">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,139,8,0.22),transparent_55%)] pointer-events-none" />
                <div className="absolute -bottom-16 -left-16 size-72 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />

                <div className="relative mx-auto max-w-7xl px-5 text-center">
                    <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/15 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.25em] text-amber-300 shadow-md backdrop-blur-md">
                        <Camera size={14} className="text-[#c98b08]" /> AMENITIES PHOTO GALLERY
                    </div>

                    <h1 className="mt-4 font-heading text-3xl min-[400px]:text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white drop-shadow-md">
                        Township <span className="text-[#c98b08]">Photo Gallery</span>
                    </h1>

                    <p className="mx-auto mt-3 max-w-3xl text-sm sm:text-base lg:text-lg font-medium text-blue-100/90 leading-relaxed">
                        Browse real views of our landscaped parks, grand gated entrance, wide asphalt roads, Radha Krishna temple, and outdoor fitness zones.
                    </p>

                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold text-blue-100">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 backdrop-blur-sm">
                            <Trees size={14} className="text-emerald-400" /> Over 40% Green Parks
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 backdrop-blur-sm">
                            <Milestone size={14} className="text-amber-400" /> 80ft &amp; 60ft Asphalt Roads
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 backdrop-blur-sm">
                            <Zap size={14} className="text-yellow-400" /> Underground Utilities
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 backdrop-blur-sm">
                            <ShieldCheck size={14} className="text-blue-300" /> 24/7 Gated Security
                        </span>
                    </div>

                    <div className="mt-5 flex items-center justify-center gap-2 text-xs font-semibold text-blue-200">
                        <Link to="/" className="hover:text-amber-300 transition">
                            Home
                        </Link>
                        <span>/</span>
                        <span className="text-amber-400 font-bold">Amenities Gallery</span>
                    </div>
                </div>
            </section>

            {/* ========================================================= */}
            {/* 2. STICKY CATEGORY FILTER & SEARCH BAR */}
            {/* ========================================================= */}
            <nav
                aria-label="Gallery Category Filter"
                className="sticky top-20 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md shadow-xs"
            >
                <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-3 px-4 py-3 sm:px-6">
                    <div className="flex w-full sm:w-auto items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
                        {categoriesData.map((tab) => {
                            const isSelected = selectedCategory === tab.id;
                            return (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => {
                                        setSelectedCategory(tab.id);
                                        setActiveIndex(null);
                                    }}
                                    className={`shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${isSelected
                                        ? "bg-[#092a72] text-white shadow-md scale-102"
                                        : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
                                        }`}
                                >
                                    <span>{tab.label}</span>
                                </button>
                            );
                        })}
                    </div>

                    <div className="relative w-full sm:w-72 shrink-0">
                        <Search
                            size={16}
                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                        />
                        <input
                            type="text"
                            placeholder="Search gallery (temple, park, gate)..."
                            value={searchQuery}
                            onChange={(e) => {
                                setSearchQuery(e.target.value);
                                setActiveIndex(null);
                            }}
                            className="w-full rounded-full border border-slate-200 bg-slate-50 pl-9 pr-8 py-2 text-xs text-slate-800 placeholder-slate-400 focus:bg-white focus:border-[#c98b08] focus:outline-none focus:ring-2 focus:ring-[#c98b08]/20"
                        />
                        {searchQuery && (
                            <button
                                type="button"
                                onClick={() => setSearchQuery("")}
                                aria-label="Clear search"
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                            >
                                <X size={14} />
                            </button>
                        )}
                    </div>
                </div>
            </nav>

            {/* ========================================================= */}
            {/* 3. PHOTO GALLERY GRID */}
            {/* ========================================================= */}
            <section className="py-8 sm:py-10">
                <div className="mx-auto max-w-7xl px-5">
                    <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-200 pb-4">
                        <div>
                            <h2 className="text-xl sm:text-2xl font-black text-[#092a72]">
                                {selectedCategory === "all"
                                    ? "All Township Amenity Photographs"
                                    : categoriesData.find((t) => t.id === selectedCategory)?.label}
                            </h2>
                            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                                Showing {filteredPhotos.length} photos &bull; Click any photo to view full screen
                            </p>
                        </div>

                        <a
                            href={`tel:${settings.phone_raw}`}
                            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#c98b08] hover:text-[#b07907] self-start sm:self-auto"
                        >
                            <Phone size={15} />
                            <span>Book Site Visit: {settings.phone_display}</span>
                        </a>
                    </div>

                    {filteredPhotos.length === 0 ? (
                        <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center my-8 shadow-xs">
                            <Camera size={48} className="mx-auto text-slate-300 mb-3" />
                            <h3 className="text-lg font-bold text-slate-700">
                                No photos found matching your filter.
                            </h3>
                            <p className="text-xs text-slate-500 mt-1">
                                Try clearing your search keyword or switching to All Photos.
                            </p>
                            <button
                                type="button"
                                onClick={() => {
                                    setSearchQuery("");
                                    setSelectedCategory("all");
                                }}
                                className="mt-4 rounded-xl bg-[#092a72] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#071f55] cursor-pointer"
                            >
                                Show All Photos
                            </button>
                        </div>
                    ) : (
                        <div
                            className={
                                isBentoMode
                                    ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[210px] grid-flow-dense gap-4 sm:gap-5"
                                    : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
                            }
                        >
                            {filteredPhotos.map((photo, index) => {
                                const PhotoIcon = getLucideIcon(photo.icon, Camera);
                                const bentoClass = isBentoMode
                                    ? bentoGridSpans[index % bentoGridSpans.length]
                                    : "";
                                const isHeroTile = isBentoMode && index === 0;
                                return (
                                    <button
                                        key={photo.slug || photo.id}
                                        type="button"
                                        onClick={() => setActiveIndex(index)}
                                        className={`group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-900 text-left shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-[#c98b08]/80 hover:shadow-2xl focus:outline-none focus:ring-2 focus:ring-[#c98b08] cursor-pointer ${bentoClass} ${isBentoMode
                                            ? "aspect-[16/10] lg:aspect-auto lg:h-full"
                                            : "aspect-[16/10]"
                                            }`}
                                    >
                                        <div className="relative h-full w-full overflow-hidden">
                                            <img
                                                src={resolveMediaUrl(photo.image)}
                                                alt={photo.title}
                                                loading="lazy"
                                                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/10 transition-opacity duration-300 group-hover:from-black/95" />

                                            {/* Subtle Corner Frame Accent on Hover */}
                                            <span className="pointer-events-none absolute inset-2.5 rounded-xl border border-white/0 transition-all duration-300 group-hover:border-amber-300/35" />

                                            {/* Top Left Category Pill */}
                                            <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-[#092a72]/90 px-3 py-0.5 text-[11px] font-bold text-amber-300 shadow-md backdrop-blur-md">
                                                <PhotoIcon size={11} className="text-[#c98b08]" />
                                                <span>{photo.badge}</span>
                                            </span>

                                            {/* Top Right Photo Number + Expand Hint */}
                                            <div className="absolute top-3 right-3 flex items-center gap-1.5">
                                                <span className="rounded-full bg-black/45 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-300 backdrop-blur-md border border-white/15">
                                                    {String(index + 1).padStart(2, "0")}
                                                </span>
                                                <span className="grid size-8 place-items-center rounded-full bg-black/45 text-white backdrop-blur-md border border-white/20 opacity-85 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#c98b08] group-hover:opacity-100">
                                                    <Expand size={14} />
                                                </span>
                                            </div>

                                            {/* Bottom Caption Overlay */}
                                            <div className="absolute inset-x-4 bottom-4 text-white">
                                                <div className="mb-1.5 h-0.5 w-8 bg-[#c98b08] transition-all duration-300 group-hover:w-14" />
                                                <span className="block text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
                                                    {photo.subtitle}
                                                </span>
                                                <h3
                                                    className={`mt-0.5 font-heading font-black leading-snug text-white drop-shadow-md ${isHeroTile
                                                        ? "text-lg sm:text-2xl"
                                                        : "text-sm sm:text-base"
                                                        }`}
                                                >
                                                    {photo.title}
                                                </h3>
                                            </div>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </div>
            </section>

            {/* ========================================================= */}
            {/* 4. GRAND CTA SHOWCASE BANNER */}
            {/* ========================================================= */}
            <section className="relative overflow-hidden py-12 sm:py-16 text-center text-white bg-[#021430]">
                <div className="absolute inset-0 z-0">
                    <img
                        src="/images/villas.jpg"
                        alt="Girisha Dham Master Township"
                        className="h-full w-full object-cover object-center scale-102 transform duration-1000 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#021430]/95 via-[#042866]/80 to-[#021430]/90" />
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,139,8,0.25),transparent_70%)]" />
                </div>

                <div className="relative z-10 mx-auto max-w-4xl px-5">
                    <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/15 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.25em] text-amber-300 shadow-md backdrop-blur-md">
                        <Sparkles size={14} className="text-[#c98b08]" /> START YOUR LIFESTYLE UPGRADE
                    </div>

                    <h2 className="mt-4 font-heading text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white drop-shadow-md">
                        Experience Everything <span className="text-[#c98b08]">In Person</span>
                    </h2>

                    <p className="mx-auto mt-3 max-w-2xl text-base sm:text-lg text-slate-100 leading-relaxed font-medium">
                        Book a complimentary guided tour of our Jaipur townships and inspect every ready-to-use amenity on-site.
                    </p>

                    <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                        <Link
                            to="/projects"
                            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#c98b08] hover:bg-[#b07907] px-8 py-3.5 text-sm sm:text-base font-bold text-white shadow-xl shadow-amber-600/30 transition-all duration-300 hover:scale-103 active:scale-98 cursor-pointer"
                        >
                            <span>Explore Township Projects</span>
                            <ArrowRight size={18} />
                        </Link>

                        <a
                            href={`tel:${settings.phone_raw}`}
                            className="inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-white/90 bg-white/15 hover:bg-white hover:text-[#041e4a] px-8 py-3.5 text-sm sm:text-base font-bold text-white shadow-xl backdrop-blur-md transition-all duration-300 hover:scale-103 active:scale-98 cursor-pointer"
                        >
                            <Phone size={18} />
                            <span>Call: {settings.phone_display}</span>
                        </a>

                        <a
                            href={resolveMediaUrl(safeBrochureUrl(settings.brochure_url))}
                            download="Girisha-Dham-Group-Brochure.pdf"
                            className="inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-amber-400/80 bg-amber-400/20 hover:bg-amber-400 hover:text-slate-900 px-6 py-3.5 text-sm sm:text-base font-bold text-amber-300 shadow-xl backdrop-blur-md transition-all duration-300 hover:scale-103 active:scale-98"
                        >
                            <Download size={18} />
                            <span>Download Brochure</span>
                        </a>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-blue-100/90">
                        <span className="flex items-center gap-1.5">
                            <CheckCircle2 size={14} className="text-[#c98b08]" /> RERA Approved: {settings.rera_number}
                        </span>
                        <span className="hidden sm:inline text-white/40">&bull;</span>
                        <span className="flex items-center gap-1.5">
                            <CheckCircle2 size={14} className="text-[#c98b08]" /> 100% Khatedari Immediate Registry
                        </span>
                        <span className="hidden sm:inline text-white/40">&bull;</span>
                        <span className="flex items-center gap-1.5">
                            <CheckCircle2 size={14} className="text-[#c98b08]" /> 80% Pre-Approved Bank Loan
                        </span>
                    </div>
                </div>
            </section>

            {/* ========================================================= */}
            {/* 5. FULL-SCREEN PHOTO LIGHTBOX MODAL */}
            {/* ========================================================= */}
            {activePhoto && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={activePhoto.title}
                    onClick={closeLightbox}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-6 backdrop-blur-sm"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-slate-950 shadow-2xl"
                    >
                        {/* Close Button */}
                        <button
                            type="button"
                            onClick={closeLightbox}
                            aria-label="Close photo preview"
                            className="absolute top-3 right-3 z-20 grid size-10 place-items-center rounded-full bg-black/60 text-white border border-white/20 backdrop-blur-md transition hover:bg-[#c98b08] cursor-pointer"
                        >
                            <X size={20} />
                        </button>

                        {/* Main Lightbox Image */}
                        <div className="relative aspect-[16/10] w-full bg-black">
                            <img
                                src={resolveMediaUrl(activePhoto.image)}
                                alt={activePhoto.title}
                                className="h-full w-full object-cover"
                            />

                            {filteredPhotos.length > 1 && (
                                <>
                                    <button
                                        type="button"
                                        onClick={showPrev}
                                        aria-label="Previous photo"
                                        className="absolute left-3 top-1/2 -translate-y-1/2 grid size-10 place-items-center rounded-full bg-black/60 text-white border border-white/20 backdrop-blur-md transition hover:bg-[#c98b08] cursor-pointer"
                                    >
                                        <ChevronLeft size={22} />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={showNext}
                                        aria-label="Next photo"
                                        className="absolute right-3 top-1/2 -translate-y-1/2 grid size-10 place-items-center rounded-full bg-black/60 text-white border border-white/20 backdrop-blur-md transition hover:bg-[#c98b08] cursor-pointer"
                                    >
                                        <ChevronRight size={22} />
                                    </button>
                                </>
                            )}
                        </div>

                        {/* Lightbox Caption Bar */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6 text-white">
                            <div>
                                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                                    <span>{activePhoto.badge}</span>
                                    <span className="text-white/40">&bull;</span>
                                    <span className="text-slate-300">
                                        {activeIndex + 1} / {filteredPhotos.length}
                                    </span>
                                </div>
                                <h3 className="mt-1 font-heading text-lg sm:text-xl font-black text-white">
                                    {activePhoto.title}
                                </h3>
                                <p className="mt-1 text-xs sm:text-sm text-slate-300 leading-relaxed">
                                    {activePhoto.caption}
                                </p>
                            </div>

                            <a
                                href={safeWhatsappUrl(settings.whatsapp_number, `Hello Girisha Dham Group, I would like to visit and see ${activePhoto.title}.`)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#20ba59] px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md transition"
                            >
                                <span>Enquire on WhatsApp</span>
                                <ArrowRight size={15} />
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
