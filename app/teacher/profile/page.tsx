"use client";

import { useEffect, useState } from "react";
import { User, Mail, GraduationCap, Building } from "lucide-react";

export default function TeacherProfilePage() {
    const [dashboard, setDashboard] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchProfile() {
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
        fetchProfile();
    }, []);

    const teacher = dashboard?.teacher;

    return (
        <div className="space-y-8 max-w-3xl">
            <div className="card p-6 border-l-4 border-l-primary bg-gradient-to-r from-surface-container-low to-surface">
                <h1 className="text-2xl font-bold text-on-surface">Faculty Profile</h1>
                <p className="mt-1 text-sm text-on-surface-variant">Your faculty profile and institutional details.</p>
            </div>

            {loading ? (
                <div className="flex h-64 items-center justify-center text-on-surface-variant">
                    <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent mr-3"></div>
                    Loading faculty profile...
                </div>
            ) : (
                <div className="card p-6 space-y-6">
                    <div className="flex items-center gap-4 border-b border-outline-variant/30 pb-6">
                        <div className="h-16 w-16 rounded-full bg-primary-container/30 border border-primary/30 flex items-center justify-center text-2xl font-bold text-primary">
                            {teacher?.name ? teacher.name[0] : "T"}
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-on-surface">{teacher?.name}</h2>
                            <p className="text-xs text-on-surface-variant flex items-center gap-1 mt-0.5">
                                <GraduationCap className="h-3.5 w-3.5 text-primary" />
                                {teacher?.designation || "Professor"}
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                        <div className="p-3 rounded-lg border border-outline-variant/30 bg-surface-container-lowest">
                            <span className="text-xs text-on-surface-variant">Assigned Courses</span>
                            <p className="font-semibold text-on-surface mt-1">{dashboard?.stats?.courseCount || 0} active courses</p>
                        </div>
                        <div className="p-3 rounded-lg border border-outline-variant/30 bg-surface-container-lowest">
                            <span className="text-xs text-on-surface-variant">Total Students Managed</span>
                            <p className="font-semibold text-primary mt-1">{dashboard?.stats?.studentCount || 0} students</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
