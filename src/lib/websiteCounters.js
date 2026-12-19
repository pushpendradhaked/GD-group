const counters = [
    ["stat_years_experience", 10, "+", "Years of Experience", "Trust & Excellence"],
    ["stat_happy_customers", 500, "+", "Happy Customers", "Satisfied Buyers"],
    ["stat_ongoing_projects", 5, "+", "Ongoing Projects", "Prime Townships"],
    ["stat_legal_transparency", 100, "%", "Legal Transparency", "RERA & Clear Titles"],
];

export function websiteCounters(settings) {
    return counters.map(([key, number, suffix, label, sub]) => ({
        key,
        target: Number(settings[key] ?? number),
        suffix: settings[key + "_suffix"] ?? suffix,
        label: settings[key + "_label"] || label,
        sub: settings[key + "_sub"] ?? sub,
    }));
}
