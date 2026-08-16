"use client";

import { useEffect, useState } from "react";
import { ClipboardList } from "lucide-react";

export default function AdminAcademicRecordsPage() {
    const [dashboard, setDashboard] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchRecords() {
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
        fetchRecords();
    }, []);

    return (
        <div className="space-y-8">
            <div className="card p-6 border-l-4 border-l-primary bg-gradient-to-r from-surface-container-low to-surface">
                <h1 className="text-2xl font-bold text-on-surface">Academic Records Ledger</h1>
                <p className="mt-1 text-sm text-on-surface-variant">Historical GPA, credits, and semester transcript records.</p>
            </div>

            {loading ? (
                <div className="flex h-64 items-center justify-center text-on-surface-variant">
                    <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent mr-3"></div>
                    Loading academic records...
                </div>
            ) : (
                <div className="card p-6 space-y-4">
                    <div className="flex items-center justify-between border-b border-outline-variant/30 pb-3">
                        <span className="text-base font-bold text-on-surface">Transcript Summary Ledger</span>
                        <span className="text-xs text-on-surface-variant">Audit Verified</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="p-4 rounded-xl border border-outline-variant/30 bg-surface-container-lowest">
                            <span className="text-xs text-on-surface-variant">Institutional GPA Average</span>
                            <p className="text-2xl font-bold text-primary mt-1">{dashboard?.averageGpa || "0.00"}</p>
                        </div>
                        <div className="p-4 rounded-xl border border-outline-variant/30 bg-surface-container-lowest">
                            <span className="text-xs text-on-surface-variant">Institutional Attendance Rate</span>
                            <p className="text-2xl font-bold text-emerald-500 mt-1">{dashboard?.averageAttendance || 0}%</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
