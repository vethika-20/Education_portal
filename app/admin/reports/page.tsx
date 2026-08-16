"use client";

import { useState } from "react";
import { Shield, FileText, Download } from "lucide-react";
import { toast } from "sonner";

export default function AdminReportsPage() {
    const [type, setType] = useState("student-performance");
    const [format, setFormat] = useState("csv");

    function handleDownload() {
        const url = `/api/reports?type=${type}&format=${format}`;
        window.open(url, "_blank");
        toast.success(`Downloading ${type} report as ${format.toUpperCase()}`);
    }

    return (
        <div className="space-y-8 max-w-3xl">
            <div className="card p-6 border-l-4 border-l-primary bg-gradient-to-r from-surface-container-low to-surface">
                <h1 className="text-2xl font-bold text-on-surface">Institutional Report Export</h1>
                <p className="mt-1 text-sm text-on-surface-variant">Generate PDF or CSV reports for performance, attendance, and AI risk audits.</p>
            </div>

            <div className="card p-6 space-y-6">
                <div className="space-y-4">
                    <div>
                        <label className="text-xs font-semibold text-on-surface">Report Type</label>
                        <select
                            value={type}
                            onChange={(e) => setType(e.target.value)}
                            className="mt-1.5 w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                        >
                            <option value="student-performance">Student Academic Performance</option>
                            <option value="attendance-summary">Institutional Attendance Log</option>
                            <option value="risk-assessment">AI Risk Analysis & Warnings</option>
                            <option value="course-analytics">Course Evaluation Breakdown</option>
                        </select>
                    </div>

                    <div>
                        <label className="text-xs font-semibold text-on-surface">Export Format</label>
                        <div className="grid grid-cols-2 gap-4 mt-1.5">
                            <button
                                type="button"
                                onClick={() => setFormat("csv")}
                                className={`p-3 rounded-lg border text-xs font-semibold flex items-center justify-center gap-2 ${
                                    format === "csv"
                                        ? "bg-primary-container/30 border-primary text-primary"
                                        : "border-outline-variant/30 text-on-surface-variant hover:bg-surface-container-low"
                                }`}
                            >
                                <FileText className="h-4 w-4" />
                                CSV Format (.csv)
                            </button>
                            <button
                                type="button"
                                onClick={() => setFormat("pdf")}
                                className={`p-3 rounded-lg border text-xs font-semibold flex items-center justify-center gap-2 ${
                                    format === "pdf"
                                        ? "bg-primary-container/30 border-primary text-primary"
                                        : "border-outline-variant/30 text-on-surface-variant hover:bg-surface-container-low"
                                }`}
                            >
                                <FileText className="h-4 w-4" />
                                PDF Document (.pdf)
                            </button>
                        </div>
                    </div>
                </div>

                <div className="pt-4 border-t border-outline-variant/30 flex justify-end">
                    <button
                        onClick={handleDownload}
                        className="rounded-lg bg-primary px-5 py-2.5 text-xs font-semibold text-on-primary hover:bg-primary-container flex items-center gap-2"
                    >
                        <Download className="h-4 w-4" />
                        Generate & Download Report
                    </button>
                </div>
            </div>
        </div>
    );
}
