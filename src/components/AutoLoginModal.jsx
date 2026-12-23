import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
    CheckCircle2,
    ShieldCheck,
    Sparkles,
    User,
    X,
    Building2,
    ArrowRight,
} from "lucide-react";
import { submitBuyerLead } from "../lib/api";
import { safeWhatsappUrl } from "../lib/safeLinks";
import { useSiteData } from "../context/useSiteData";

function getNameError(trimmedName) {
    if (!trimmedName) return "कृपया अपना पूरा नाम दर्ज करें";
    if (trimmedName.length < 3) return "नाम कम से कम 3 अक्षरों का होना चाहिए";
    return "";
}

function getPhoneError(phone) {
    if (!phone) return "कृपया 10 अंकों का मोबाइल नंबर दर्ज करें";
    if (phone.length !== 10) return `मोबाइल नंबर 10 अंकों का होना चाहिए (अभी ${phone.length} अंक हैं)`;
    if (!/^[6-9]\d{9}$/.test(phone)) return "अमान्य नंबर! मोबाइल नंबर 6, 7, 8 या 9 से शुरू होना चाहिए";
    return "";
}

function getLeadSubmissionRejection(err) {
    if (err?.status === 422) {
        const nameErr = err.errors?.name?.[0] || "";
        const phoneErr = err.errors?.phone?.[0] || "";
        return {
            fieldErrors: { name: nameErr, phone: phoneErr },
            serverMessage: nameErr || phoneErr ? "" : (err.message || "Please check your details and try again."),
        };
    }

    if (err?.status === 429) {
        return {
            fieldErrors: null,
            serverMessage: err.message || "Too many submissions. Please wait a minute before trying again.",
        };
    }

    return null;
}

function rememberBuyerPromptCompletion() {
    try {
        localStorage.removeItem("girisha_user");
        localStorage.setItem("girisha_buyer_prompt_completed", "1");
        window.dispatchEvent(new Event("girisha_auth_changed"));
    } catch (err) {
        console.error("Error saving user:", err);
    }
}

export default function AutoLoginModal() {
    const location = useLocation();
    const { settings } = useSiteData();
    const [isOpen, setIsOpen] = useState(false);
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [interest, setInterest] = useState("Residential Plots");
    const [website, setWebsite] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [serverError, setServerError] = useState("");
    const [errors, setErrors] = useState({ name: "", phone: "" });

    // Clean and restrict phone to max 10 digits only
    const handlePhoneChange = (e) => {
        let val = e.target.value.replace(/\D/g, "");
        if (val.startsWith("91") && val.length > 10) val = val.slice(2);
        if (val.startsWith("0")) val = val.slice(1);
        val = val.slice(0, 10);
        setPhone(val);
        if (errors.phone) setErrors((prev) => ({ ...prev, phone: "" }));
    };

    // Clean name to alphabets and spaces only
    const handleNameChange = (e) => {
        const val = e.target.value.replace(/[^a-zA-Z\s.]/g, "");
        setName(val);
        if (errors.name) setErrors((prev) => ({ ...prev, name: "" }));
    };

    // Give guests 25 seconds to browse the homepage before prompting.
    useEffect(() => {
        try {
            localStorage.removeItem("girisha_user");
            const completedPrompt = localStorage.getItem("girisha_buyer_prompt_completed") === "1";

            // If on home page and not signed in, automatically open login modal
            const isHomePage = location.pathname === "/" || location.pathname === "";
            if (isHomePage && !completedPrompt) {
                const timer = setTimeout(() => {
                    setIsOpen(true);
                }, 25_000);
                const cancelPrompt = () => clearTimeout(timer);
                window.addEventListener("open_login_modal", cancelPrompt, { once: true });
                return () => {
                    cancelPrompt();
                    window.removeEventListener("open_login_modal", cancelPrompt);
                };
            }
        } catch (err) {
            console.error("Storage access error:", err);
        }
    }, [location.pathname]);

    useEffect(() => {
        const handleOpenManual = () => {
            setErrors({ name: "", phone: "" });
            setIsOpen(true);
        };
        window.addEventListener("open_login_modal", handleOpenManual);
        return () => window.removeEventListener("open_login_modal", handleOpenManual);
    }, []);

    const handleLoginSubmit = async (e) => {
        e.preventDefault();
        setServerError("");

        const trimmedName = name.trim();
        const newErrors = {
            name: getNameError(trimmedName),
            phone: getPhoneError(phone),
        };

        if (newErrors.name || newErrors.phone) {
            setErrors(newErrors);
            return;
        }

        const userData = {
            name: trimmedName,
            phone: phone.trim(),
            interest,
            loginAt: new Date().toISOString(),
        };

        setSubmitting(true);
        try {
            await submitBuyerLead({
                name: userData.name,
                phone: userData.phone,
                interest: userData.interest,
                source: "modal",
                website,
            });
        } catch (err) {
            const rejection = getLeadSubmissionRejection(err);
            if (rejection) {
                if (rejection.fieldErrors) setErrors(rejection.fieldErrors);
                if (rejection.serverMessage) setServerError(rejection.serverMessage);
                return;
            }
            
            console.error("Failed to persist buyer lead:", err);
            setServerError("Could not complete sign in. Please try again.");
            return;
        } finally {
            setSubmitting(false);
        }

        rememberBuyerPromptCompletion();
        setSubmitted(true);

        setTimeout(() => {
            setIsOpen(false);
            setSubmitted(false);
        }, 1200);
    };

    const handleSkip = () => {
        setIsOpen(false);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-xs animate-fade-in">
            {/* Compact & Ultra-Sleek Luxury Modal Card */}
            <div className="relative w-full max-w-90 overflow-hidden rounded-2xl sm:rounded-3xl bg-white shadow-[0_20px_50px_rgba(2,21,51,0.35)] border border-amber-300/40 p-5 sm:p-6 transition-all duration-300">
                {/* Top Subtle Golden Accent Line */}
                <div className="absolute top-0 inset-x-0 h-1 bg-linear-to-r from-amber-400 via-[#c98b08] to-amber-500" />

                {/* Close (X) button */}
                <button
                    type="button"
                    onClick={handleSkip}
                    aria-label="Close"
                    className="absolute top-3.5 right-3.5 grid size-7 place-items-center rounded-full bg-slate-100 text-slate-400 hover:bg-slate-200 hover:text-slate-800 transition cursor-pointer"
                >
                    <X size={15} />
                </button>

                {submitted ? (
                    <div className="py-6 text-center animate-fade-in">
                        <div className="mx-auto grid size-12 place-items-center rounded-full bg-emerald-100 text-emerald-600 mb-2.5 shadow-sm">
                            <CheckCircle2 size={26} />
                        </div>
                        <h4 className="text-base font-black text-[#092a72]">
                            Welcome to Girisha Dham!
                        </h4>
                        <p className="mt-1 text-xs text-slate-500">
                            Signed in successfully. Unlocking premium project details...
                        </p>
                    </div>
                ) : (
                    <div>
                        {/* Compact Header */}
                        <div className="flex items-center gap-3 pr-6">
                            <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-linear-to-br from-[#021533] to-[#092a72] text-[#c98b08] shadow-sm">
                                <Building2 size={20} />
                            </div>
                            <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-1.5">
                                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#c98b08]">
                                        Girisha Dham
                                    </span>
                                    <span className="inline-flex items-center gap-0.5 rounded-full bg-amber-50 px-1.5 py-0.5 border border-amber-300/80 text-[9px] font-bold text-[#c98b08]">
                                        <Sparkles size={9} /> VIP
                                    </span>
                                </div>
                                <h3 className="text-base font-black text-[#092a72] leading-tight truncate">
                                    Buyer Quick Sign In
                                </h3>
                            </div>
                        </div>

                        <p className="mt-2 text-xs text-slate-500 leading-snug">
                            Sign in to view exclusive Jaipur project price sheets &amp; brochures.
                        </p>

                        {/* Form */}
                        <form onSubmit={handleLoginSubmit} noValidate className="mt-4 space-y-3">
                            {/* Anti-spam honeypot field */}
                            <div aria-hidden="true" className="sr-only">
                                <label htmlFor="buyer-modal-website">Website</label>
                                <input
                                    id="buyer-modal-website"
                                    type="text"
                                    name="website"
                                    tabIndex={-1}
                                    autoComplete="off"
                                    value={website}
                                    onChange={(e) => setWebsite(e.target.value)}
                                />
                            </div>
                            {/* Full Name */}
                            <div>
                                <div className="relative">
                                    <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                    <input
                                        type="text"
                                        placeholder="Your Full Name (e.g. Rahul Sharma)"
                                        value={name}
                                        onChange={handleNameChange}
                                        maxLength={40}
                                        className={`w-full rounded-xl border bg-slate-50/80 pl-9 pr-3 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 font-medium transition ${
                                            errors.name
                                                ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                                                : "border-slate-200 focus:border-[#c98b08] focus:ring-[#c98b08]/20"
                                        }`}
                                    />
                                </div>
                                {errors.name && (
                                    <p className="mt-1 text-[11px] font-semibold text-red-500 pl-1 animate-fade-in">
                                        ⚠️ {errors.name}
                                    </p>
                                )}
                            </div>

                            {/* Phone Number (Strict 10 Digits) */}
                            <div>
                                <div className="relative flex items-center">
                                    {/* +91 Country Code Badge */}
                                    <span className="absolute left-2.5 z-10 flex items-center gap-1 rounded-md bg-slate-200/80 px-1.5 py-0.5 text-[10px] font-extrabold text-slate-700 select-none">
                                        🇮🇳 +91
                                    </span>
                                    <input
                                        type="tel"
                                        inputMode="numeric"
                                        maxLength={10}
                                        placeholder="10-digit mobile number"
                                        value={phone}
                                        onChange={handlePhoneChange}
                                        className={`w-full rounded-xl border bg-slate-50/80 pl-16 pr-14 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 font-medium transition ${
                                            errors.phone
                                                ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                                                : "border-slate-200 focus:border-[#c98b08] focus:ring-[#c98b08]/20"
                                        }`}
                                    />
                                    {/* Live Digit Counter / Valid Indicator */}
                                    <span
                                        className={`absolute right-2.5 text-[10px] font-bold select-none ${
                                            phone.length === 10
                                                ? "text-emerald-300 font-extrabold"
                                                : "text-slate-400"
                                        }`}
                                    >
                                        {phone.length === 10 ? "✓ 10/10" : `${phone.length}/10`}
                                    </span>
                                </div>
                                {errors.phone && (
                                    <p className="mt-1 text-[11px] font-semibold text-red-500 pl-1 animate-fade-in">
                                        ⚠️ {errors.phone}
                                    </p>
                                )}
                            </div>

                            {/* Project Interest */}
                            <div>
                                <select
                                    value={interest}
                                    onChange={(e) => setInterest(e.target.value)}
                                    className="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2.5 text-xs font-semibold text-slate-800 focus:bg-white focus:border-[#c98b08] focus:outline-none focus:ring-2 focus:ring-[#c98b08]/20 transition cursor-pointer"
                                >
                                    <option value="Residential Plots">Residential Plots (100 - 500 Sq. Yds)</option>
                                    <option value="Luxury Flats">Luxury Flats (2 &amp; 3 BHK)</option>
                                    <option value="Premium Villas">Premium Villas (3 &amp; 4 BHK)</option>
                                    <option value="Commercial Spaces">Commercial SCO &amp; Shops</option>
                                </select>
                            </div>

                            {serverError && (
                                <p className="text-[11px] font-semibold text-red-500 pl-1">⚠️ {serverError}</p>
                            )}

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={submitting}
                                className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-linear-to-r from-[#c98b08] via-[#ba8007] to-[#a06e05] py-2.5 text-xs font-bold text-white shadow-md shadow-amber-500/20 hover:brightness-105 active:scale-98 transition cursor-pointer disabled:opacity-60"
                            >
                                <span>{submitting ? "Signing In..." : "Sign In & Continue"}</span>
                                <ArrowRight size={14} />
                            </button>

                            {/* Fast One-Tap WhatsApp Sign In */}
                            <a
                                href={safeWhatsappUrl(settings.whatsapp_number, `Hello Girisha Dham Group, I would like to sign in and view project details for ${interest}.`)}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={async (event) => {
                                    if (submitting) {
                                        event.preventDefault();
                                        return;
                                    }
                                    setServerError("");
                                    setSubmitting(true);
                                    try {
                                        await submitBuyerLead({
                                            name: name.trim().length >= 3 ? name.trim() : "WhatsApp Visitor",
                                            phone: phone.length === 10 ? phone : "WhatsApp",
                                            interest,
                                            source: "whatsapp",
                                            website,
                                        });
                                        rememberBuyerPromptCompletion();
                                        setIsOpen(false);
                                    } catch (err) {
                                        setServerError(getLeadSubmissionRejection(err)?.serverMessage || "Could not complete sign in. Please try again.");
                                    } finally {
                                        setSubmitting(false);
                                    }
                                }}
                                className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50/70 hover:bg-emerald-100/70 py-2 text-[11px] font-bold text-emerald-800 transition"
                            >
                                <span className="size-2 rounded-full bg-[#25D366]" />
                                <span>Fast Sign In with WhatsApp</span>
                            </a>

                            {/* Footer Links */}
                            <div className="flex items-center justify-between pt-1 text-[11px]">
                                <button
                                    type="button"
                                    onClick={handleSkip}
                                    className="text-slate-400 hover:text-slate-600 underline font-medium cursor-pointer"
                                >
                                    Skip &amp; browse as guest
                                </button>
                                <span className="text-slate-400 flex items-center gap-1 font-semibold text-[10px]">
                                    <ShieldCheck size={12} className="text-[#c98b08]" /> RERA Approved
                                </span>
                            </div>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
}
