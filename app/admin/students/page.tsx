"use client";

import { useEffect, useState } from "react";
import { GraduationCap, Search, Users } from "lucide-react";

export default function AdminStudentsPage() {
    const [dashboard, setDashboard] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchAdminData() {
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
        fetchAdminData();
    }, []);

    return (
        <div className="space-y-8">
            <div className="card p-6 border-l-4 border-l-primary bg-gradient-to-r from-surface-container-low to-surface flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-on-surface">Student Directory Management</h1>
                    <p className="mt-1 text-sm text-on-surface-variant">Manage institutional student records and academic performance metrics.</p>
                </div>
            </div>

            {loading ? (
                <div className="flex h-64 items-center justify-center text-on-surface-variant">
                    <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent mr-3"></div>
                    Loading student directory...
                </div>
            ) : (
                <div className="card p-6 space-y-4">
                    <div className="flex items-center justify-between border-b border-outline-variant/30 pb-4">
                        <span className="text-base font-bold text-on-surface">Institutional Roster Summary</span>
                        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-primary-container/30 text-primary">
                            Total Students: {dashboard?.totalStudents || 0}
                        </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="p-4 rounded-xl border border-outline-variant/30 bg-surface-container-lowest">
                            <span className="text-xs text-on-surface-variant">Average GPA</span>
                            <p className="text-2xl font-bold text-primary mt-1">{dashboard?.averageGpa || "0.00"}</p>
                        </div>
                        <div className="p-4 rounded-xl border border-outline-variant/30 bg-surface-container-lowest">
                            <span className="text-xs text-on-surface-variant">Average Attendance</span>
                            <p className="text-2xl font-bold text-emerald-500 mt-1">{dashboard?.averageAttendance || 0}%</p>
                        </div>
                        <div className="p-4 rounded-xl border border-outline-variant/30 bg-surface-container-lowest">
                            <span className="text-xs text-on-surface-variant">Students Flagged At-Risk</span>
                            <p className="text-2xl font-bold text-amber-500 mt-1">{dashboard?.atRiskStudents || 0}</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
