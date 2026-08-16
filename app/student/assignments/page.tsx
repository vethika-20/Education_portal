"use client";

import { useEffect, useState } from "react";
import { ClipboardList, Upload, CheckCircle2, Clock, AlertCircle } from "lucide-react";
import { toast } from "sonner";

export default function StudentAssignmentsPage() {
    const [assignments, setAssignments] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedAssignment, setSelectedAssignment] = useState<any>(null);
    const [fileUrl, setFileUrl] = useState("");
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        async function fetchAssignments() {
            try {
                const res = await fetch("/api/students/me/assignments");
                if (res.ok) {
                    const data = await res.json();
                    setAssignments(data.data || []);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        }
        fetchAssignments();
    }, []);

    async function handleSubmission(e: React.FormEvent) {
        e.preventDefault();
        if (!selectedAssignment || !fileUrl) return;
        setSubmitting(true);
        try {
            const res = await fetch(`/api/assignments/${selectedAssignment.id}/submit`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ fileUrl }),
            });
            if (res.ok) {
                toast.success("Assignment submitted successfully!");
                setSelectedAssignment(null);
                setFileUrl("");
                // Refresh list
                const refreshed = await fetch("/api/students/me/assignments");
                if (refreshed.ok) {
                    const data = await refreshed.json();
                    setAssignments(data.data || []);
                }
            } else {
                toast.error("Failed to submit assignment.");
            }
        } catch (err) {
            toast.error("Error submitting assignment.");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <div className="space-y-8">
            <div className="card p-6 border-l-4 border-l-primary bg-gradient-to-r from-surface-container-low to-surface">
                <h1 className="text-2xl font-bold text-on-surface">Course Assignments</h1>
                <p className="mt-1 text-sm text-on-surface-variant">Track deadlines, view grades, and upload submission files.</p>
            </div>

            {loading ? (
                <div className="flex h-64 items-center justify-center text-on-surface-variant">
                    <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent mr-3"></div>
                    Loading assignments...
                </div>
            ) : assignments.length === 0 ? (
                <div className="card p-12 text-center text-on-surface-variant">
                    No active assignments found.
                </div>
            ) : (
                <div className="space-y-4">
                    {assignments.map((assignment) => (
                        <div key={assignment.id} className="card p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                            <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                    <span className="text-xs font-semibold px-2 py-0.5 rounded bg-primary-container/30 text-primary">
                                        {assignment.course?.name || "Course"}
                                    </span>
                                    <span className="text-xs text-on-surface-variant">
                                        Due: {new Date(assignment.dueDate).toLocaleDateString()}
                                    </span>
                                </div>
                                <h3 className="text-base font-bold text-on-surface">{assignment.title}</h3>
                                <p className="text-xs text-on-surface-variant max-w-2xl">{assignment.instructions || assignment.description}</p>
                            </div>
                            <div className="flex items-center gap-3">
                                {assignment.submission ? (
                                    <div className="text-right">
                                        <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-600">
                                            <CheckCircle2 className="h-3.5 w-3.5" />
                                            {assignment.submission.status || "SUBMITTED"}
                                        </span>
                                        {assignment.submission.marks !== null && (
                                            <p className="text-xs font-bold text-on-surface mt-1">
                                                Marks: {assignment.submission.marks} / {assignment.maxMarks}
                                            </p>
                                        )}
                                    </div>
                                ) : (
                                    <button
                                        onClick={() => setSelectedAssignment(assignment)}
                                        className="rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-on-primary hover:bg-primary-container"
                                    >
                                        Submit Work
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Submission Modal */}
            {selectedAssignment && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="card w-full max-w-md p-6 space-y-4 bg-surface">
                        <h3 className="text-lg font-bold text-on-surface">Submit Assignment</h3>
                        <p className="text-xs text-on-surface-variant">{selectedAssignment.title}</p>
                        <form onSubmit={handleSubmission} className="space-y-4">
                            <div>
                                <label className="text-xs font-medium text-on-surface">Submission Document URL / Cloud Link</label>
                                <input
                                    type="url"
                                    required
                                    placeholder="https://storage.cloud.com/my-submission.pdf"
                                    value={fileUrl}
                                    onChange={(e) => setFileUrl(e.target.value)}
                                    className="mt-1 w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                                />
                            </div>
                            <div className="flex items-center justify-end gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setSelectedAssignment(null)}
                                    className="rounded-lg border border-outline-variant px-4 py-2 text-xs font-medium text-on-surface hover:bg-surface-container-low"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-on-primary hover:bg-primary-container disabled:opacity-70"
                                >
                                    {submitting ? "Submitting..." : "Confirm Submission"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
