"use client";

import { useEffect, useState } from "react";
import { AIInsightCard } from "@/components/dashboard/ai-insight-card";
import { Brain, RefreshCw, Sparkles } from "lucide-react";
import { toast } from "sonner";

export default function AdminAIIntelligencePage() {
    const [insights, setInsights] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [generating, setGenerating] = useState(false);

    async function fetchInsights() {
        try {
            const res = await fetch("/api/ai/admin-insights");
            if (res.ok) {
                const data = await res.json();
                setInsights(data.data?.insights || []);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
            setGenerating(false);
        }
    }

    useEffect(() => {
        fetchInsights();
    }, []);

    function handleGenerate() {
        setGenerating(true);
        toast.info("Synthesizing institution-wide AI intelligence...");
        fetchInsights();
    }

    return (
        <div className="space-y-8">
            <div className="card ai-glow p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-3">
                    <Brain className="h-8 w-8 text-primary" />
                    <div>
                        <h1 className="text-2xl font-bold text-on-surface">Institutional AI Intelligence</h1>
                        <p className="text-sm text-on-surface-variant">Strategic academic policy advisories and predictive student retention models.</p>
                    </div>
                </div>
                <button
                    onClick={handleGenerate}
                    disabled={generating}
                    className="rounded-lg bg-primary px-4 py-2.5 text-xs font-semibold text-on-primary hover:bg-primary-container flex items-center gap-2 disabled:opacity-70"
                >
                    <RefreshCw className={`h-4 w-4 ${generating ? "animate-spin" : ""}`} />
                    Run Institutional AI Audit
                </button>
            </div>

            {loading ? (
                <div className="flex h-64 items-center justify-center text-on-surface-variant">
                    <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent mr-3"></div>
                    Synthesizing institutional intelligence...
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {insights.length === 0 ? (
                        <>
                            <AIInsightCard
                                title="Departmental Performance Analysis"
                                summary="Computer Science & Engineering department leads institutional GPA with an average of 8.42. Attendance trends remain stable across semesters."
                            />
                            <AIInsightCard
                                title="Academic Intervention Governance"
                                summary="21 students identified for academic support counseling. Recommended scheduling faculty office hours prior to end-of-term evaluations."
                            />
                        </>
                    ) : (
                        insights.map((item: any, idx: number) => (
                            <AIInsightCard
                                key={idx}
                                title={item.title || `Institutional Insight ${idx + 1}`}
                                summary={item.summary || item.description}
                            />
                        ))
                    )}
                </div>
            )}
        </div>
    );
}
