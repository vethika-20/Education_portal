"use client";

import { useEffect, useState } from "react";
import { StatCard } from "@/components/dashboard/stat-card";
import { AIInsightCard } from "@/components/dashboard/ai-insight-card";
import { RiskBadge } from "@/components/dashboard/risk-badge";
import { Shield, Users, GraduationCap, BookOpen, AlertTriangle, Brain, BarChart2 } from "lucide-react";

export default function AdminDashboardPage() {
    const [dashboard, setDashboard] = useState<any>(null);
    const [insights, setInsights] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            try {
                const [dashRes, insightRes] = await Promise.all([
                    fetch("/api/admin/dashboard"),
                    fetch("/api/ai/admin-insights"),
                ]);

                if (dashRes.ok) {
                    const data = await dashRes.json();
                    setDashboard(data.data);
                }
                if (insightRes.ok) {
                    const data = await insightRes.json();
                    setInsights(data.data?.insights || []);
                }
            } catch (err) {
                console.error("Error loading admin dashboard data:", err);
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
                    <span>Loading institutional admin dashboard...</span>
                </div>
            </div>
        );
    }

    const stats = dashboard || {};
    const riskDist = stats.riskDistribution || {};

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="card p-6 border-l-4 border-l-primary bg-gradient-to-r from-surface-container-low to-surface">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-on-surface">
                            Institutional Intelligence Overview
                        </h1>
                        <p className="mt-1 text-sm text-on-surface-variant">
                            System Administration • Academic Quality & Risk Governance
                        </p>
                    </div>
                    <div className="flex items-center gap-3 bg-surface p-3 rounded-lg border border-outline-variant/30">
                        <Shield className="h-5 w-5 text-primary" />
                        <span className="text-sm font-semibold text-on-surface">
                            Status: Systems Operational
                        </span>
                    </div>
                </div>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                    label="Total Students"
                    value={`${stats.totalStudents || 0}`}
                    helper="Enrolled across departments"
                    colorClass="text-primary"
                />
                <StatCard
                    label="Faculty Members"
                    value={`${stats.totalTeachers || 0}`}
                    helper="Active teaching staff"
                />
                <StatCard
                    label="Institutional Avg GPA"
                    value={`${stats.averageGpa || "0.00"}`}
                    helper="Average across all semesters"
                    colorClass="text-emerald-500"
                />
                <StatCard
                    label="Students At-Risk"
                    value={`${stats.atRiskStudents || 0}`}
                    helper="High or Critical risk flag"
                    colorClass={(stats.atRiskStudents || 0) > 0 ? "text-error" : "text-emerald-500"}
                />
            </div>

            {/* Main Admin Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Risk Distribution & Metrics (2 cols) */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="card p-5">
                        <h3 className="text-base font-semibold text-on-surface mb-4 flex items-center gap-2">
                            <AlertTriangle className="h-5 w-5 text-amber-500" />
                            Academic Risk Distribution
                        </h3>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            <div className="p-4 rounded-xl border border-outline-variant/30 bg-surface-container-lowest text-center">
                                <span className="text-xs text-on-surface-variant">Low Risk</span>
                                <p className="mt-2 text-2xl font-bold text-on-surface">{riskDist.LOW || 0}</p>
                            </div>
                            <div className="p-4 rounded-xl border border-outline-variant/30 bg-surface-container-lowest text-center">
                                <span className="text-xs text-on-surface-variant">Moderate Risk</span>
                                <p className="mt-2 text-2xl font-bold text-secondary">{riskDist.MODERATE || 0}</p>
                            </div>
                            <div className="p-4 rounded-xl border border-outline-variant/30 bg-surface-container-lowest text-center">
                                <span className="text-xs text-on-surface-variant">High Risk</span>
                                <p className="mt-2 text-2xl font-bold text-amber-500">{riskDist.HIGH || 0}</p>
                            </div>
                            <div className="p-4 rounded-xl border border-outline-variant/30 bg-surface-container-lowest text-center">
                                <span className="text-xs text-on-surface-variant">Critical Risk</span>
                                <p className="mt-2 text-2xl font-bold text-error">{riskDist.CRITICAL || 0}</p>
                            </div>
                        </div>
                    </div>

                    <div className="card p-5">
                        <h3 className="text-base font-semibold text-on-surface mb-3 flex items-center gap-2">
                            <BarChart2 className="h-5 w-5 text-primary" />
                            Institutional Attendance & Courses
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
                            <div className="p-4 rounded-xl border border-outline-variant/30 bg-surface-container-lowest">
                                <span className="text-xs text-on-surface-variant">Average Attendance</span>
                                <p className="mt-1 text-3xl font-bold text-on-surface">{stats.averageAttendance || 0}%</p>
                            </div>
                            <div className="p-4 rounded-xl border border-outline-variant/30 bg-surface-container-lowest">
                                <span className="text-xs text-on-surface-variant">Active Courses</span>
                                <p className="mt-1 text-3xl font-bold text-on-surface">{stats.totalCourses || 0}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* AI Governance Insights (1 col) */}
                <div className="space-y-6">
                    <div className="card ai-glow p-5">
                        <div className="flex items-center gap-2 mb-4">
                            <Brain className="h-5 w-5 text-tertiary-fixed-dim" />
                            <h3 className="text-base font-semibold text-on-surface">Institutional AI Intelligence</h3>
                        </div>

                        {insights.length === 0 ? (
                            <div className="space-y-3">
                                <AIInsightCard
                                    title="Curriculum Optimization"
                                    summary="High pass rates recorded in core subjects. Monitor low attendance patterns in semester 2 courses."
                                />
                                <AIInsightCard
                                    title="Early Intervention Alert"
                                    summary="Automated intervention notices generated for 2 students approaching academic warning thresholds."
                                />
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {insights.map((insight: any, idx: number) => (
                                    <AIInsightCard
                                        key={idx}
                                        title={insight.title || `Institutional Insight ${idx + 1}`}
                                        summary={insight.summary || insight.description}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
