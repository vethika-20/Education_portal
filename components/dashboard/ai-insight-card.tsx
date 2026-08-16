type AIInsightCardProps = {
    title: string;
    summary: string;
};

export function AIInsightCard({ title, summary }: AIInsightCardProps) {
    return (
        <div className="card ai-glow p-5">
            <h3 className="text-base font-semibold text-on-surface">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-on-surface-variant">{summary}</p>
        </div>
    );
}
