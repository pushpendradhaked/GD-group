import { createContext, useContext } from "react";

export const defaultSettings = {
    company_name: "Girisha Dham Group",
    tagline: "A Bond of Trust",
    rera_number: "RAJ/A/2026/2029",
    phone_display: "+91 77328 88555",
    phone_raw: "+917732888555",
    whatsapp_number: "917023563094",
    email: "info@girishadhamgroup.com",
    office_address: "B-181 Vidhan Sabha Nagar, 200 Ft Rd, Patrakar Colony, Mansarovar, Jaipur, Rajasthan 302020",
    working_hours: "Mon - Sun (9:00 AM - 8:00 PM)",
    brochure_url: "/Girisha-Dham-Group-Brochure.pdf",
    hero_line_1: "TURNING",
    hero_line_2: "LAND INTO A",
    hero_line_3: "BRIGHTER TOMORROW",
    hero_subtitle: "Premium Residential & Commercial Spaces for a Better, Happier Life",
    hero_image: "/images/hero-villa-clean.jpg",
    stat_years_experience: "10",
    stat_happy_customers: "500",
    stat_ongoing_projects: "5",
    stat_legal_transparency: "100",
    about_description:
        "At Girisha Dham Group, we believe in creating more than just spaces. We build communities, relationships and a better tomorrow. With a strong commitment to quality, transparency and customer satisfaction, we are shaping modern living with trust and excellence.",
    about_gate_quote: "A Strong Foundation for Your Better Tomorrow",
    about_gate_image: "/images/about-gate.jpg",
    social_facebook: "https://facebook.com",
    social_instagram: "https://instagram.com",
    social_youtube: "https://youtube.com",
    social_linkedin: "https://linkedin.com",
};

export const SiteContext = createContext({
    settings: defaultSettings,
    categories: [],
    amenities: [],
    testimonials: [],
    loading: false,
});

export function useSiteData() {
    return useContext(SiteContext);
}
