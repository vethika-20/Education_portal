import { cn } from "@/lib/utils/cn";

export function RiskBadge({ level }: { level: "LOW" | "MODERATE" | "HIGH" | "CRITICAL" }) {
    const styles = {
        LOW: "bg-surface-container-highest text-on-surface-variant border-outline-variant/30",
        MODERATE: "bg-secondary-container/20 text-secondary border-secondary/30",
        HIGH: "bg-error-container/40 text-error border-error/30",
        CRITICAL: "bg-error text-white border-error",
    };

    return <span className={cn("inline-flex rounded-full border px-3 py-1 text-xs font-medium", styles[level])}>{level}</span>;
}
