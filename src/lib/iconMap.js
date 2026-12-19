import {
    Camera,
    Droplets,
    Dumbbell,
    GraduationCap,
    Landmark,
    Milestone,
    ShieldCheck,
    ShoppingCart,
    Sparkles,
    Trees,
    Zap,
} from "lucide-react";

const ICON_MAP = {
    trees: Trees,
    milestone: Milestone,
    zap: Zap,
    "shield-check": ShieldCheck,
    droplets: Droplets,
    "shopping-cart": ShoppingCart,
    "graduation-cap": GraduationCap,
    landmark: Landmark,
    dumbbell: Dumbbell,
    sparkles: Sparkles,
    camera: Camera,
};

export function getLucideIcon(name, fallback = Sparkles) {
    if (typeof name === "function") return name;
    return ICON_MAP[name] || fallback;
}
