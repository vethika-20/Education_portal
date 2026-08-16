"use client";

import { useEffect, useState } from "react";
import { CalendarCheck, CheckCircle2, XCircle, Clock } from "lucide-react";

export default function StudentAttendancePage() {
    const [attendance, setAttendance] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchAttendance() {
            try {
                const res = await fetch("/api/students/me/attendance");
                if (res.ok) {
                    const data = await res.json();
                    setAttendance(data.data);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        }
        fetchAttendance();
    }, []);

    return (
        <div className="space-y-8">
            <div className="card p-6 border-l-4 border-l-primary bg-gradient-to-r from-surface-container-low to-surface">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-on-surface">Attendance Records</h1>
                        <p className="mt-1 text-sm text-on-surface-variant">Detailed breakdown of class participation and monthly presence trends.</p>
                    </div>
                    <div className="text-right">
                        <span className="text-xs text-on-surface-variant">Overall Rate</span>
                        <p className="text-2xl font-bold text-primary">{attendance?.overall ?? 0}%</p>
                    </div>
                </div>
            </div>

            {loading ? (
                <div className="flex h-64 items-center justify-center text-on-surface-variant">
                    <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent mr-3"></div>
                    Loading attendance data...
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Records Table */}
                    <div className="lg:col-span-2 card p-5 space-y-4">
                        <h3 className="text-base font-semibold text-on-surface flex items-center gap-2">
                            <CalendarCheck className="h-5 w-5 text-primary" />
                            Recent Class Logins & Attendance
                        </h3>
                        {attendance?.records?.length === 0 ? (
                            <p className="text-sm text-on-surface-variant text-center py-6">No attendance records logged.</p>
                        ) : (
                            <div className="divide-y divide-outline-variant/20">
                                {attendance?.records?.slice(0, 10).map((record: any) => (
                                    <div key={record.id} className="py-3 flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-on-surface">{record.course?.name || "Class Lecture"}</p>
                                            <p className="text-xs text-on-surface-variant">{new Date(record.date).toLocaleDateString()}</p>
                                        </div>
                                        <span className={`text-xs font-semibold px-2.5 py-1 rounded flex items-center gap-1 ${
                                            record.status === "PRESENT" ? "bg-emerald-500/10 text-emerald-600" :
                                            record.status === "ABSENT" ? "bg-error-container/30 text-error" : "bg-amber-500/10 text-amber-600"
                                        }`}>
                                            {record.status === "PRESENT" && <CheckCircle2 className="h-3.5 w-3.5" />}
                                            {record.status === "ABSENT" && <XCircle className="h-3.5 w-3.5" />}
                                            {record.status === "LATE" && <Clock className="h-3.5 w-3.5" />}
                                            {record.status}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Monthly Trends */}
                    <div className="card p-5 space-y-4">
                        <h3 className="text-base font-semibold text-on-surface">Monthly Summary</h3>
                        {attendance?.recent?.length === 0 ? (
                            <p className="text-sm text-on-surface-variant">No trend data available.</p>
                        ) : (
                            <div className="space-y-3">
                                {attendance?.recent?.map((item: any, idx: number) => (
                                    <div key={idx} className="p-3 rounded-lg border border-outline-variant/30 bg-surface-container-lowest flex items-center justify-between">
                                        <span className="text-sm font-medium text-on-surface">{item.month}</span>
                                        <span className="text-sm font-bold text-primary">{item.percentage}%</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
