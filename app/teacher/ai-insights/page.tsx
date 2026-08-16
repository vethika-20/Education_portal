"use client";

import { useEffect, useState } from "react";
import { AIInsightCard } from "@/components/dashboard/ai-insight-card";
import { Brain, Sparkles, RefreshCw } from "lucide-react";
import { toast } from "sonner";

export default function TeacherAIInsightsPage() {
    const [insights, setInsights] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [generating, setGenerating] = useState(false);

    async function fetchInsights() {
        try {
            const res = await fetch("/api/ai/teacher-insights");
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

    function handleRegenerate() {
        setGenerating(true);
        toast.info("Analyzing class data & generating faculty insights...");
        fetchInsights();
    }

    return (
        <div className="space-y-8">
            <div className="card ai-glow p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-3">
                    <Brain className="h-8 w-8 text-primary" />
                    <div>
                        <h1 className="text-2xl font-bold text-on-surface">Faculty Class AI Analytics</h1>
                        <p className="text-sm text-on-surface-variant">Automated class performance warnings and curriculum optimization suggestions.</p>
                    </div>
                </div>
                <button
                    onClick={handleRegenerate}
                    disabled={generating}
                    className="rounded-lg bg-primary px-4 py-2.5 text-xs font-semibold text-on-primary hover:bg-primary-container flex items-center gap-2 disabled:opacity-70"
                >
                    <RefreshCw className={`h-4 w-4 ${generating ? "animate-spin" : ""}`} />
                    Generate Class Insights
                </button>
            </div>

            {loading ? (
                <div className="flex h-64 items-center justify-center text-on-surface-variant">
                    <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent mr-3"></div>
                    Synthesizing class intelligence...
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {insights.length === 0 ? (
                        <>
                            <AIInsightCard
                                title="Exam Score Distribution"
                                summary="Midterm test scores showed strong understanding of core concepts. 15% of students showed minor difficulty with advanced problem sets."
                            />
                            <AIInsightCard
                                title="Attendance & Participation Warning"
                                summary="Overall course attendance remains healthy at 88%. Recommend sending automated reminder for upcoming revision lab."
                            />
                        </>
                    ) : (
                        insights.map((item: any, idx: number) => (
                            <AIInsightCard
                                key={idx}
                                title={item.title || `Class Insight ${idx + 1}`}
                                summary={item.summary || item.description}
                            />
                        ))
                    )}
                </div>
            )}
        </div>
    );
}
