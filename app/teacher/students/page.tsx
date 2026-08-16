"use client";

import { useEffect, useState } from "react";
import { Users, GraduationCap, AlertTriangle } from "lucide-react";

export default function TeacherStudentsPage() {
    const [dashboard, setDashboard] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchDashboard() {
            try {
                const res = await fetch("/api/teacher/dashboard");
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
        fetchDashboard();
    }, []);

    return (
        <div className="space-y-8">
            <div className="card p-6 border-l-4 border-l-primary bg-gradient-to-r from-surface-container-low to-surface">
                <h1 className="text-2xl font-bold text-on-surface">Enrolled Students Roster</h1>
                <p className="mt-1 text-sm text-on-surface-variant">View student list and individual performance flags across assigned courses.</p>
            </div>

            {loading ? (
                <div className="flex h-64 items-center justify-center text-on-surface-variant">
                    <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent mr-3"></div>
                    Loading student directory...
                </div>
            ) : (
                <div className="card p-5 space-y-4">
                    <div className="flex items-center justify-between border-b border-outline-variant/30 pb-3">
                        <span className="text-sm font-semibold text-on-surface">Student Roster Overview</span>
                        <span className="text-xs text-on-surface-variant">Total: {dashboard?.stats?.studentCount || 0} students</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        {dashboard?.courses?.map((c: any) => (
                            <div key={c.id} className="p-4 rounded-xl border border-outline-variant/30 bg-surface-container-lowest">
                                <span className="text-xs font-semibold text-primary">{c.code}</span>
                                <h4 className="text-sm font-bold text-on-surface mt-1">{c.name}</h4>
                                <p className="text-xs text-on-surface-variant mt-2 flex items-center gap-1">
                                    <Users className="h-3.5 w-3.5" />
                                    {c.studentCount} active students
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
