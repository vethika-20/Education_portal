import { cn } from "@/lib/utils/cn";

type StatCardProps = {
    label: string;
    value: string;
    helper?: string;
    colorClass?: string;
};

export function StatCard({ label, value, helper, colorClass }: StatCardProps) {
    return (
        <div className="card p-5">
            <p className="text-sm text-on-surface-variant">{label}</p>
            <h3 className={cn("mt-2 text-3xl font-bold text-on-surface", colorClass)}>{value}</h3>
            {helper ? <p className="mt-1 text-xs text-on-surface-variant">{helper}</p> : null}
        </div>
    );
}
