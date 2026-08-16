"use client";

import { useEffect, useState } from "react";
import { Users, GraduationCap } from "lucide-react";

export default function AdminTeachersPage() {
    const [dashboard, setDashboard] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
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
        fetchData();
    }, []);

    return (
        <div className="space-y-8">
            <div className="card p-6 border-l-4 border-l-primary bg-gradient-to-r from-surface-container-low to-surface">
                <h1 className="text-2xl font-bold text-on-surface">Faculty Directory</h1>
                <p className="mt-1 text-sm text-on-surface-variant">Manage teaching staff allocations and department faculty list.</p>
            </div>

            {loading ? (
                <div className="flex h-64 items-center justify-center text-on-surface-variant">
                    <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent mr-3"></div>
                    Loading faculty directory...
                </div>
            ) : (
                <div className="card p-6 space-y-4">
                    <div className="flex items-center justify-between border-b border-outline-variant/30 pb-3">
                        <span className="text-base font-bold text-on-surface">Faculty Members Overview</span>
                        <span className="text-xs font-semibold px-3 py-1 rounded bg-primary-container/30 text-primary">
                            {dashboard?.totalTeachers || 0} Faculty Staff
                        </span>
                    </div>
                </div>
            )}
        </div>
    );
}
