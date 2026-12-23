import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { resolveMediaUrl } from "../lib/api";

export default function ProjectCard({
    id,
    slug,
    image,
    title,
    subtitle,
    position,
    decorative = false,
    className = "",
}) {
    return (
        <Link
            to={`/projects?category=${slug || id || "all"}`}
            aria-label={decorative ? undefined : `View details for ${title}`}
            aria-hidden={decorative || undefined}
            tabIndex={decorative ? -1 : undefined}
            draggable={false}
            className={`project-showcase-card group relative isolate flex min-h-60 flex-col justify-end overflow-hidden rounded-2xl border bg-[#041e4a] text-white transition-[border-color,box-shadow] duration-300 hover:border-amber-300/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-600 sm:min-h-80 xl:min-h-96 ${className}`}
        >
            <img
                src={resolveMediaUrl(image)}
                alt=""
                loading="lazy"
                draggable={false}
                className="project-showcase-img pointer-events-none absolute inset-0 -z-20 size-full select-none object-cover"
            />
            <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-[#021432] via-[#021432]/75 via-25% to-transparent to-70%" />
            <span
                aria-hidden="true"
                className="absolute left-0 top-3 flex items-center gap-2 rounded-r-sm border-r-4 border-amber-300 bg-[#041e4a]/90 py-1 pl-3 pr-2.5 text-xs font-bold tabular-nums tracking-widest text-amber-200 [clip-path:polygon(0_0,100%_0,88%_100%,0_100%)] sm:top-5 sm:py-1.5 sm:pl-4 sm:pr-3 sm:text-sm"
            >
                {String(position).padStart(2, "0")}
            </span>
            <div className="p-3.5 sm:p-5 lg:p-4 xl:p-6">
                <div className="mb-2.5 flex items-center gap-2 sm:mb-4 sm:gap-3">
                    <span className="h-px flex-1 bg-linear-to-r from-amber-300 to-white/30" />
                    <span className="grid size-8 place-items-center rounded-full border border-amber-200/80 bg-[#041e4a]/65 text-amber-200 transition-colors group-hover:bg-amber-300 group-hover:text-[#041e4a] group-focus-visible:bg-amber-300 group-focus-visible:text-[#041e4a] sm:size-10">
                        <ArrowUpRight className="size-4 sm:size-5" aria-hidden="true" />
                    </span>
                </div>
                <h3 className="wrap-break-word text-base font-bold leading-tight tracking-tight sm:text-xl xl:text-[1.375rem]">{title}</h3>
                <p className="mt-1 wrap-break-word text-xs text-blue-50 sm:mt-1.5 sm:text-sm">{subtitle}</p>
            </div>
        </Link>
    );
}
