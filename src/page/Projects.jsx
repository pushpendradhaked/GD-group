import { useState, useEffect, useMemo } from "react";
import { useSearchParams, useParams, Link } from "react-router-dom";
import ProjectDetails from "./ProjectDetails";
import { useSiteData } from "../context/useSiteData";
import { fetchProjects, resolveMediaUrl, submitSiteVisit } from "../lib/api";
import {
    ArrowRight,
    Building2,
    Calendar,
    CheckCircle2,
    Landmark,
    MapPin,
    Phone,
    Ruler,
    Search,
    ShieldCheck,
    Sparkles,
    X,
} from "lucide-react";

const fallbackProjects = [
    // ==========================================
    // 1. RESIDENTIAL PLOTS (4 Projects)
    // ==========================================
    {
        id: "plots-enclave",
        category: "plots",
        title: "Girisha Green Enclave (Phase 1 & 2)",
        tagline: "Flagship Plotted Township",
        badge: "RERA Approved • Immediate Registry",
        status: "Immediate Registry Ready",
        image: "/images/plots.jpg?v=1",
        price: "₹18.5 Lakhs*",
        priceLabel: "Plots Starting At",
        ratePerSqYd: "₹18,500 / Sq. Yd.",
        location: "Tonk Road, Near Ring Road, Jaipur",
        sizes: "100, 150, 200, 250 & 500 Sq. Yards",
        roadWidth: "40ft, 60ft & 80ft Asphalt Roads",
        rera: "RAJ/A/2026/2029",
        description:
            "Our flagship plotted township spread across 35+ prime acres on Tonk Road. Features 100% Khatedari clear title deeds, sub-registrar immediate registry, and underground services ready for immediate home construction.",
        highlights: [
            "100% Khatedari Clear Deeds & Immediate Sub-Registrar Registry",
            "Wide 40ft, 60ft & 80ft Asphalt Roads with LED Streetlights",
            "Underground Electrification, Water Lines & Modern Sewerage",
            "Grand Gated Entrance with 24/7 Security & CCTV Coverage",
            "Up to 80% Pre-Approved Loan from SBI, HDFC & ICICI",
            "Over 40% Landscaped Open Green Parks & Radha Krishna Temple Space",
        ],
        amenities: ["Grand Temple", "80ft Main Road", "Underground Cabling", "24/7 Security"],
    },
    {
        id: "plots-royal-city",
        category: "plots",
        title: "Girisha Royal City",
        tagline: "Ajmer Expressway Gated Township",
        badge: "Fast-Selling • Bank Approved",
        status: "80% Plots Sold Out",
        image: "/images/about-gate.jpg?v=1",
        price: "₹24.0 Lakhs*",
        priceLabel: "Plots Starting At",
        ratePerSqYd: "₹21,500 / Sq. Yd.",
        location: "Ajmer Expressway Corridor, Jaipur",
        sizes: "111, 166, 222 & 350 Sq. Yards",
        roadWidth: "60ft Sector Connected Avenue",
        rera: "RAJ/A/2026/2030",
        description:
            "Strategically positioned on the rapidly developing Ajmer Road education and IT corridor. Ideal for investors and end-users looking for guaranteed capital appreciation and premium gated community living.",
        highlights: [
            "Just 15 Minutes Drive from DPS School & Manipal University",
            "High-Growth Appreciation Belt with Rapid Residential Density",
            "Clubhouse with Indoor Games, Gym & Senior Citizen Garden",
            "Individual Water Meter Connection & 24hr Borewell Backup",
            "Pre-Demarcated Concrete Boundary Stones for Every Plot",
            "Instant Mutation & Sub-Registrar Handover on Booking",
        ],
        amenities: ["Clubhouse", "Sports Court", "Children Play Area", "Gated Security"],
    },
    {
        id: "plots-eco-valley",
        category: "plots",
        title: "Girisha Eco Valley Townships",
        tagline: "Eco-Friendly Nature Enclave",
        badge: "Eco-Living • 45% Open Greenery",
        status: "New Phase Launch",
        image: "/images/plots.jpg?v=2",
        price: "₹29.5 Lakhs*",
        priceLabel: "Plots Starting At",
        ratePerSqYd: "₹23,500 / Sq. Yd.",
        location: "Jagatpura Extension, Near Ring Road, Jaipur",
        sizes: "150, 200, 300 & 500 Sq. Yards",
        roadWidth: "50ft & 80ft Tree-Lined Boulevards",
        rera: "RAJ/A/2026/2031",
        description:
            "A serene green plotted retreat designed with rainwater harvesting, Miyawaki forest plantation, solar-powered common areas, and expansive central parks near Jaipur International Airport connectivity.",
        highlights: [
            "45% Dedicated Green Spaces, Jogging Tracks & Meditation Gazebos",
            "Rainwater Harvesting System & Solar Powered Street Lighting",
            "Rapid Proximity to Jagatpura Railway Station & Jaipur Airport",
            "Modern Clubhouse with Swimming Pool & Yoga Pavilion",
            "80% Easy Home Construction Loan Assistance Available",
            "Zero Dispute Legal Record with Full Title Search Report",
        ],
        amenities: ["Jogging Track", "Rainwater Harvesting", "Solar Lights", "Yoga Lawn"],
    },
    {
        id: "plots-prime-meadows",
        category: "plots",
        title: "Girisha Prime Meadows",
        tagline: "Affordable Growth Corridor",
        badge: "High ROI • Budget Friendly",
        status: "Booking Open",
        image: "/images/plots.jpg?v=3",
        price: "₹16.0 Lakhs*",
        priceLabel: "Plots Starting At",
        ratePerSqYd: "₹16,000 / Sq. Yd.",
        location: "Delhi-Jaipur Expressway Corridor, Jaipur",
        sizes: "100, 125, 180 & 250 Sq. Yards",
        roadWidth: "40ft & 60ft Internal Roads",
        rera: "RAJ/A/2026/2032",
        description:
            "An exceptional entry-level investment destination on the booming Delhi-Jaipur industrial corridor. Excellent for mid-term high returns and affordable family home construction.",
        highlights: [
            "Lowest Entry Pricing with High Capital Appreciation Potential",
            "Well Connected to RIICO Industrial Hubs & Logistics Parks",
            "Complete Demarcation & Immediate Physical Possession",
            "Sweet Groundwater & Continuous Electricity Feeder",
            "Freehold Property Rights with Sub-Registrar Registry",
            "Low Down-Payment with Flexible EMI Options",
        ],
        amenities: ["Water Tank", "Security Cabin", "Commercial Shops", "Street Trees"],
    },

    // ==========================================
    // 2. LUXURY FLATS (4 Projects)
    // ==========================================
    {
        id: "flats-heights",
        category: "flats",
        title: "Girisha Heights Residency",
        tagline: "Contemporary High-Rise Living",
        badge: "Ready to Move • Prime Location",
        status: "Ready for Possession",
        image: "/images/flats.jpg?v=1",
        price: "₹42.0 Lakhs*",
        priceLabel: "2 & 3 BHK Starting At",
        ratePerSqYd: "2 & 3 BHK Luxury Residences",
        location: "Mansarovar Extension, Jaipur",
        sizes: "2 BHK (1,150 sq.ft) & 3 BHK (1,680 sq.ft)",
        roadWidth: "60ft Sector Main Road",
        rera: "RAJ/A/2026/2033",
        description:
            "Modern 12-storey residential towers built with earthquake-resistant RCC frame technology. Features panoramic city views, wide balconies, branded interior fittings, and a community rooftop terrace.",
        highlights: [
            "Spacious 2 & 3 BHK Layouts with Vastu-Aligned Architecture",
            "High-Speed Automatic Passenger & Stretcher Lifts with Power Backup",
            "Fully Fitted Modular Kitchen with Granite Platform & Chimney Point",
            "Branded Jaquar / Kohler CP & Premium Vitrified Floor Tiles",
            "Residents Clubhouse, Gymnasium, Badminton Court & Library",
            "Dedicated Covered Stilt Parking for Every Apartment",
        ],
        amenities: ["Gymnasium", "Rooftop Garden", "High-Speed Lifts", "Clubhouse"],
    },
    {
        id: "flats-sky-terraces",
        category: "flats",
        title: "Girisha Sky Terraces",
        tagline: "Ultra-Luxury Sky Residences",
        badge: "New Luxury Launch • Airport Corridor",
        status: "Under Construction (Possession 2027)",
        image: "/images/hero-villa.jpg?v=1",
        price: "₹58.0 Lakhs*",
        priceLabel: "3 & 4 BHK Starting At",
        ratePerSqYd: "3 & 4 BHK Sky Homes",
        location: "Jagatpura, Near Jaipur Airport, Jaipur",
        sizes: "3 BHK (1,850 sq.ft) & 4 BHK (2,400 sq.ft)",
        roadWidth: "100ft Sector Boulevard",
        rera: "RAJ/A/2026/2034",
        description:
            "Jaipur's iconic architectural landmark offering expansive sky deck terraces, infinity swimming pool, smart home automation, and 5-star hospitality styled reception lobbies.",
        highlights: [
            "Private 22ft Extended Sky Balconies with Unobstructed Skyline Views",
            "Rooftop Infinity Edge Pool & Temperature Controlled Jacuzzi",
            "Home Automation Lighting, Digital Door Locks & Video Intercom",
            "Double-Height Air-Conditioned Designer Arrival Lobby",
            "2 Reserved Covered Car Parking Slots with EV Charging Port",
            "80% Bank Loan Approved by SBI, ICICI & Bank of Baroda",
        ],
        amenities: ["Infinity Pool", "Sky Lounge", "EV Charging", "Smart Security"],
    },
    {
        id: "flats-elegance-suites",
        category: "flats",
        title: "Girisha Elegance Suites",
        tagline: "Boutique Low-Density Living",
        badge: "Family Focused • Ready to Move",
        status: "Ready to Move In",
        image: "/images/flats.jpg?v=2",
        price: "₹36.5 Lakhs*",
        priceLabel: "2 BHK Starting At",
        ratePerSqYd: "2 BHK Modern Apartments",
        location: "Vaishali Nagar West, Jaipur",
        sizes: "2 BHK (980 sq.ft to 1,220 sq.ft)",
        roadWidth: "40ft Peaceful Residential Lane",
        rera: "RAJ/A/2026/2035",
        description:
            "A peaceful, low-density boutique residential community featuring only 48 exclusive homes. Enjoy zero space wastage, continuous cross-ventilation, and proximity to premier schools and hospitals.",
        highlights: [
            "Low-Density Living with Only 4 Flats Per Floor for Quiet Privacy",
            "Zero Hallway Wastage Ensuring Maximum Carpet Area Utilization",
            "Piped Cooking Gas (PNG) Connection & 24/7 Water Softener Plant",
            "Children Play Area, Landscaped Podium Garden & Walking Track",
            "Close Proximity to Reputed Schools, Multiplexes & Shopping Malls",
            "Ready for Immediate Registry with Sub-Registrar Sanctions",
        ],
        amenities: ["PNG Gas Line", "Water Softener", "Podium Garden", "CCTV 24/7"],
    },
    {
        id: "flats-grand-panorama",
        category: "flats",
        title: "Girisha Grand Panorama",
        tagline: "Hillview Penthouse Enclave",
        badge: "Exclusive Penthouses • Aravalli View",
        status: "Fast-Track Development",
        image: "/images/flats.jpg?v=3",
        price: "₹68.0 Lakhs*",
        priceLabel: "3 & 4 BHK Duplex Flats",
        ratePerSqYd: "3 & 4 BHK Duplex / Penthouses",
        location: "Sirsi Road / Ajmer Road Bypass, Jaipur",
        sizes: "3 BHK (2,100 sq.ft) & 4 BHK Penthouse (3,100 sq.ft)",
        roadWidth: "80ft Sector Arterial Road",
        rera: "RAJ/A/2026/2036",
        description:
            "Exquisite hilltop residences offering 360-degree panoramic views of the Aravalli hills. Features double-height living rooms, private terrace plunge pools, and bespoke Italian woodwork options.",
        highlights: [
            "Breathtaking Sunrise & Sunset Views of the Scenic Aravalli Range",
            "Grand Double-Height Living Room Ceiling with Floor-to-Ceiling Glass",
            "Private Terrace Plunge Pool for Top-Floor Penthouse Units",
            "Dedicated Banquet Hall for Private Family Celebrations",
            "Multi-Tier Biometric & RFID Security Access at All Entry Points",
            "Flexible Construction-Linked Payment Plans with 80% Bank Loan",
        ],
        amenities: ["Plunge Pool", "Banquet Hall", "Biometric Entry", "Aravalli Views"],
    },

    // ==========================================
    // 3. PREMIUM VILLAS (4 Projects)
    // ==========================================
    {
        id: "villas-royal-grand",
        category: "villas",
        title: "Girisha Royal Grand Villas",
        tagline: "Signature Luxury Duplex Villas",
        badge: "Model Villa Ready • Ultra Luxury",
        status: "Model Villa Ready for Inspection",
        image: "/images/villas.jpg?v=1",
        price: "₹85.0 Lakhs*",
        priceLabel: "3 & 4 BHK Starting At",
        ratePerSqYd: "Duplex Villas (2,450 sq.ft)",
        location: "Tonk Road Gated Corridor, Jaipur",
        sizes: "3 & 4 BHK Duplex (Plot: 160 Sq. Yds | Built-up: 2,450 sq.ft)",
        roadWidth: "60ft Tree-Lined Internal Avenue",
        rera: "RAJ/A/2026/2037",
        description:
            "Magnificent royal duplex villas blending contemporary elegance with Rajasthani architectural heritage. Features independent boundary walls, manicured private lawns, rooftop gazebos, and 2-car porticos.",
        highlights: [
            "Independent Duplex Structure with Personal Freehold Land Ownership",
            "Private Landscaped Front Lawn & Rooftop Open-Air Terrace Gazebo",
            "Imported Italian Marble in Living Areas & Teak Wood Door Frames",
            "Covered Double-Car Portico Parking Inside Villa Boundary",
            "Solar Water Heating System & Rainwater Harvesting Pit Built-In",
            "Access to 5-Acre Township Central Clubhouse & Swimming Pool",
        ],
        amenities: ["Private Lawn", "Terrace Gazebo", "Double Parking", "Italian Marble"],
    },
    {
        id: "villas-whispering-palms",
        category: "villas",
        title: "Girisha Whispering Palms",
        tagline: "Contemporary Courtyard Villas",
        badge: "Private Courtyard • Immediate Possession",
        status: "Possession Ready",
        image: "/images/hero-villa.jpg?v=2",
        price: "₹72.0 Lakhs*",
        priceLabel: "3 BHK Starting At",
        ratePerSqYd: "3 BHK Villas (2,100 sq.ft)",
        location: "Kalwar Road / Ajmer Expressway, Jaipur",
        sizes: "3 BHK Duplex (Plot: 135 Sq. Yds | Built-up: 2,100 sq.ft)",
        roadWidth: "40ft Wide Asphalt Road",
        rera: "RAJ/A/2026/2038",
        description:
            "Charming Mediterranean-styled garden villas with internal open-to-sky courtyards. Experience gentle cross breezes, natural sunshine in every bedroom, and peaceful gated community security.",
        highlights: [
            "Central Open-to-Sky Green Courtyard for Natural Light & Air",
            "Modern Open-Concept Kitchen with Breakfast Counter & Pantry",
            "Spacious Master Suite with Walk-In Closet & Spa-Inspired Bath",
            "Private Terrace with Pergola for Barbecue & Evening Stargazing",
            "Gated Community with 24/7 Security Guards & Controlled Boom Barriers",
            "Ready for Immediate Possession & Sub-Registrar Deed Registration",
        ],
        amenities: ["Courtyard", "Pergola Terrace", "Walk-In Closet", "Boom Barriers"],
    },
    {
        id: "villas-sovereign-estates",
        category: "villas",
        title: "Girisha Sovereign Estates",
        tagline: "Bespoke Royal Mansions",
        badge: "Limited Edition • 18 Exclusive Mansions",
        status: "Limited Edition (Only 18 Mansions)",
        image: "/images/villas.jpg?v=2",
        price: "₹1.25 Crore*",
        priceLabel: "4 & 5 BHK Starting At",
        ratePerSqYd: "4 & 5 BHK Mansions (3,600 sq.ft)",
        location: "Prime Sirsi Road Gated Enclave, Jaipur",
        sizes: "4 & 5 BHK Mansions (Plot: 250 Sq. Yds | Built-up: 3,600 sq.ft)",
        roadWidth: "60ft Boulevard with Ornamental Palms",
        rera: "RAJ/A/2026/2039",
        description:
            "A limited-edition enclave of just 18 bespoke luxury mansions for Jaipur's elite families. Features private swimming plunge pool options, separate servant quarters, private elevator provisions, and home cinema rooms.",
        highlights: [
            "Expansive 3,600 sq.ft Triple-Storey Luxury Mansion Architecture",
            "Private Backyard Swimming Plunge Pool & Wooden Deck",
            "Internal Space Provision for Private Hydraulic Glass Elevator",
            "Separate Domestic Staff / Servant Quarters with Attached Toilet",
            "Dedicated Soundproof Home Cinema & Entertainment Lounge Room",
            "VIP White-Glove Concierge & 24/7 Monitored Perimeter Security",
        ],
        amenities: ["Private Pool", "Home Cinema", "Private Lift Space", "Servant Room"],
    },
    {
        id: "villas-heritage-courtyard",
        category: "villas",
        title: "Girisha Heritage Courtyard",
        tagline: "Rajputana Royal Architecture",
        badge: "Heritage Fusion • Gated Township",
        status: "Fast Construction Phase",
        image: "/images/hero-villa.jpg?v=3",
        price: "₹95.0 Lakhs*",
        priceLabel: "4 BHK Starting At",
        ratePerSqYd: "4 BHK Heritage Villas (2,750 sq.ft)",
        location: "Jagatpura Extension, Jaipur",
        sizes: "4 BHK Luxury Villa (Plot: 180 Sq. Yds | Built-up: 2,750 sq.ft)",
        roadWidth: "50ft Paver Road with Heritage Streetlamps",
        rera: "RAJ/A/2026/2040",
        description:
            "A glorious tribute to Jaipur's pink city architecture featuring sandstone carved jali work, grand entry arches, shaded verandahs, blended seamlessly with modern smart home technologies.",
        highlights: [
            "Handcrafted Sandstone Jali Work & Royal Rajputana Arches",
            "Grand Shaded Verandah Opening into Private Manicured Lawn",
            "4 Master En-Suite Bedrooms with Solid Sheesham Wood Finish",
            "Modern Modular Kitchen with Quartz Island & Utility Area",
            "Walking Distance to Central Krishna Temple & Community Clubhouse",
            "Immediate Sub-Registrar Registry with 100% Freehold Title",
        ],
        amenities: ["Carved Jali Work", "Temple Access", "Heritage Verandah", "Clubhouse"],
    },

    // ==========================================
    // 4. COMMERCIAL SPACES (4 Projects)
    // ==========================================
    {
        id: "commercial-trade-center",
        category: "commercial",
        title: "Girisha Trade Center (GTC)",
        tagline: "High-Visibility Commercial Landmark",
        badge: "Main Road Frontage • 100% Power Backup",
        status: "Ready for Fitouts & Operations",
        image: "/images/commercial.jpg?v=1",
        price: "₹28.0 Lakhs*",
        priceLabel: "Shops Starting At",
        ratePerSqYd: "Retail Shops (180 - 650 sq.ft)",
        location: "Main 100ft Sector Arterial Road, Jaipur",
        sizes: "Retail Shops & Showrooms (180 to 650 sq.ft)",
        roadWidth: "100ft Main Arterial Highway",
        rera: "RAJ/A/2026/2041",
        description:
            "A prime high-street retail destination with maximum frontage on Jaipur's 100ft sector road. Designed for high footfall retail brands, chemist stores, banks, food outlets, and medical clinics.",
        highlights: [
            "High Footfall Catchment of 5,000+ Surrounding Residential Families",
            "Prominent Frontage Facing 100ft Sector Road with High Commuter Traffic",
            "Multi-Level Visitor Parking with Dedicated Valet Drop-Off Zone",
            "100% DG Generator Power Backup for Common Areas & Elevators",
            "Fire Fighting Sprinklers, Smoke Detectors & Safety Approvals",
            "High Rental Yields & Immediate Tenant Occupancy Assistance",
        ],
        amenities: ["100ft Frontage", "Power Backup", "Visitor Parking", "Fire Safety"],
    },
    {
        id: "commercial-capital-plaza",
        category: "commercial",
        title: "Girisha Capital Plaza",
        tagline: "Premium Corporate Business Tower",
        badge: "Grade-A Offices • Glass Facade",
        status: "Under Construction",
        image: "/images/commercial.jpg?v=2",
        price: "₹45.0 Lakhs*",
        priceLabel: "Offices Starting At",
        ratePerSqYd: "Corporate Offices (450 - 2,200 sq.ft)",
        location: "Tonk Road Highway Junction, Jaipur",
        sizes: "Office Suites & Co-Working Floors (450 to 2,200 sq.ft)",
        roadWidth: "120ft Main Highway Service Road",
        rera: "RAJ/A/2026/2042",
        description:
            "Jaipur's state-of-the-art corporate office tower featuring reflective double-glazed glass facades, high-speed elevators, conference facilities, and rooftop cafeterias for established enterprises.",
        highlights: [
            "Grade-A Commercial Building Specifications with Iconic Glass Facade",
            "Double-Height Air-Conditioned Central Entrance Lobby with Turnstiles",
            "4 High-Speed Automatic Elevators & Dedicated Goods Service Lift",
            "Central Air-Conditioning Provisions & High-Speed Optical Fiber Internet",
            "Conference Rooms, Executive Boardroom & Rooftop Cafe for Tenants",
            "Approved for IT / ITES, Law Firms, CA Offices & Corporate HQs",
        ],
        amenities: ["Glass Facade", "Boardroom", "Central AC Provision", "High-Speed Lifts"],
    },
    {
        id: "commercial-boulevard-sco",
        category: "commercial",
        title: "Girisha Boulevard SCO Plots",
        tagline: "Shop-Cum-Office Freehold Plots",
        badge: "Basement + G + 4 Approval • Dual Frontage",
        status: "Commercial Plots Booking Open",
        image: "/images/commercial.jpg?v=3",
        price: "₹65.0 Lakhs*",
        priceLabel: "SCO Plots Starting At",
        ratePerSqYd: "Commercial Plots (80 - 200 Sq. Yds)",
        location: "Ring Road Commercial Corridor, Jaipur",
        sizes: "Commercial SCO Plots (80, 100, 150 & 200 Sq. Yards)",
        roadWidth: "80ft Sector Road with 30ft Service Lane",
        rera: "RAJ/A/2026/2043",
        description:
            "Freehold Shop-Cum-Office (SCO) commercial plots with pre-approved sanctions for Basement + Ground + 4 Upper Floors. Complete autonomy to design your retail ground floor with top-floor rental offices.",
        highlights: [
            "Approved for Commercial Construction: Basement + Ground + 4 Floors",
            "100% Freehold Ownership with Individual Commercial Registry Title",
            "Dual-Side Open Plots with Front & Rear Commercial Access",
            "Broad 30ft Dedicated Front Promenade Parking for Shoppers",
            "Surrounded by Upcoming IT Hubs, Colleges & Mega Townships",
            "Zero Maintenance Charge Autonomy for Individual Plot Owners",
        ],
        amenities: ["B+G+4 Sanctioned", "Freehold Commercial", "Dual Frontage", "Promenade"],
    },
    {
        id: "commercial-nexus-hub",
        category: "commercial",
        title: "Girisha Nexus Hub & Food Court",
        tagline: "Retail & Culinary Destination",
        badge: "Pre-Leased Options • Assured Rental ROI",
        status: "Pre-Leased Investment Units Available",
        image: "/images/commercial.jpg?v=4",
        price: "₹32.0 Lakhs*",
        priceLabel: "Units Starting At",
        ratePerSqYd: "Food Court & Kiosks (120 - 1,500 sq.ft)",
        location: "Ajmer Road Expressway, Jaipur",
        sizes: "Food Court Kiosks, Retail Brands & Anchor Units (120 - 1,500 sq.ft)",
        roadWidth: "80ft Highway Frontage",
        rera: "RAJ/A/2026/2044",
        description:
            "A bustling dining, shopping, and entertainment destination catering to highway travelers and local township residents. Offers pre-leased investment opportunities with consistent monthly rental returns.",
        highlights: [
            "Pre-Leased Commercial Units with Immediate Monthly Rental Inflow",
            "Curated Food Court Floor with Common Air-Conditioned Seating Area",
            "Anchor Tenant Spaces for Supermarkets, Pharmacies & Quick-Bites",
            "Round-the-Clock Security Surveillance & Professional Facility Management",
            "High Highway Visibility with High Footfalls 7 Days a Week",
            "Hassle-Free Commercial Bank Loans & Investor Payment Plans",
        ],
        amenities: ["Pre-Leased ROI", "Food Court", "Anchor Stores", "Highway Catchment"],
    },
];

const categoryTabs = [
    { id: "all", label: "All Projects" },
    { id: "plots", label: "Residential Plots" },
    { id: "flats", label: "Luxury Flats" },
    { id: "villas", label: "Premium Villas" },
    { id: "commercial", label: "Commercial Spaces" },
];

function projectUrl(project) {
    const slug = project.slug?.trim() || project.id;
    return `/projects/${encodeURIComponent(slug)}`;
}
export default function Projects() {
    const { settings } = useSiteData();
    const [searchParams, setSearchParams] = useSearchParams();
    const categoryParam = searchParams.get("category") || "all";
    const { slug } = useParams();
    const activeTab = categoryParam;
    const [searchQuery, setSearchQuery] = useState("");
    const [projectsData, setProjectsData] = useState(fallbackProjects);
    const [categoriesData, setCategoriesData] = useState(categoryTabs);

    // Modal state for "Book Free Site Visit"
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedProject, setSelectedProject] = useState(null);
    const [bookingSubmitting, setBookingSubmitting] = useState(false);
    const [bookingSubmitted, setBookingSubmitted] = useState(false);
    const [bookingServerError, setBookingServerError] = useState("");
    const [bookingData, setBookingData] = useState({
        name: "",
        phone: "",
        date: "",
    });
    const [bookingErrors, setBookingErrors] = useState({
        name: "",
        phone: "",
        date: "",
    });

    const todayDate = new Date().toISOString().split("T")[0];

    useEffect(() => {
        let active = true;
        if (slug) return;
        fetchProjects()
            .then((res) => {
                if (!active) return;
                if (Array.isArray(res.data)) {
                    setProjectsData(
                        res.data.map((p) => ({
                            ...p,
                            priceLabel: p.price_label || p.priceLabel || "",
                            ratePerSqYd: p.rate_per_sq_yd || p.ratePerSqYd || "",
                            roadWidth: p.road_width || p.roadWidth || "",
                            highlights: Array.isArray(p.highlights) ? p.highlights : [],
                            amenities: Array.isArray(p.amenities) ? p.amenities : [],
                        }))
                    );
                }
                if (Array.isArray(res.categories) && res.categories.length > 0) {
                    setCategoriesData([
                        { id: "all", label: "All Projects" },
                        ...res.categories.map((c) => ({ id: c.slug, label: c.title })),
                    ]);
                }
            })
            .catch(() => {
                // Keep fallbackProjects if API is temporarily unavailable
            });
        return () => {
            active = false;
        };
    }, [slug]);

    // Restrict phone strictly to 10 digits
    const handleBookingPhoneChange = (e) => {
        let val = e.target.value.replace(/\D/g, "");
        if (val.startsWith("91") && val.length > 10) val = val.slice(2);
        if (val.startsWith("0")) val = val.slice(1);
        val = val.slice(0, 10);
        setBookingData((prev) => ({ ...prev, phone: val }));
        if (bookingErrors.phone) setBookingErrors((prev) => ({ ...prev, phone: "" }));
    };

    // Restrict name to alphabets and spaces only
    const handleBookingNameChange = (e) => {
        const val = e.target.value.replace(/[^a-zA-Z\s.]/g, "");
        setBookingData((prev) => ({ ...prev, name: val }));
        if (bookingErrors.name) setBookingErrors((prev) => ({ ...prev, name: "" }));
    };

    // Date change
    const handleBookingDateChange = (e) => {
        setBookingData((prev) => ({ ...prev, date: e.target.value }));
        if (bookingErrors.date) setBookingErrors((prev) => ({ ...prev, date: "" }));
    };

    const handleTabChange = (tabId) => {
        setSearchParams(tabId === "all" ? {} : { category: tabId });
    };

    const openSiteVisitModal = (project) => {
        setSelectedProject(project);
        setBookingSubmitted(false);
        setBookingServerError("");
        setBookingErrors({ name: "", phone: "", date: "" });

        // Always keep all fields completely blank - no pre-filled name, phone or date
        setBookingData({
            name: "",
            phone: "",
            date: "",
        });

        setModalOpen(true);
    };

    const handleBookingSubmit = async (e) => {
        e.preventDefault();
        setBookingServerError("");

        const newErrors = { name: "", phone: "", date: "" };
        const trimmedName = bookingData.name.trim();

        if (!trimmedName) {
            newErrors.name = "कृपया अपना पूरा नाम दर्ज करें";
        } else if (trimmedName.length < 3) {
            newErrors.name = "नाम कम से कम 3 अक्षरों का होना चाहिए";
        }

        if (!bookingData.phone) {
            newErrors.phone = "कृपया 10 अंकों का मोबाइल नंबर दर्ज करें";
        } else if (bookingData.phone.length !== 10) {
            newErrors.phone = `मोबाइल नंबर 10 अंकों का होना चाहिए (अभी ${bookingData.phone.length} अंक हैं)`;
        } else if (!/^[6-9]\d{9}$/.test(bookingData.phone)) {
            newErrors.phone = "अमान्य नंबर! मोबाइल नंबर 6, 7, 8 या 9 से शुरू होना चाहिए";
        }

        if (!bookingData.date) {
            newErrors.date = "कृपया विज़िट की तारीख चुनें";
        } else if (bookingData.date < todayDate) {
            newErrors.date = "कृपया आज या आने वाले दिन की तारीख चुनें";
        }

        if (newErrors.name || newErrors.phone || newErrors.date) {
            setBookingErrors(newErrors);
            return;
        }

        setBookingSubmitting(true);
        try {
            await submitSiteVisit({
                project_id: typeof selectedProject?.id === "number" ? selectedProject.id : undefined,
                project_slug: selectedProject?.slug || (typeof selectedProject?.id === "string" ? selectedProject.id : undefined),
                project_title: selectedProject?.title || "Girisha Dham Project",
                name: trimmedName,
                phone: bookingData.phone,
                visit_date: bookingData.date,
            });
            setBookingSubmitted(true);
        } catch (err) {
            if (err?.status === 422 && err?.errors) {
                setBookingErrors({
                    name: err.errors.name?.[0] || "",
                    phone: err.errors.phone?.[0] || "",
                    date: err.errors.visit_date?.[0] || "",
                });
            } else {
                setBookingServerError(err?.message || "Unable to book site visit right now. Please try again.");
            }
        } finally {
            setBookingSubmitting(false);
        }
    };

    // Filter projects based on active tab and search query
    const filteredProjects = useMemo(() => {
        return projectsData.filter((p) => {
            const matchesTab = activeTab === "all" || p.category === activeTab;
            const matchesSearch =
                searchQuery.trim() === "" ||
                (p.title || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
                (p.location || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
                (p.sizes || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
                (p.tagline || "").toLowerCase().includes(searchQuery.toLowerCase());
            return matchesTab && matchesSearch;
        });
    }, [projectsData, activeTab, searchQuery]);

    return (
        <div className="bg-slate-50 text-slate-800 antialiased selection:bg-[#c98b08] selection:text-white">
            {slug ? (
                <ProjectDetails key={slug} slug={slug} settings={settings} onBook={openSiteVisitModal}
                    fallbackProjects={fallbackProjects} />
            ) : (<>
            {/* Header Hero Banner */}
            <section className="relative overflow-hidden bg-gradient-to-b from-[#021533] via-[#052c77] to-[#031d4e] py-10 text-white sm:py-12">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,139,8,0.22),transparent_55%)]" />
                <div className="relative mx-auto max-w-7xl px-5 text-center">
                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#c98b08]">
                        PORTFOLIO OF EXCELLENCE
                    </p>
                    <h1 className="mt-3 font-heading text-3xl font-black uppercase tracking-tight text-white sm:text-5xl lg:text-6xl">
                        Our <span className="text-[#c98b08]">Projects</span>
                    </h1>
                    <p className="mx-auto mt-4 max-w-3xl text-sm sm:text-base text-blue-100/90 leading-relaxed">
                        Discover premier landmark developments in Jaipur &mdash; RERA-approved residential plotted townships, luxury high-rise flats, signature duplex villas, and high-ROI commercial hubs built with 100% legal transparency.
                    </p>

                    {/* Quick Stats Ribbon */}
                    <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-3 sm:gap-6 rounded-2xl border border-white/15 bg-white/10 px-5 py-3 backdrop-blur-md text-xs sm:text-sm font-semibold">
                        <span className="flex items-center gap-1.5 text-amber-300">
                            <ShieldCheck size={16} /> RERA Reg: {settings.rera_number}
                        </span>
                        <span className="hidden sm:inline text-white/30">•</span>
                        <span className="flex items-center gap-1.5 text-white">
                            <CheckCircle2 size={16} className="text-[#c98b08]" /> 100% Immediate Registry
                        </span>
                        <span className="hidden sm:inline text-white/30">•</span>
                        <span className="flex items-center gap-1.5 text-white">
                            <Landmark size={16} className="text-[#c98b08]" /> 80% Bank Loan Pre-Approved
                        </span>
                    </div>
                </div>
            </section>

            {/* Filter Tabs & Search Navigation Bar (Sticky under navbar) */}
            <nav aria-label="Project Categories" className="sticky top-20 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md shadow-xs">
                <div className="mx-auto max-w-7xl px-5 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    {/* Category Tabs */}
                    <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-1">
                        {categoriesData.map((tab) => {
                            const isSelected = activeTab === tab.id;
                            return (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => handleTabChange(tab.id)}
                                    className={`shrink-0 rounded-full px-5 py-2 text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                                        isSelected
                                            ? "bg-[#092a72] text-white shadow-md scale-102"
                                            : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
                                    }`}
                                >
                                    <span>{tab.label}</span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Right: Instant Search */}
                    <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
                        {/* Instant Search Bar */}
                        <div className="relative w-full sm:w-72 shrink-0">
                            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search by location, size, name..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full rounded-full border border-slate-200 bg-slate-50 pl-9 pr-4 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:bg-white focus:border-[#c98b08] focus:outline-none focus:ring-2 focus:ring-[#c98b08]/20"
                            />
                            {searchQuery && (
                                <button
                                    type="button"
                                    onClick={() => setSearchQuery("")}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                                >
                                    <X size={14} />
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </nav>

            {/* Projects Grid Section */}
            <section className="py-8 sm:py-10">
                <div className="mx-auto max-w-7xl px-5">
                    {/* Header Label */}
                    <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-200 pb-4">
                        <div>
                            <h2 className="text-xl sm:text-2xl font-black text-[#092a72]">
                                {activeTab === "all"
                                    ? "All Jaipur Townships & Commercial Centers"
                                    : categoriesData.find((t) => t.id === activeTab)?.label}
                            </h2>
                            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                                Showing active real estate projects in Jaipur
                            </p>
                        </div>

                        <a
                            href={`tel:${settings.phone_raw}`}
                            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#c98b08] hover:text-[#b07907] self-start sm:self-auto"
                        >
                            <Phone size={15} />
                            <span>Direct Project Hotline: {settings.phone_display}</span>
                        </a>
                    </div>

                    {filteredProjects.length === 0 ? (
                        <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center my-8">
                            <Building2 size={48} className="mx-auto text-slate-300 mb-3" />
                            <h3 className="text-lg font-bold text-slate-700">No projects found matching your search.</h3>
                            <p className="text-xs text-slate-500 mt-1">Try resetting your search query or selecting another category.</p>
                            <button
                                type="button"
                                onClick={() => {
                                    setSearchQuery("");
                                    handleTabChange("all");
                                }}
                                className="mt-4 rounded-xl bg-[#092a72] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#071f55]"
                            >
                                View All Projects
                            </button>
                        </div>
                    ) : (
                        /* Project Cards (3-Column Grid) */
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
                            {filteredProjects.map((project) => (
                                <article
                                    key={project.id}
                                    id={project.id}
                                    className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl scroll-mt-32"
                                >
                                    <div>
                                        {/* Top Image with Badges */}
                                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                                            <img
                                                src={resolveMediaUrl(project.image)}
                                                alt={project.title}
                                                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

                                            {/* Top Left Badge */}
                                            <div className="absolute top-3 left-3 z-10 inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-[#092a72]/90 px-3 py-0.5 text-[11px] font-bold text-amber-300 shadow-md backdrop-blur-md">
                                                <Sparkles size={11} className="text-[#c98b08]" />
                                                <span className="truncate max-w-[160px]">{project.badge}</span>
                                            </div>

                                            {/* Top Right Status Pill */}
                                            <div className="absolute top-3 right-3 z-10 rounded-full bg-emerald-500/90 text-white px-2.5 py-0.5 text-[10px] font-bold shadow-md backdrop-blur-md">
                                                {project.status}
                                            </div>

                                            {/* Bottom Overlay Price on Image */}
                                            <div className="absolute bottom-3 inset-x-3 z-10 flex items-end justify-between text-white">
                                                <div>
                                                    <p className="text-[10px] uppercase tracking-wider text-amber-300 font-semibold leading-tight">
                                                        {project.priceLabel}
                                                    </p>
                                                    <p className="font-heading text-xl sm:text-2xl font-black text-white drop-shadow-md leading-tight">
                                                        {project.price}
                                                    </p>
                                                    <p className="text-[10px] text-slate-200 font-medium">
                                                        {project.ratePerSqYd}
                                                    </p>
                                                </div>
                                                <span className="rounded-lg bg-white/20 px-2 py-0.5 text-[10px] font-bold backdrop-blur-md">
                                                    RERA Verified
                                                </span>
                                            </div>
                                        </div>

                                        {/* Card Body */}
                                        <div className="p-5">
                                            {/* Tagline & Location */}
                                            <div className="flex items-center justify-between gap-1 text-[11px]">
                                                <span className="font-extrabold uppercase tracking-wider text-[#c98b08] truncate max-w-[170px]">
                                                    {project.tagline}
                                                </span>
                                                <span className="inline-flex items-center gap-1 font-semibold text-slate-500 shrink-0">
                                                    <MapPin size={12} className="text-[#092a72]" /> {project.location?.split(",")[0]}
                                                </span>
                                            </div>

                                            {/* Project Title */}
                                            <h3 className="mt-1.5 text-lg font-black text-[#092a72] leading-tight group-hover:text-[#c98b08] transition-colors">
                                                <Link to={projectUrl(project)}>{project.title}</Link>
                                            </h3>

                                            {/* Quick Specs Box */}
                                            <div className="mt-3.5 grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-2.5 border border-slate-200/80 text-xs">
                                                <div className="flex items-center gap-2 min-w-0">
                                                    <div className="grid size-7 shrink-0 place-items-center rounded-lg bg-amber-100 text-[#c98b08]">
                                                        <Ruler size={14} />
                                                    </div>
                                                    <div className="min-w-0">
                                                        <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Configurations</p>
                                                        <p className="text-[11px] font-bold text-slate-800 truncate">{project.sizes?.split("(")[0]}</p>
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-2 min-w-0">
                                                    <div className="grid size-7 shrink-0 place-items-center rounded-lg bg-blue-100 text-[#092a72]">
                                                        <Building2 size={14} />
                                                    </div>
                                                    <div className="min-w-0">
                                                        <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Road Width</p>
                                                        <p className="text-[11px] font-bold text-slate-800 truncate">{project.roadWidth.split(" ")[0]} Wide</p>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Key Highlights (2 points) */}
                                            <div className="mt-3 space-y-1.5 text-xs text-slate-600">
                                                {project.highlights.slice(0, 2).map((h, i) => (
                                                    <div key={i} className="flex items-start gap-1.5 text-[11px]">
                                                        <CheckCircle2 size={13} className="text-emerald-600 shrink-0 mt-0.5" />
                                                        <span className="line-clamp-1">{h}</span>
                                                    </div>
                                                ))}
                                            </div>

                                            {/* Amenity Pills */}
                                            <div className="mt-3 flex flex-wrap gap-1">
                                                {project.amenities.slice(0, 3).map((a) => (
                                                    <span
                                                        key={a}
                                                        className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600"
                                                    >
                                                        ✓ {a}
                                                    </span>
                                                ))}
                                                {project.amenities.length > 3 && (
                                                    <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-400">
                                                        +{project.amenities.length - 3}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    <Link to={projectUrl(project)}
                                          aria-label={`View details for ${project.title}`}
                                          className="mx-5 mt-auto flex items-center justify-between rounded-xl bg-amber-100 px-4 py-3 text-sm font-bold text-[#041e4a] hover:bg-amber-200">
                                        View Details <ArrowRight size={17} />
                                    </Link>
                                    {/* Card Action Buttons (Footer) */}
                                    <div className="p-5 pt-0 border-t border-slate-100 mt-2">
                                        <div className="pt-3 grid grid-cols-2 gap-2">
                                            <button
                                                type="button"
                                                onClick={() => openSiteVisitModal(project)}
                                                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#092a72] hover:bg-[#071f55] py-2.5 text-xs font-bold text-white shadow-sm transition active:scale-98 cursor-pointer"
                                            >
                                                <Calendar size={13} />
                                                <span>Book Visit</span>
                                            </button>

                                            <a
                                                href={`https://wa.me/${settings.whatsapp_number}?text=Hello%20Girisha%20Dham%20Group,%20I%20am%20interested%20in%20${encodeURIComponent(project.title)}.`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] py-2.5 text-xs font-bold text-white shadow-sm transition active:scale-98"
                                            >
                                                <span>WhatsApp</span>
                                            </a>
                                        </div>

                                        <div className="mt-2 flex items-center justify-center text-xs pt-1">
                                            <a
                                                href={`tel:${settings.phone_raw}`}
                                                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#c98b08] hover:text-[#b07907] transition"
                                            >
                                                <Phone size={13} />
                                                <span>Direct Helpline: {settings.phone_display}</span>
                                            </a>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Official Bank Approval Strip */}
            <section className="bg-gradient-to-r from-[#031533] via-[#062c7a] to-[#041e4a] py-8 sm:py-10 text-white">
                <div className="mx-auto max-w-7xl px-5">
                    <div className="text-center max-w-3xl mx-auto mb-6">
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#c98b08]">
                            HASSLE-FREE FINANCING
                        </p>
                        <h3 className="mt-2 text-2xl font-black text-white sm:text-3xl">
                            Pre-Approved Bank Home Loans Up to 80%
                        </h3>
                        <p className="mt-2 text-xs sm:text-sm text-blue-100">
                            Girisha Dham townships are vetted and pre-approved by India&apos;s leading financial institutions with minimal paperwork.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-center">
                        {["State Bank of India", "HDFC Bank", "ICICI Bank", "Bank of Baroda", "Punjab National Bank", "Axis Bank"].map((bank) => (
                            <div key={bank} className="rounded-xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-md">
                                <Landmark size={20} className="mx-auto text-[#c98b08] mb-1.5" />
                                <p className="text-xs font-bold text-white">{bank}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            </>)}

            {/* Free Guided Site Visit Booking Modal */}
            {modalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
                    <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-slate-200">
                        {/* Close button */}
                        <button
                            type="button"
                            onClick={() => setModalOpen(false)}
                            aria-label="Close Modal"
                            className="absolute top-5 right-5 grid size-9 place-items-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-900 transition cursor-pointer"
                        >
                            <X size={18} />
                        </button>

                        {bookingSubmitted ? (
                            <div className="py-8 text-center animate-fade-in">
                                <div className="mx-auto grid size-14 place-items-center rounded-full bg-emerald-100 text-emerald-600 mb-4 shadow-sm">
                                    <CheckCircle2 size={32} />
                                </div>
                                <h4 className="text-2xl font-black text-[#092a72]">
                                    Site Visit Confirmed!
                                </h4>
                                <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
                                    Your complimentary VIP site visit has been successfully booked. Our senior property consultant will call you shortly to coordinate your pickup.
                                </p>
                                <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                                    <a
                                        href={`https://wa.me/${settings.whatsapp_number}?text=Hello%20Girisha%20Dham%20Group,%20I%20have%20booked%20a%20site%20visit%20for%20${encodeURIComponent(selectedProject?.title || "Project")}.`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 text-sm font-bold text-white shadow-md hover:bg-[#20ba59] transition"
                                    >
                                        Connect on WhatsApp
                                    </a>
                                    <button
                                        type="button"
                                        onClick={() => setModalOpen(false)}
                                        className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-600 hover:bg-slate-100 transition cursor-pointer"
                                    >
                                        Close
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div>
                                <div className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-bold text-[#c98b08] mb-3">
                                    <Sparkles size={13} /> COMPLIMENTARY SITE TOUR
                                </div>
                                <h3 className="text-2xl font-black text-[#092a72]">
                                    Book Site Visit: {selectedProject?.title}
                                </h3>
                                <p className="mt-1 text-xs sm:text-sm text-slate-600">
                                    Enjoy free AC cab pickup &amp; drop from anywhere in Jaipur, guided by our senior real estate consultants.
                                </p>

                                <form onSubmit={handleBookingSubmit} noValidate className="mt-6 space-y-4">
                                    {/* Full Name */}
                                    <div>
                                        <div className="flex items-center justify-between mb-1">
                                            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                                                Your Full Name *
                                            </label>
                                            <span className="text-[10px] text-slate-400 font-medium">Letters only</span>
                                        </div>
                                        <input
                                            type="text"
                                            placeholder="e.g. Rahul Sharma"
                                            value={bookingData.name}
                                            onChange={handleBookingNameChange}
                                            maxLength={45}
                                            className={`w-full rounded-xl border px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 transition ${
                                                bookingErrors.name
                                                    ? "border-red-400 focus:border-red-500 focus:ring-red-200 bg-red-50/20"
                                                    : "border-slate-200 focus:border-[#c98b08] focus:ring-[#c98b08]/20"
                                            }`}
                                        />
                                        {bookingErrors.name && (
                                            <p className="mt-1 text-[11px] font-semibold text-red-500 pl-1 animate-fade-in">
                                                ⚠️ {bookingErrors.name}
                                            </p>
                                        )}
                                    </div>

                                    {/* Phone Number (Strict 10 Digits) */}
                                    <div>
                                        <div className="flex items-center justify-between mb-1">
                                            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                                                Phone / WhatsApp Number *
                                            </label>
                                            <span
                                                className={`text-[11px] font-bold select-none ${
                                                    bookingData.phone.length === 10
                                                        ? "text-emerald-600 font-extrabold"
                                                        : "text-slate-400"
                                                }`}
                                            >
                                                {bookingData.phone.length === 10
                                                    ? "✓ 10/10 Digits"
                                                    : `${bookingData.phone.length}/10 Digits`}
                                            </span>
                                        </div>
                                        <div className="relative flex items-center">
                                            {/* +91 Country Badge */}
                                            <span className="absolute left-3 z-10 flex items-center gap-1 rounded-md bg-slate-200/80 px-2 py-1 text-xs font-extrabold text-slate-700 select-none">
                                                🇮🇳 +91
                                            </span>
                                            <input
                                                type="tel"
                                                inputMode="numeric"
                                                maxLength={10}
                                                placeholder="10-digit mobile number"
                                                value={bookingData.phone}
                                                onChange={handleBookingPhoneChange}
                                                className={`w-full rounded-xl border pl-20 pr-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 font-medium transition ${
                                                    bookingErrors.phone
                                                        ? "border-red-400 focus:border-red-500 focus:ring-red-200 bg-red-50/20"
                                                        : "border-slate-200 focus:border-[#c98b08] focus:ring-[#c98b08]/20"
                                                }`}
                                            />
                                        </div>
                                        {bookingErrors.phone && (
                                            <p className="mt-1 text-[11px] font-semibold text-red-500 pl-1 animate-fade-in">
                                                ⚠️ {bookingErrors.phone}
                                            </p>
                                        )}
                                    </div>

                                    {/* Preferred Visit Date */}
                                    <div>
                                        <div className="flex items-center justify-between mb-1">
                                            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                                                Preferred Visit Date *
                                            </label>
                                            <span className="text-[10px] text-slate-400 font-medium">Today or future date</span>
                                        </div>
                                        <input
                                            type="date"
                                            min={todayDate}
                                            value={bookingData.date}
                                            onChange={handleBookingDateChange}
                                            className={`w-full rounded-xl border px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 transition ${
                                                bookingErrors.date
                                                    ? "border-red-400 focus:border-red-500 focus:ring-red-200 bg-red-50/20"
                                                    : "border-slate-200 focus:border-[#c98b08] focus:ring-[#c98b08]/20"
                                            }`}
                                        />
                                        {bookingErrors.date && (
                                            <p className="mt-1 text-[11px] font-semibold text-red-500 pl-1 animate-fade-in">
                                                ⚠️ {bookingErrors.date}
                                            </p>
                                        )}
                                    </div>

                                    {bookingServerError && (
                                        <p className="text-xs font-semibold text-red-600 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
                                            ⚠️ {bookingServerError}
                                        </p>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={bookingSubmitting}
                                        className="mt-2 w-full rounded-xl bg-[#c98b08] py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-[#b07907] cursor-pointer active:scale-98 disabled:opacity-60"
                                    >
                                        {bookingSubmitting ? "Booking Site Visit..." : "Confirm My Free Site Visit"}
                                    </button>

                                    <p className="text-[11px] text-center text-slate-500">
                                        🔒 Zero spam guarantee. We will never share your contact details.
                                    </p>
                                </form>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
