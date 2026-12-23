import { useState } from "react";
import { Mail, MapPin, Phone, Send, CheckCircle2, ExternalLink } from "lucide-react";
import { useSiteData } from "../context/useSiteData";
import { submitEnquiry } from "../lib/api";
import { safeWhatsappUrl } from "../lib/safeLinks";

function isValidEmail(email) {
    const at = email.indexOf("@");
    if (at < 1 || at !== email.lastIndexOf("@") || /\s/.test(email)) return false;

    const dot = email.indexOf(".", at + 2);
    return dot !== -1 && dot < email.length - 1;
}
export default function Contact() {
    const { settings } = useSiteData();
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [serverError, setServerError] = useState("");
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        projectInterest: "Residential Plots",
        message: "",
    });
    const [errors, setErrors] = useState({
        name: "",
        phone: "",
        email: "",
    });

    // Restrict phone strictly to 10 digits
    const handlePhoneChange = (e) => {
        let val = e.target.value.replace(/\D/g, "");
        if (val.startsWith("91") && val.length > 10) val = val.slice(2);
        if (val.startsWith("0")) val = val.slice(1);
        val = val.slice(0, 10);
        setFormData((prev) => ({ ...prev, phone: val }));
        if (errors.phone) setErrors((prev) => ({ ...prev, phone: "" }));
    };

    // Restrict name to alphabets, spaces, dots
    const handleNameChange = (e) => {
        const val = e.target.value.replace(/[^a-zA-Z\s.]/g, "");
        setFormData((prev) => ({ ...prev, name: val }));
        if (errors.name) setErrors((prev) => ({ ...prev, name: "" }));
    };

    const handleEmailChange = (e) => {
        setFormData((prev) => ({ ...prev, email: e.target.value }));
        if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setServerError("");

        const newErrors = { name: "", phone: "", email: "" };
        const trimmedName = formData.name.trim();

        if (!trimmedName) {
            newErrors.name = "कृपया अपना पूरा नाम दर्ज करें";
        } else if (trimmedName.length < 3) {
            newErrors.name = "नाम कम से कम 3 अक्षरों का होना चाहिए";
        }

        if (!formData.phone) {
            newErrors.phone = "कृपया 10 अंकों का मोबाइल नंबर दर्ज करें";
        } else if (formData.phone.length !== 10) {
            newErrors.phone = `मोबाइल नंबर 10 अंकों का होना चाहिए (अभी ${formData.phone.length} अंक हैं)`;
        } else if (!/^[6-9]\d{9}$/.test(formData.phone)) {
            newErrors.phone = "अमान्य नंबर! मोबाइल नंबर 6, 7, 8 या 9 से शुरू होना चाहिए";
        }

        const email = formData.email.trim();
        if (email && !isValidEmail(email)) {
            newErrors.email = "कृपया मान्य ईमेल आईडी दर्ज करें (e.g. name@gmail.com)";
        }

        if (newErrors.name || newErrors.phone || newErrors.email) {
            setErrors(newErrors);
            return;
        }

        setSubmitting(true);
        try {
            await submitEnquiry({
                name: trimmedName,
                phone: formData.phone,
                email: email || null,
                project_interest: formData.projectInterest,
                message: formData.message.trim() || null,
            });
            setSubmitted(true);
        } catch (err) {
            if (err?.status === 422 && err?.errors) {
                setErrors({
                    name: err.errors.name?.[0] || "",
                    phone: err.errors.phone?.[0] || "",
                    email: err.errors.email?.[0] || "",
                });
            } else {
                setServerError(err?.message || "Unable to submit enquiry right now. Please try again.");
            }
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="bg-white text-slate-800 antialiased selection:bg-[#c98b08] selection:text-white">
            {/* Header Banner */}
            <section className="relative overflow-hidden bg-linear-to-b from-blue-900 via-[#062c7a] to-[#041e4a] py-10 text-white sm:py-12">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,139,8,0.2),transparent_50%)]" />
                <div className="relative mx-auto max-w-7xl px-5 text-center">
                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#c98b08]">
                        GET IN TOUCH
                    </p>
                    <h1 className="mt-3 font-heading text-3xl font-black uppercase tracking-tight text-white sm:text-5xl">
                        <span className="text-[#c98b08]">Girisha Dham Group</span>
                    </h1>
                    <p className="mx-auto mt-4 max-w-2xl text-base text-blue-100/90 sm:text-lg">
                        Have questions about our plots, flats, villas or commercial projects? Call us directly at{" "}
                        <span className="font-bold text-amber-300">{settings.phone_display}</span>.
                    </p>
                </div>
            </section>

            {/* Main Contact Section */}
            <section className="py-10 sm:py-12">
                <div className="mx-auto max-w-7xl px-5">
                    <div className="grid gap-12 lg:grid-cols-12">
                        {/* Left: Contact Info Cards */}
                        <div className="lg:col-span-5 space-y-6">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-widest text-[#c98b08]">
                                    DIRECT CONTACT ━━━━━
                                </p>
                                <h2 className="mt-2 text-2xl font-black text-[#092a72] sm:text-3xl">
                                    We&apos;re Here to Help You
                                </h2>
                                <p className="mt-3 text-sm text-slate-600 leading-relaxed sm:text-base">
                                    Reach out to our dedicated real estate advisors for site visit booking, layout maps, and investment consultation.
                                </p>
                            </div>

                            {/* Phone Card */}
                            <a
                                href={`tel:${settings.phone_raw}`}
                                className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50/80 p-5 transition-all duration-300 hover:border-[#c98b08] hover:bg-white hover:shadow-lg"
                            >
                                <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-amber-100 text-[#c98b08] transition-colors group-hover:bg-[#c98b08] group-hover:text-white">
                                    <Phone size={22} />
                                </div>
                                <div>
                                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                        Call Us Directly
                                    </p>
                                    <p className="text-lg font-bold text-slate-900 group-hover:text-[#c98b08] transition-colors">
                                        {settings.phone_display}
                                    </p>
                                    <p className="text-xs text-slate-500 mt-0.5">
                                        {settings.working_hours}
                                    </p>
                                </div>
                            </a>

                            {/* Email Card */}
                            <a
                                href={`mailto:${settings.email}`}
                                className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50/80 p-5 transition-all duration-300 hover:border-[#063598] hover:bg-white hover:shadow-lg"
                            >
                                <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-blue-100 text-[#063598] transition-colors group-hover:bg-[#063598] group-hover:text-white">
                                    <Mail size={22} />
                                </div>
                                <div>
                                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                        Email Us
                                    </p>
                                    <p className="text-base font-bold text-slate-900 group-hover:text-[#063598] transition-colors">
                                        {settings.email}
                                    </p>
                                    <p className="text-xs text-slate-500 mt-0.5">
                                        Official inquiries & proposals
                                    </p>
                                </div>
                            </a>

                            {/* Address Card */}
                            <a
                                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.office_address || "B-181 Vidhan Sabha Nagar, 200 Ft Rd, Patrakar Colony, Mansarovar, Jaipur, Rajasthan 302020")}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50/80 p-5 transition-all duration-300 hover:border-[#c98b08] hover:bg-white hover:shadow-lg"
                            >
                                <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-slate-200 text-slate-700 transition-colors group-hover:bg-[#c98b08] group-hover:text-white">
                                    <MapPin size={22} />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                        Head Office
                                    </p>
                                    <p className="text-base font-bold text-slate-900 group-hover:text-[#092a72] transition-colors leading-snug">
                                        {settings.office_address}
                                    </p>
                                    <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                                        <span>RERA Approved: {settings.rera_number}</span>
                                        <span className="text-[#c98b08] font-semibold inline-flex items-center gap-1">
                                            &bull; View Map <ExternalLink size={12} />
                                        </span>
                                    </p>
                                </div>
                            </a>
                        </div>

                        {/* Right: Quick Inquiry Form */}
                        <div className="lg:col-span-7">
                            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 lg:p-10 shadow-xl">
                                <h3 className="text-2xl font-black text-[#092a72]">
                                    Send Us An Enquiry
                                </h3>
                                <p className="mt-1 text-sm text-slate-600">
                                    Fill in your details below and our team will get in touch with you shortly.
                                </p>

                                {submitted ? (
                                    <div className="mt-8 rounded-2xl bg-emerald-50 border border-emerald-200 p-6 text-center animate-fade-in">
                                        <div className="mx-auto grid size-12 place-items-center rounded-full bg-emerald-100 text-emerald-600 mb-3">
                                            <CheckCircle2 size={28} />
                                        </div>
                                        <h4 className="text-lg font-bold text-emerald-900">
                                            Thank you for contacting us!
                                        </h4>
                                        <p className="mt-2 text-sm text-emerald-700">
                                            We have received your enquiry. Our senior advisor will get in touch with you shortly.
                                        </p>
                                        <a
                                            href={safeWhatsappUrl(settings.whatsapp_number, "Hello Girisha Dham Group, I have submitted an inquiry regarding Jaipur projects.")}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white shadow-md hover:bg-[#20ba59] transition"
                                        >
                                            Connect Directly on WhatsApp
                                        </a>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                                        <div className="grid gap-4 sm:grid-cols-2">
                                            {/* Full Name */}
                                            <div>
                                                <div className="flex items-center justify-between mb-1.5">
                                                    <label htmlFor="contact-name" className="block text-xs font-bold uppercase text-slate-700">
                                                        Full Name *
                                                    </label>
                                                    <span className="text-[10px] text-slate-400 font-medium">Letters only</span>
                                                </div>
                                                <input id="contact-name"
                                                    type="text"
                                                    value={formData.name}
                                                    onChange={handleNameChange}
                                                    maxLength={45}
                                                    placeholder="e.g. Ramesh Kumar"
                                                    className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-2 ${
                                                        errors.name
                                                            ? "border-red-400 focus:border-red-500 focus:ring-red-200 bg-red-50/20"
                                                            : "border-slate-300 focus:border-[#c98b08] focus:ring-[#c98b08]/20"
                                                    }`}
                                                />
                                                {errors.name && (
                                                    <p className="mt-1 text-[11px] font-semibold text-red-500 pl-1 animate-fade-in">
                                                        ⚠️ {errors.name}
                                                    </p>
                                                )}
                                            </div>

                                            {/* Mobile Number (Strict 10 Digits) */}
                                            <div>
                                                <div className="flex items-center justify-between mb-1.5">
                                                    <label htmlFor="contact-phone" className="block text-xs font-bold uppercase text-slate-700">
                                                        Mobile Number *
                                                    </label>
                                                    <span
                                                        className={`text-[11px] font-bold select-none ${
                                                            formData.phone.length === 10
                                                                ? "text-emerald-600 font-extrabold"
                                                                : "text-slate-400"
                                                        }`}
                                                    >
                                                        {formData.phone.length === 10
                                                            ? "✓ 10/10 Digits"
                                                            : `${formData.phone.length}/10 Digits`}
                                                    </span>
                                                </div>
                                                <div className="relative flex items-center">
                                                    {/* +91 Country Badge */}
                                                    <span className="absolute left-3 z-10 flex items-center gap-1 rounded-md bg-slate-200/80 px-2 py-1 text-xs font-extrabold text-slate-700 select-none">
                                                        🇮🇳 +91
                                                    </span>
                                                    <input id="contact-phone"
                                                        type="tel"
                                                        inputMode="numeric"
                                                        maxLength={10}
                                                        value={formData.phone}
                                                        onChange={handlePhoneChange}
                                                        placeholder="10-digit mobile number"
                                                        className={`w-full rounded-xl border pl-20 pr-4 py-3 text-sm outline-none font-medium transition focus:ring-2 ${
                                                            errors.phone
                                                                ? "border-red-400 focus:border-red-500 focus:ring-red-200 bg-red-50/20"
                                                                : "border-slate-300 focus:border-[#c98b08] focus:ring-[#c98b08]/20"
                                                        }`}
                                                    />
                                                </div>
                                                {errors.phone && (
                                                    <p className="mt-1 text-[11px] font-semibold text-red-500 pl-1 animate-fade-in">
                                                        ⚠️ {errors.phone}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        <div className="grid gap-4 sm:grid-cols-2">
                                            {/* Email Address */}
                                            <div>
                                                <label htmlFor="contact-email" className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                                                    Email Address (Optional)
                                                </label>
                                                <input id="contact-email"
                                                    type="email"
                                                    value={formData.email}
                                                    onChange={handleEmailChange}
                                                    placeholder="e.g. ramesh@example.com"
                                                    className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-2 ${
                                                        errors.email
                                                            ? "border-red-400 focus:border-red-500 focus:ring-red-200 bg-red-50/20"
                                                            : "border-slate-300 focus:border-[#c98b08] focus:ring-[#c98b08]/20"
                                                    }`}
                                                />
                                                {errors.email && (
                                                    <p className="mt-1 text-[11px] font-semibold text-red-500 pl-1 animate-fade-in">
                                                        ⚠️ {errors.email}
                                                    </p>
                                                )}
                                            </div>

                                            <div>
                                                <label htmlFor="contact-interest" className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                                                    Project Interest
                                                </label>
                                                <select id="contact-interest"
                                                    value={formData.projectInterest}
                                                    onChange={(e) => setFormData({ ...formData, projectInterest: e.target.value })}
                                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-[#c98b08] focus:ring-2 focus:ring-[#c98b08]/20 bg-white cursor-pointer"
                                                >
                                                    <option>Residential Plots</option>
                                                    <option>Luxury Flats</option>
                                                    <option>Premium Villas</option>
                                                    <option>Commercial Spaces</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div>
                                            <label htmlFor="contact-message" className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                                                Message / Requirement
                                            </label>
                                            <textarea id="contact-message"
                                                rows={4}
                                                value={formData.message}
                                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                                placeholder="Tell us about your preferred plot size, budget, or preferred location..."
                                                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-[#c98b08] focus:ring-2 focus:ring-[#c98b08]/20"
                                            />
                                        </div>

                                        {serverError && (
                                            <p className="text-xs font-semibold text-red-600 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
                                                ⚠️ {serverError}
                                            </p>
                                        )}

                                        <button
                                            type="submit"
                                            disabled={submitting}
                                            className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#c98b08] hover:bg-[#b07907] px-6 py-3.5 text-base font-bold text-white shadow-md transition duration-200 cursor-pointer active:scale-98 disabled:opacity-60"
                                        >
                                            <Send size={18} />
                                            <span>{submitting ? "Submitting..." : "Submit Enquiry"}</span>
                                        </button>
                                    </form>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Office Location Map Section */}
            <section className="bg-slate-50 py-10 border-t border-slate-200">
                <div className="mx-auto max-w-7xl px-5">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-widest text-[#c98b08]">
                                VISIT OUR OFFICE ━━━━━
                            </p>
                            <h2 className="mt-1 text-2xl font-black text-[#092a72]">
                                Find Us in Mansarovar, Jaipur
                            </h2>
                            <p className="mt-1 text-sm text-slate-600">
                                {settings.office_address}
                            </p>
                        </div>
                        <a
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.office_address || "B-181 Vidhan Sabha Nagar, 200 Ft Rd, Patrakar Colony, Mansarovar, Jaipur, Rajasthan 302020")}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 self-start sm:self-auto rounded-xl bg-[#092a72] hover:bg-[#061d50] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition"
                        >
                            <MapPin size={15} />
                            <span>Open Directions in Google Maps</span>
                            <ExternalLink size={13} />
                        </a>
                    </div>

                    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md">
                        <iframe
                            title="Girisha Dham Group Head Office Map"
                            src={`https://maps.google.com/maps?q=${encodeURIComponent(settings.office_address || "B-181 Vidhan Sabha Nagar, 200 Ft Rd, Patrakar Colony, Mansarovar, Jaipur, Rajasthan 302020")}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                            className="h-72 sm:h-80 w-full border-0"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                </div>
            </section>
        </div>
    );
}
