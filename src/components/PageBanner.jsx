import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function PageBanner({ title }) {
    return (
        <section
            className="relative flex min-h-[200px] items-center justify-center bg-cover bg-center"
            style={{
                backgroundImage: "url('/images/hero-villa.jpg')",
            }}
        >
            <div className="absolute inset-0 bg-[#05265e]/75" />

            <div className="relative z-10 text-center text-white">
                <h1 className="text-4xl font-black md:text-5xl">{title}</h1>

                <div className="mt-4 flex items-center justify-center gap-2">
                    <Link to="/" className="text-yellow-400">
                        Home
                    </Link>

                    <ChevronRight size={17} />

                    <span>{title}</span>
                </div>
            </div>
        </section>
    );
}