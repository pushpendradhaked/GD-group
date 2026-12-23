import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ProjectCard from "./ProjectCard";

const AUTO_SCROLL_PX_PER_SEC = 48;

export default function ProjectsShowcase({ items }) {
    const trackRef = useRef(null);
    const scrollPosRef = useRef(0);
    const initializedRef = useRef(false);
    const cooldownActiveRef = useRef(false);
    const cooldownTimerRef = useRef(0);
    const dragStateRef = useRef({ active: false, startX: 0, startScroll: 0, moved: false });
    const suppressClickRef = useRef(false);

    const [isHoverPaused, setIsHoverPaused] = useState(false);
    const [isFocusPaused, setIsFocusPaused] = useState(false);
    const [prefersReducedMotion] = useState(() =>
        typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
    const [isDragging, setIsDragging] = useState(false);

    const count = items.length;
    const isPaused = isHoverPaused || isFocusPaused || prefersReducedMotion || isDragging || count <= 1;

    const triggerScrollCooldown = useCallback((ms) => {
        cooldownActiveRef.current = true;
        window.clearTimeout(cooldownTimerRef.current);
        cooldownTimerRef.current = window.setTimeout(() => {
            cooldownActiveRef.current = false;
        }, ms);
    }, []);

    useEffect(() => () => window.clearTimeout(cooldownTimerRef.current), []);

    const getLoopPeriod = useCallback(() => {
        const track = trackRef.current;
        if (!track || count === 0) return 0;
        const copy0 = track.querySelector('[data-copy-start="0"]');
        const copy1 = track.querySelector('[data-copy-start="1"]');
        return copy0 && copy1 ? copy1.offsetLeft - copy0.offsetLeft : 0;
    }, [count]);

    const applyArchTransforms = useCallback(() => {
        const track = trackRef.current;
        if (!track || count === 0) return;

        const viewportW = track.clientWidth;
        if (viewportW <= 0) return;

        const viewportCenter = track.scrollLeft + viewportW / 2;
        const radius = Math.max(220, viewportW * 0.56);
        const isCompact = viewportW < 640;

        const slots = track.querySelectorAll("[data-arch-slot]");
        slots.forEach((slot) => {
            const slotCenter = slot.offsetLeft + slot.offsetWidth / 2;
            const rawOffset = (slotCenter - viewportCenter) / radius;
            const clampedOffset = Math.max(-1.45, Math.min(1.45, rawOffset));
            const absOffset = Math.min(1, Math.abs(clampedOffset));
            const focus = 1 - absOffset;

            const archPeak = isCompact ? -8 : -16;
            const archDrop = isCompact ? 10 : 22;
            const archY = archPeak * (1 - absOffset * absOffset) + archDrop * (absOffset * absOffset);
            const archRot = -clampedOffset * (isCompact ? 4 : 8);
            const archScale = (isCompact ? 1.02 : 1.045) - (isCompact ? 0.06 : 0.11) * (absOffset * absOffset);
            const imgShift = clampedOffset * (isCompact ? 10 : 18);

            const inner = slot.firstElementChild;
            if (inner instanceof HTMLElement) {
                inner.style.setProperty("--arch-y", `${archY.toFixed(2)}px`);
                inner.style.setProperty("--arch-rot", `${archRot.toFixed(2)}deg`);
                inner.style.setProperty("--arch-scale", archScale.toFixed(4));
                inner.style.setProperty("--arch-focus", focus.toFixed(3));
                inner.style.setProperty("--img-shift", `${imgShift.toFixed(2)}px`);
            }
        });
    }, [count]);

    const ensureLoopPosition = useCallback(() => {
        const track = trackRef.current;
        if (!track || count === 0) return 0;
        const period = getLoopPeriod();
        if (period <= 0) return 0;

        if (!initializedRef.current) {
            track.scrollLeft = period;
            scrollPosRef.current = period;
            initializedRef.current = true;
        }
        return period;
    }, [count, getLoopPeriod]);

    useEffect(() => {
        initializedRef.current = false;
        const frameId = requestAnimationFrame(() => {
            ensureLoopPosition();
            applyArchTransforms();
        });

        const handleResize = () => applyArchTransforms();
        window.addEventListener("resize", handleResize, { passive: true });
        return () => {
            cancelAnimationFrame(frameId);
            window.removeEventListener("resize", handleResize);
        };
    }, [count, ensureLoopPosition, applyArchTransforms]);

    useEffect(() => {
        if (isPaused) return;
        let frameId;
        let lastTime = null;

        const period = ensureLoopPosition();
        if (trackRef.current && period > 0) {
            scrollPosRef.current = trackRef.current.scrollLeft;
        }

        const stepFrame = (now) => {
            const delta = lastTime === null ? 16 : Math.min(50, now - lastTime);
            lastTime = now;

            const track = trackRef.current;
            if (track && !cooldownActiveRef.current) {
                const loopPeriod = getLoopPeriod();
                if (loopPeriod > 0) {
                    scrollPosRef.current += (delta / 1000) * AUTO_SCROLL_PX_PER_SEC;
                    if (scrollPosRef.current >= loopPeriod * 2) {
                        scrollPosRef.current -= loopPeriod;
                    } else if (scrollPosRef.current < loopPeriod * 0.25) {
                        scrollPosRef.current += loopPeriod;
                    }
                    track.scrollLeft = scrollPosRef.current;
                    applyArchTransforms();
                }
            }
            frameId = requestAnimationFrame(stepFrame);
        };

        frameId = requestAnimationFrame(stepFrame);
        return () => cancelAnimationFrame(frameId);
    }, [isPaused, ensureLoopPosition, getLoopPeriod, applyArchTransforms]);

    const handlePointerDown = (event) => {
        if (event.pointerType !== "mouse" || event.button !== 0 || !trackRef.current) return;
        ensureLoopPosition();
        dragStateRef.current = {
            active: true,
            startX: event.clientX,
            startScroll: trackRef.current.scrollLeft,
            moved: false,
        };
        suppressClickRef.current = false;
    };

    const handlePointerMove = (event) => {
        const drag = dragStateRef.current;
        const track = trackRef.current;
        if (!drag.active || !track) return;

        const deltaX = event.clientX - drag.startX;
        if (!drag.moved && Math.abs(deltaX) > 6) {
            drag.moved = true;
            suppressClickRef.current = true;
            setIsDragging(true);
            try {
                track.setPointerCapture(event.pointerId);
            } catch {
                // Ignore if pointer capture is unavailable.
            }
        }

        if (drag.moved) {
            const period = getLoopPeriod();
            let nextLeft = drag.startScroll - deltaX;
            if (period > 0) {
                if (nextLeft < period * 0.25) {
                    nextLeft += period;
                    drag.startScroll += period;
                } else if (nextLeft >= period * 2) {
                    nextLeft -= period;
                    drag.startScroll -= period;
                }
            }
            track.scrollLeft = nextLeft;
            scrollPosRef.current = nextLeft;
            applyArchTransforms();
        }
    };

    const endDrag = (event) => {
        const drag = dragStateRef.current;
        if (!drag.active) return;
        drag.active = false;
        if (drag.moved) {
            setIsDragging(false);
            triggerScrollCooldown(700);
            try {
                trackRef.current?.releasePointerCapture(event.pointerId);
            } catch {
                // Ignore if not captured.
            }
            requestAnimationFrame(() => {
                suppressClickRef.current = false;
            });
        } else {
            suppressClickRef.current = false;
        }
    };

    const handleClickCapture = (event) => {
        if (suppressClickRef.current) {
            event.preventDefault();
            event.stopPropagation();
            suppressClickRef.current = false;
        }
    };

    const handleTrackScroll = () => {
        const track = trackRef.current;
        if (!track || count === 0) return;

        if (!isDragging && !cooldownActiveRef.current) {
            const period = getLoopPeriod();
            if (period > 0) {
                if (track.scrollLeft >= period * 2) {
                    track.scrollLeft -= period;
                } else if (track.scrollLeft < period * 0.25) {
                    track.scrollLeft += period;
                }
            }
        }

        if (isPaused || cooldownActiveRef.current) {
            scrollPosRef.current = track.scrollLeft;
            applyArchTransforms();
        }
    };

    return (
        <section id="projects" aria-labelledby="projects-title" className="scroll-mt-20 overflow-hidden bg-linear-to-b from-[#fffcf5] via-[#fffdf8] to-white pt-8 pb-5 sm:pt-10 sm:pb-7">
            <div className="mx-auto max-w-7xl px-5 sm:px-6">
                <div className="mb-2 flex flex-wrap items-end justify-between gap-5">
                    <div>
                        <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.19em] text-[#896010]">
                            <span aria-hidden="true" className="h-3 w-8 -skew-x-12 border-x-4 border-[#c98b08] bg-amber-100" />
                            <span>Our Projects</span>
                        </p>
                        <h2 id="projects-title" className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-[#041e4a] sm:text-4xl lg:text-5xl">
                            Premium <span className="font-serif font-medium italic text-[#97630d]">Living Spaces</span>
                        </h2>
                    </div>

                    <Link
                        to="/projects"
                        className="group inline-flex items-center gap-4 rounded-lg bg-[#041e4a] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#0a347a]"
                    >
                        <span>Enquire For All Projects</span>
                        <ArrowRight aria-hidden="true" size={18} className="text-amber-300 motion-safe:transition-transform group-hover:translate-x-1" />
                    </Link>
                </div>
            </div>

            <div
                className="relative mx-auto max-w-360"
                onMouseEnter={() => setIsHoverPaused(true)}
                onMouseLeave={() => setIsHoverPaused(false)}
                onFocusCapture={() => setIsFocusPaused(true)}
                onBlurCapture={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                        setIsFocusPaused(false);
                    }
                }}
            >
                <div className="pointer-events-none absolute inset-y-0 left-0 z-20 hidden w-16 bg-linear-to-r from-[#fffcf5] to-transparent lg:block" />
                <div className="pointer-events-none absolute inset-y-0 right-0 z-20 hidden w-16 bg-linear-to-l from-[#fffcf5] to-transparent lg:block" />

                <section
                    ref={trackRef}
                    aria-label="Scrolling showcase of property categories"
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={endDrag}
                    onPointerCancel={endDrag}
                    onClickCapture={handleClickCapture}
                    onScroll={handleTrackScroll}
                    className={`no-scrollbar flex gap-3 overflow-x-auto px-3 pt-4 pb-6 sm:gap-6 sm:px-6 sm:pt-5 sm:pb-7 lg:gap-7 ${
                        isDragging ? "cursor-grabbing select-none" : "cursor-grab"
                    }`}
                >
                    {[0, 1, 2].map((copyIndex) =>
                        items.map((project, index) => {
                            const keyBase = project.slug || project.id || project.title;
                            return (
                                <div
                                    key={`${copyIndex}-${keyBase}`}
                                    data-arch-slot="true"
                                    data-item-index={index}
                                    data-copy-start={index === 0 ? String(copyIndex) : undefined}
                                    data-card-slot={`${copyIndex}-${index}`}
                                    className="arch-card-slot w-[calc((100%-0.75rem)/2)] shrink-0 sm:w-72 lg:w-74 xl:w-82"
                                >
                                    <div className="arch-card-inner">
                                        <ProjectCard
                                            {...project}
                                            position={index + 1}
                                            decorative={copyIndex !== 1}
                                        />
                                    </div>
                                </div>
                            );
                        })
                    )}
                </section>
            </div>
        </section>
    );
}
