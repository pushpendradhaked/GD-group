import { useEffect } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";

import { SiteProvider } from "./context/SiteContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import AutoLoginModal from "./components/AutoLoginModal";

import Home from "./page/Home";
import About from "./page/About";
import Projects from "./page/Projects";
import Amenities from "./page/Amenities";
import Contact from "./page/Contact";

function ScrollToTop() {
    const { pathname } = useLocation();
    useEffect(() => {
        try {
            window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        } catch {
            window.scrollTo(0, 0);
        }
    }, [pathname]);
    return null;
}

export default function App() {
    return (
        <SiteProvider>
            <div className="flex min-h-screen flex-col bg-white overflow-x-clip w-full max-w-full">
                <ScrollToTop />
                <Navbar />
                <main className="flex-1 w-full max-w-full pt-20">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/projects" element={<Projects />} />
                        <Route path="/projects/:slug" element={<Projects key="details" />} />
                        <Route path="/property/:slug" element={<Projects key="details" />} />
                        <Route path="/project/:slug" element={<Projects key="details" />} />
                        <Route path="/photo-gallery" element={<Amenities />} />
                        <Route path="/amenities" element={<Amenities />} />
                        <Route path="/contact" element={<Contact />} />
                        <Route path="*" element={
                            <div className="px-5 py-24 text-center">
                                <h1 className="text-3xl font-bold text-[#041e4a]">Page not found</h1>
                                <Link className="mt-5 inline-block font-bold text-blue-800 underline" to="/projects">Browse all projects</Link>
                            </div>
                        } />
                    </Routes>
                </main>
                <Footer />
                <WhatsAppButton />
                <AutoLoginModal />
            </div>
        </SiteProvider>
    );
}
