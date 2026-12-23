import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Calendar, Check, ChevronLeft, ChevronRight, Expand, MapPin, Phone, X } from "lucide-react";
import { apiRequest, resolveMediaUrl } from "../lib/api";
import { safeWhatsappUrl } from "../lib/safeLinks";

export default function ProjectDetails({ slug, settings, onBook, fallbackProjects }) {
    const [result, setResult] = useState(null);
    const fallback = fallbackProjects.find(item => item.id === slug);

    useEffect(() => {
        const controller = new AbortController();
        apiRequest(`/api/projects/${encodeURIComponent(slug)}`, { signal: controller.signal })
            .then(({ data, gallery = [], related = [] }) => setResult({ project: data || fallback, gallery, related, offline: !data }))
            .catch(error => {
                if (controller.signal.aborted) return;
                const missing = error.status === 404;
                setResult({ project: missing ? null : fallback, missing, offline: true });
            });
        return () => controller.abort();
    }, [slug, fallback]);

    const project = result?.project;
    const title = project?.title;
    useEffect(() => {
        if (!title) return;
        const previous = document.title;
        document.title = `${title} | Girisha Dham Group`;
        return () => { document.title = previous; };
    }, [title]);

    if (!project) {
        return (
            <div className="mx-auto max-w-5xl px-5 py-24 text-center">
                <h1 role="status" className="text-2xl font-bold text-[#041e4a]">
                    {!result ? "Loading property..." : result.missing ? "Property not found" : "Property details are unavailable right now"}
                </h1>
                <Link className="mt-6 inline-block font-bold text-blue-800 underline" to="/projects">Browse all projects</Link>
            </div>
        );
    }

    const related = result.offline
        ? fallbackProjects.filter(item => item.category === project.category && item.id !== slug).slice(0, 3)
        : result.related;
    const facts = [
        ["Available sizes", project.sizes],
        ["Road width", project.road_width || project.roadWidth],
        ["Status", project.status],
        ["RERA number", project.rera],
    ].filter(([, value]) => value);
    const highlights = Array.isArray(project.highlights) ? project.highlights : [];
    const amenities = Array.isArray(project.amenities) ? project.amenities : [];

    return (
        <article className="mx-auto max-w-7xl px-5 pb-16 pt-6 sm:px-8">
            <Link to={`/projects?category=${encodeURIComponent(project.category || "all")}`} className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-[#092a72] hover:underline">
                <ArrowLeft size={16} /> Back to projects
            </Link>
            {result.offline && <p role="status" className="mb-4 rounded-lg bg-amber-100 p-3 text-sm">Showing saved details. Please confirm pricing and availability with our team.</p>}
            <div className="grid overflow-hidden rounded-3xl bg-[#041e4a] text-white shadow-lg lg:grid-cols-[1.25fr_1fr]">
                <div className="relative min-h-60 sm:min-h-80">
                    <img className="absolute inset-0 size-full object-cover" src={resolveMediaUrl(project.image || "/images/plots.jpg")} alt={title} />
                    {project.badge && <p className="absolute left-4 top-4 max-w-[90%] rounded-lg bg-[#041e4a]/95 px-3 py-2 text-xs font-bold text-amber-200">{project.badge}</p>}
                </div>
                <div className="min-w-0 space-y-5 p-6 sm:p-9">
                    {project.tagline && <p className="text-xs font-bold uppercase tracking-widest text-amber-300">{project.tagline}</p>}
                    <h1 className="wrap-break-word text-3xl font-extrabold leading-tight sm:text-4xl">{title}</h1>
                    {project.location && <p className="flex gap-2 text-sm text-blue-100"><MapPin className="shrink-0 text-amber-300" size={18} />{project.location}</p>}
                    <div className="border-t border-white/20 pt-5">
                        <p className="text-sm text-blue-100">{project.price_label || project.priceLabel || "Price"}</p>
                        <p className="mt-1 text-3xl font-bold text-amber-200">{project.price || "On request"}</p>
                        <p className="mt-1 text-sm">{project.rate_per_sq_yd || project.ratePerSqYd}</p>
                    </div>
                    <div className="flex flex-wrap gap-3 text-sm font-bold">
                        <button type="button" onClick={() => onBook(project)} className="flex items-center gap-2 rounded-xl bg-amber-300 px-4 py-3 text-[#041e4a] hover:bg-amber-200"><Calendar size={17} /> Book Site Visit</button>
                        <a className="rounded-xl border border-white/50 px-4 py-3 hover:bg-white/10" href={safeWhatsappUrl(settings.whatsapp_number, "Please share details for " + title)} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                    </div>
                    <a href={`tel:${settings.phone_raw}`} className="inline-flex items-center gap-2 text-sm text-blue-100 hover:underline"><Phone size={15} />{settings.phone_display}</a>
                </div>
            </div>
            <dl className="my-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {facts.map(([label, value]) => <div key={label} className="rounded-xl border border-slate-200 bg-white p-5">
                    <dt className="text-sm text-slate-600">{label}</dt>
                    <dd className="mt-2 wrap-break-word font-bold text-[#041e4a]">{value}</dd>
                </div>)}
            </dl>
            <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
                <div className="space-y-6">
                    {project.description && <section>
                        <h2 className="mb-3 text-2xl font-bold text-[#041e4a]">Overview</h2>
                        <p className="whitespace-pre-line wrap-break-word leading-7 text-slate-700">{project.description}</p>
                    </section>}
                    {highlights.length > 0 && <section>
                        <h2 className="mb-3 text-2xl font-bold text-[#041e4a]">Highlights</h2>
                        <ul className="space-y-3">{highlights.map((text, i) => <li key={i} className="flex gap-3"><Check size={20} className="shrink-0 text-amber-700" />{text}</li>)}</ul>
                    </section>}
                </div>
                {amenities.length > 0 && <section className="self-start rounded-2xl bg-white p-6 shadow-sm">
                    <h2 className="mb-4 text-xl font-bold text-[#041e4a]">Amenities</h2>
                    <ul className="flex flex-wrap gap-2">{amenities.map((text, i) => <li key={i} className="rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-[#092a72]">{text}</li>)}</ul>
                </section>}
            </div>
            <PropertyGallery project={project} gallery={result.gallery || []} />
            {related.length > 0 && (
                <section id="more-properties" className="mt-8 scroll-mt-24 border-t border-slate-200 pt-8">
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        <h2 className="text-2xl font-extrabold text-[#041e4a] sm:text-3xl">More Properties</h2>
                        <Link to="/projects" className="flex items-center gap-2 text-sm font-bold text-[#092a72]">View all projects <ArrowRight size={16} /></Link>
                    </div>
                    <div className="grid gap-5 md:grid-cols-3">
                        {related.map(item => (
                            <Link key={item.id} to={`/projects/${encodeURIComponent(item.slug || item.id)}`}
                                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-lg">
                                <div className="aspect-16/10 overflow-hidden">
                                    <img loading="lazy" src={resolveMediaUrl(item.image || "/images/plots.jpg")} alt=""
                                         className="size-full object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-105" />
                                </div>
                                <div className="flex flex-1 flex-col gap-3 p-5">
                                    <h3 className="text-lg font-bold leading-tight text-[#041e4a]">{item.title}</h3>
                                    {item.location && <p className="flex gap-2 text-sm text-slate-600"><MapPin size={16} className="shrink-0 text-amber-700" />{item.location}</p>}
                                    <div className="mt-auto flex flex-wrap items-end justify-between gap-3 border-t border-slate-100 pt-4">
                                        <p className="font-bold text-[#041e4a]"><span className="block text-xs font-medium text-slate-600">{item.price_label || item.priceLabel}</span>{item.price || "On request"}</p>
                                        <span className="flex items-center gap-2 rounded-lg bg-[#041e4a] px-4 py-2.5 text-sm font-bold text-white group-hover:bg-[#092a72]">View Details <ArrowRight className="text-amber-300" size={16} /></span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            )}
        </article>
    );
}

function PropertyGallery({ project, gallery }) {
    const dialog = useRef(null);
    const [index, setIndex] = useState(0);
    const photos = [...new Map([project, ...gallery].filter(photo => photo.image).map(photo => [photo.image, photo])).values()];
    const photo = photos[index];
    if (!photo) return null;
    const move = step => setIndex(current => (current + step + photos.length) % photos.length);

    return (
        <section className="mt-10 border-t border-slate-200 pt-8">
            <h2 className="mb-5 text-2xl font-extrabold text-[#041e4a] sm:text-3xl">Property Gallery</h2>
            <div className={`grid gap-4 ${photos.length > 1 ? "grid-cols-2 lg:grid-cols-3" : ""}`}>
                {photos.map((item, i) => (
                    <button key={item.image} type="button" aria-label={`Enlarge ${item.title}`}
                            onClick={() => { setIndex(i); dialog.current.showModal(); }}
                            className={`group relative overflow-hidden rounded-2xl bg-slate-900 ${photos.length === 1 ? "aspect-2/1 sm:aspect-3/1" : "aspect-4/3"}`}>
                        <img loading="lazy" src={resolveMediaUrl(item.image)} alt={item.title}
                             className="size-full object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-105" />
                        <span className="absolute bottom-3 right-3 rounded-full bg-[#041e4a]/90 p-2 text-white"><Expand size={18} /></span>
                    </button>
                ))}
            </div>
            <dialog ref={dialog} aria-label="Property photo viewer" className="m-auto w-[94vw] max-w-5xl rounded-2xl bg-[#041e4a] text-white backdrop:bg-black/85"
                    onKeyDown={event => {
                        if (event.key === "ArrowLeft") move(-1);
                        if (event.key === "ArrowRight") move(1);
                    }}>
                <div className="flex items-center justify-between gap-3 px-5 py-3">
                    <p aria-live="polite">{index + 1} / {photos.length} &middot; {photo.title}</p>
                    <button type="button" aria-label="Close gallery" className="p-2" onClick={() => dialog.current.close()}><X /></button>
                </div>
                <img src={resolveMediaUrl(photo.image)} alt={photo.title} className="max-h-[70dvh] w-full bg-black object-contain" />
                {photo.caption && <p className="p-4 text-center text-sm">{photo.caption}</p>}
                {photos.length > 1 && <div className="flex justify-center gap-6 py-3">
                    <button type="button" aria-label="Previous photo" className="rounded-full bg-white/15 p-3" onClick={() => move(-1)}><ChevronLeft /></button>
                    <button type="button" aria-label="Next photo" className="rounded-full bg-white/15 p-3" onClick={() => move(1)}><ChevronRight /></button>
                </div>}
            </dialog>
        </section>
    );
}
