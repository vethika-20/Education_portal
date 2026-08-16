"use client";

import { useEffect, useState } from "react";
import { StatCard } from "@/components/dashboard/stat-card";
import { AIInsightCard } from "@/components/dashboard/ai-insight-card";
import { BookOpen, Users, Brain, ClipboardList, GraduationCap, BarChart3 } from "lucide-react";

export default function TeacherDashboardPage() {
    const [dashboard, setDashboard] = useState<any>(null);
    const [insights, setInsights] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            try {
                const [dashRes, insightRes] = await Promise.all([
                    fetch("/api/teacher/dashboard"),
                    fetch("/api/ai/teacher-insights"),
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
                console.error("Error loading teacher dashboard data:", err);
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
                    <span>Loading teacher dashboard...</span>
                </div>
            </div>
        );
    }

    const teacher = dashboard?.teacher;
    const stats = dashboard?.stats;
    const courses = dashboard?.courses || [];

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="card p-6 border-l-4 border-l-primary bg-gradient-to-r from-surface-container-low to-surface">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-on-surface">
                            Welcome, {teacher?.name || "Faculty Member"}!
                        </h1>
                        <p className="mt-1 text-sm text-on-surface-variant">
                            {teacher?.designation || "Professor"} • Department Management & Class Analytics
                        </p>
                    </div>
                    <div className="flex items-center gap-3 bg-surface p-3 rounded-lg border border-outline-variant/30">
                        <GraduationCap className="h-5 w-5 text-primary" />
                        <span className="text-sm font-semibold text-on-surface">
                            {stats?.studentCount || 0} Enrolled Students
                        </span>
                    </div>
                </div>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                    label="Assigned Courses"
                    value={`${stats?.courseCount || 0}`}
                    helper="Active teaching courses"
                    colorClass="text-primary"
                />
                <StatCard
                    label="Class Exam Average"
                    value={`${stats?.classAverage ?? 0}%`}
                    helper="Overall student test score"
                    colorClass="text-emerald-500"
                />
                <StatCard
                    label="Average Attendance"
                    value={`${stats?.attendancePct ?? 0}%`}
                    helper="Class participation score"
                />
                <StatCard
                    label="Assignment Avg"
                    value={`${stats?.assignmentAvg ?? 0}%`}
                    helper="Completed submissions"
                />
            </div>

            {/* Courses & AI Insights Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Courses List (2 cols) */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="card p-5">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-base font-semibold text-on-surface flex items-center gap-2">
                                <BookOpen className="h-5 w-5 text-primary" />
                                Active Courses
                            </h3>
                            <span className="text-xs text-on-surface-variant">
                                {courses.length} courses
                            </span>
                        </div>

                        {courses.length === 0 ? (
                            <p className="text-sm text-on-surface-variant py-4 text-center">
                                No courses currently assigned.
                            </p>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {courses.map((course: any) => (
                                    <div
                                        key={course.id}
                                        className="p-4 rounded-xl border border-outline-variant/30 bg-surface-container-lowest hover:border-primary/40 transition-colors"
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs font-semibold px-2 py-1 rounded bg-primary-container/30 text-primary">
                                                {course.code}
                                            </span>
                                            <span className="text-xs text-on-surface-variant flex items-center gap-1">
                                                <Users className="h-3.5 w-3.5" />
                                                {course.studentCount} students
                                            </span>
                                        </div>
                                        <h4 className="mt-3 text-base font-semibold text-on-surface">
                                            {course.name}
                                        </h4>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Faculty AI Insights (1 col) */}
                <div className="space-y-6">
                    <div className="card ai-glow p-5">
                        <div className="flex items-center gap-2 mb-4">
                            <Brain className="h-5 w-5 text-tertiary-fixed-dim" />
                            <h3 className="text-base font-semibold text-on-surface">Faculty AI Recommendations</h3>
                        </div>

                        {insights.length === 0 ? (
                            <div className="space-y-3">
                                <AIInsightCard
                                    title="Class Performance Analysis"
                                    summary="Students show strong engagement in assignments. Consider offering review sessions for students falling behind in midterms."
                                />
                                <AIInsightCard
                                    title="Attendance Alert"
                                    summary="Maintain regular attendance tracking to identify risk patterns early."
                                />
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {insights.map((insight: any, idx: number) => (
                                    <AIInsightCard
                                        key={idx}
                                        title={insight.title || `Insight ${idx + 1}`}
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
