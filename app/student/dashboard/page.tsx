"use client";

import { useEffect, useState } from "react";
import { StatCard } from "@/components/dashboard/stat-card";
import { PerformanceChart } from "@/components/dashboard/performance-chart";
import { RiskBadge } from "@/components/dashboard/risk-badge";
import { AIInsightCard } from "@/components/dashboard/ai-insight-card";
import { Brain, BookOpen, Clock, CalendarCheck, FileText, CheckCircle2 } from "lucide-react";

export default function StudentDashboardPage() {
    const [profile, setProfile] = useState<any>(null);
    const [performance, setPerformance] = useState<any>(null);
    const [recommendations, setRecommendations] = useState<any[]>([]);
    const [assignments, setAssignments] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            try {
                const [meRes, perfRes, recRes, assignRes] = await Promise.all([
                    fetch("/api/students/me"),
                    fetch("/api/students/me/performance"),
                    fetch("/api/students/me/recommendations"),
                    fetch("/api/students/me/assignments"),
                ]);

                if (meRes.ok) {
                    const data = await meRes.json();
                    setProfile(data.data);
                }
                if (perfRes.ok) {
                    const data = await perfRes.json();
                    setPerformance(data.data);
                }
                if (recRes.ok) {
                    const data = await recRes.json();
                    setRecommendations(data.data || []);
                }
                if (assignRes.ok) {
                    const data = await assignRes.json();
                    setAssignments(data.data || []);
                }
            } catch (err) {
                console.error("Error loading dashboard data:", err);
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
                    <span>Loading student dashboard...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {/* Header Banner */}
            <div className="card p-6 border-l-4 border-l-primary bg-gradient-to-r from-surface-container-low to-surface">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-on-surface">
                            Welcome back, {profile?.name || "Student"}!
                        </h1>
                        <p className="mt-1 text-sm text-on-surface-variant">
                            ID: {profile?.studentId || "N/A"} • Semester {profile?.semester || 1} • Academic Year {profile?.year || 1}
                        </p>
                    </div>
                    {performance?.risk && (
                        <div className="flex items-center gap-3 bg-surface p-3 rounded-lg border border-outline-variant/30">
                            <span className="text-xs font-medium text-on-surface-variant">Risk Status:</span>
                            <RiskBadge level={performance.risk.level} />
                        </div>
                    )}
                </div>
            </div>

            {/* Stat Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                    label="Current GPA"
                    value={profile?.gpa ? profile.gpa.toFixed(2) : "0.00"}
                    helper={performance?.trend ? `Trend: ${performance.trend}` : "Overall academic standing"}
                    colorClass="text-primary"
                />
                <StatCard
                    label="Overall Attendance"
                    value={`${performance?.attendancePct ?? profile?.overallAttendance ?? 0}%`}
                    helper="Minimum required: 75%"
                    colorClass={
                        (performance?.attendancePct ?? 0) >= 80 ? "text-emerald-500" : "text-amber-500"
                    }
                />
                <StatCard
                    label="Assignment Avg"
                    value={`${performance?.assignmentAvg ?? 0}%`}
                    helper="Based on submitted tasks"
                />
                <StatCard
                    label="Exam Average"
                    value={`${performance?.examAvg ?? 0}%`}
                    helper="Cumulative exam score"
                />
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Performance Chart (2 cols) */}
                <div className="lg:col-span-2 space-y-6">
                    <PerformanceChart
                        data={
                            performance?.chart || [
                                { semester: "Sem 1", gpa: profile?.gpa || 3.5, attendance: 90 },
                            ]
                        }
                    />

                    {/* Pending Assignments */}
                    <div className="card p-5">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-base font-semibold text-on-surface flex items-center gap-2">
                                <FileText className="h-5 w-5 text-primary" />
                                Current Assignments
                            </h3>
                            <span className="text-xs text-on-surface-variant">
                                {assignments.length} total
                            </span>
                        </div>
                        {assignments.length === 0 ? (
                            <p className="text-sm text-on-surface-variant py-4 text-center">
                                No active assignments found.
                            </p>
                        ) : (
                            <div className="space-y-3">
                                {assignments.slice(0, 4).map((assignment: any) => (
                                    <div
                                        key={assignment.id}
                                        className="flex items-center justify-between p-3 rounded-lg border border-outline-variant/30 bg-surface-container-lowest"
                                    >
                                        <div>
                                            <p className="text-sm font-medium text-on-surface">{assignment.title}</p>
                                            <p className="text-xs text-on-surface-variant">
                                                {assignment.course?.name || "Course"} • Max Marks: {assignment.maxMarks}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <span className="text-xs font-semibold px-2 py-1 rounded bg-primary-container/30 text-primary">
                                                Due: {new Date(assignment.dueDate).toLocaleDateString()}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* AI Recommendations Sidebar (1 col) */}
                <div className="space-y-6">
                    <div className="card ai-glow p-5">
                        <div className="flex items-center gap-2 mb-3">
                            <Brain className="h-5 w-5 text-tertiary-fixed-dim" />
                            <h3 className="text-base font-semibold text-on-surface">AI Study Insights</h3>
                        </div>
                        {performance?.risk?.reasons && performance.risk.reasons.length > 0 && (
                            <div className="mb-4 p-3 rounded-lg bg-surface-variant text-xs space-y-1">
                                <p className="font-semibold text-on-surface">Risk Assessment Focus:</p>
                                {performance.risk.reasons.map((r: string, idx: number) => (
                                    <p key={idx} className="text-on-surface-variant">• {r}</p>
                                ))}
                            </div>
                        )}

                        {recommendations.length === 0 ? (
                            <p className="text-sm text-on-surface-variant">
                                Maintain good attendance and submit all upcoming assignments to maintain high performance.
                            </p>
                        ) : (
                            <div className="space-y-3">
                                {recommendations.slice(0, 3).map((rec: any, idx: number) => (
                                    <AIInsightCard
                                        key={rec.id || idx}
                                        title={rec.title || `Recommendation ${idx + 1}`}
                                        summary={rec.description || rec.action}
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
