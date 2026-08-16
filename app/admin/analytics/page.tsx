"use client";

import { useEffect, useState } from "react";
import { BarChart3, TrendingUp, Users, Shield } from "lucide-react";

export default function AdminAnalyticsPage() {
    const [dashboard, setDashboard] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchAnalytics() {
            try {
                const res = await fetch("/api/admin/dashboard");
                if (res.ok) {
                    const data = await res.json();
                    setDashboard(data.data);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        }
        fetchAnalytics();
    }, []);

    return (
        <div className="space-y-8">
            <div className="card p-6 border-l-4 border-l-primary bg-gradient-to-r from-surface-container-low to-surface">
                <h1 className="text-2xl font-bold text-on-surface">Institutional Analytics Engine</h1>
                <p className="mt-1 text-sm text-on-surface-variant">Macro-level performance distribution, attendance statistics, and academic risk metrics.</p>
            </div>

            {loading ? (
                <div className="flex h-64 items-center justify-center text-on-surface-variant">
                    <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent mr-3"></div>
                    Computing analytics...
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="card p-5 space-y-4">
                        <h3 className="text-base font-bold text-on-surface">Performance Averages</h3>
                        <div className="space-y-3">
                            <div className="p-4 rounded-xl border border-outline-variant/30 bg-surface-container-lowest flex items-center justify-between">
                                <span className="text-xs text-on-surface-variant">Cumulative GPA</span>
                                <span className="text-xl font-bold text-primary">{dashboard?.averageGpa || "0.00"}</span>
                            </div>
                            <div className="p-4 rounded-xl border border-outline-variant/30 bg-surface-container-lowest flex items-center justify-between">
                                <span className="text-xs text-on-surface-variant">Institutional Attendance Rate</span>
                                <span className="text-xl font-bold text-emerald-500">{dashboard?.averageAttendance || 0}%</span>
                            </div>
                        </div>
                    </div>

                    <div className="card p-5 space-y-4">
                        <h3 className="text-base font-bold text-on-surface">Risk Category Distribution</h3>
                        <div className="grid grid-cols-2 gap-3">
                            <div className="p-3 rounded-lg border border-outline-variant/30 bg-surface-container-lowest">
                                <span className="text-xs text-on-surface-variant">Low Risk</span>
                                <p className="text-xl font-bold text-on-surface mt-1">{dashboard?.riskDistribution?.LOW || 0}</p>
                            </div>
                            <div className="p-3 rounded-lg border border-outline-variant/30 bg-surface-container-lowest">
                                <span className="text-xs text-on-surface-variant">Moderate Risk</span>
                                <p className="text-xl font-bold text-secondary mt-1">{dashboard?.riskDistribution?.MODERATE || 0}</p>
                            </div>
                            <div className="p-3 rounded-lg border border-outline-variant/30 bg-surface-container-lowest">
                                <span className="text-xs text-on-surface-variant">High Risk</span>
                                <p className="text-xl font-bold text-amber-500 mt-1">{dashboard?.riskDistribution?.HIGH || 0}</p>
                            </div>
                            <div className="p-3 rounded-lg border border-outline-variant/30 bg-surface-container-lowest">
                                <span className="text-xs text-on-surface-variant">Critical Risk</span>
                                <p className="text-xl font-bold text-error mt-1">{dashboard?.riskDistribution?.CRITICAL || 0}</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
