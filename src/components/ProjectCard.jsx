import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { resolveMediaUrl } from "../lib/api";

export default function ProjectCard({ id, slug, image, title, subtitle, position }) {
    return (
        <Link
            to={`/projects?category=${slug || id || "all"}`}
            aria-label={`View details for ${title}`}
            className="group relative isolate flex min-h-72 flex-col justify-end overflow-hidden rounded-2xl bg-[#041e4a] text-white shadow-lg shadow-blue-950/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-600 sm:min-h-80 lg:even:translate-y-6 xl:min-h-96"
        >
            <img src={resolveMediaUrl(image)} alt="" loading="lazy"
                className="absolute inset-0 -z-20 size-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-110 motion-safe:group-focus-visible:scale-110" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#021432] via-[#021432]/75 via-25% to-transparent to-70%" />
            <span aria-hidden="true" className="absolute left-0 top-5 flex items-center gap-2 rounded-r-sm border-r-4 border-amber-300 bg-[#041e4a]/90 py-1.5 pl-4 pr-3 text-sm font-bold tabular-nums tracking-widest text-amber-200 [clip-path:polygon(0_0,100%_0,88%_100%,0_100%)]">
                {String(position).padStart(2, "0")}
            </span>
            <div className="p-5 lg:p-4 xl:p-6">
                <div className="mb-4 flex items-center gap-3">
                    <span className="h-px flex-1 bg-gradient-to-r from-amber-300 to-white/30" />
                    <span className="grid size-10 place-items-center rounded-full border border-amber-200/80 bg-[#041e4a]/65 text-amber-200 transition-colors group-hover:bg-amber-300 group-hover:text-[#041e4a] group-focus-visible:bg-amber-300 group-focus-visible:text-[#041e4a]">
                        <ArrowUpRight size={21} aria-hidden="true" />
                    </span>
                </div>
                <h3 className="break-words text-xl font-bold leading-tight tracking-tight xl:text-[1.375rem]">{title}</h3>
                <p className="mt-1.5 break-words text-sm text-blue-50">{subtitle}</p>
            </div>
        </Link>
    );
}