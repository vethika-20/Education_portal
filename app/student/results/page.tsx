"use client";

import { useEffect, useState } from "react";
import { BarChart3, Award, TrendingUp } from "lucide-react";

export default function StudentResultsPage() {
    const [results, setResults] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchResults() {
            try {
                const res = await fetch("/api/students/me/results");
                if (res.ok) {
                    const data = await res.json();
                    setResults(data.data || []);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        }
        fetchResults();
    }, []);

    return (
        <div className="space-y-8">
            <div className="card p-6 border-l-4 border-l-primary bg-gradient-to-r from-surface-container-low to-surface">
                <h1 className="text-2xl font-bold text-on-surface">Academic Exam Results</h1>
                <p className="mt-1 text-sm text-on-surface-variant">Grade breakdown and score percentages across evaluated subjects.</p>
            </div>

            {loading ? (
                <div className="flex h-64 items-center justify-center text-on-surface-variant">
                    <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent mr-3"></div>
                    Loading examination results...
                </div>
            ) : results.length === 0 ? (
                <div className="card p-12 text-center text-on-surface-variant">
                    No examination results published yet.
                </div>
            ) : (
                <div className="card p-5 space-y-4">
                    <div className="divide-y divide-outline-variant/20">
                        {results.map((result) => (
                            <div key={result.id} className="py-4 flex items-center justify-between">
                                <div className="space-y-1">
                                    <span className="text-xs font-semibold px-2 py-0.5 rounded bg-primary-container/30 text-primary">
                                        {result.course}
                                    </span>
                                    <h3 className="text-base font-bold text-on-surface">{result.exam}</h3>
                                    <p className="text-xs text-on-surface-variant">Date: {new Date(result.date).toLocaleDateString()}</p>
                                </div>
                                <div className="text-right space-y-1">
                                    <span className="text-xl font-bold text-primary">{result.percentage}%</span>
                                    <div className="text-xs text-on-surface-variant">
                                        Marks: {result.marks} • Grade: <span className="font-semibold text-on-surface">{result.grade}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
