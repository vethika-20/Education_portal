"use client";

import { useEffect, useState } from "react";
import { AIInsightCard } from "@/components/dashboard/ai-insight-card";
import { Brain, Sparkles, Target, Award } from "lucide-react";

export default function StudentAIInsightsPage() {
    const [insights, setInsights] = useState<any>(null);
    const [recommendations, setRecommendations] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            try {
                const [insRes, recRes] = await Promise.all([
                    fetch("/api/students/me/insights"),
                    fetch("/api/students/me/recommendations"),
                ]);
                if (insRes.ok) {
                    const data = await insRes.json();
                    setInsights(data.data);
                }
                if (recRes.ok) {
                    const data = await recRes.json();
                    setRecommendations(data.data || []);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        }
        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="flex h-96 items-center justify-center">
                <div className="flex items-center gap-3 text-on-surface-variant">
                    <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent"></div>
                    <span>Generating AI Insights...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div className="card ai-glow p-6">
                <div className="flex items-center gap-3">
                    <Brain className="h-8 w-8 text-primary" />
                    <div>
                        <h1 className="text-2xl font-bold text-on-surface">AI Learning & Study Intelligence</h1>
                        <p className="text-sm text-on-surface-variant">Personalized academic advice and automated study plans powered by EduMind AI.</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="card p-5 space-y-4">
                    <h3 className="text-lg font-semibold text-on-surface flex items-center gap-2">
                        <Target className="h-5 w-5 text-primary" />
                        Key Recommendations
                    </h3>
                    {recommendations.length === 0 ? (
                        <p className="text-sm text-on-surface-variant">No active recommendations at this time.</p>
                    ) : (
                        recommendations.map((rec: any, idx: number) => (
                            <AIInsightCard
                                key={rec.id || idx}
                                title={rec.title || `Actionable Item ${idx + 1}`}
                                summary={rec.description || rec.action}
                            />
                        ))
                    )}
                </div>

                <div className="card p-5 space-y-4">
                    <h3 className="text-lg font-semibold text-on-surface flex items-center gap-2">
                        <Sparkles className="h-5 w-5 text-tertiary-fixed-dim" />
                        Academic Risk & Performance Diagnosis
                    </h3>
                    <div className="rounded-xl border border-outline-variant/30 bg-surface-container-lowest p-4 space-y-2">
                        <p className="text-sm font-medium text-on-surface">AI Summary:</p>
                        <p className="text-sm text-on-surface-variant leading-relaxed">
                            {insights?.summary || "Your academic trajectory remains steady. Continue prioritizing high-weight examinations and maintaining attendance above 85%."}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
