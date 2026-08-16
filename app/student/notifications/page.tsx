"use client";

import { useEffect, useState } from "react";
import { Bell, CheckCircle, AlertTriangle, Info } from "lucide-react";
import { toast } from "sonner";

export default function StudentNotificationsPage() {
    const [notifications, setNotifications] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchNotifications() {
            try {
                const res = await fetch("/api/notifications");
                if (res.ok) {
                    const data = await res.json();
                    setNotifications(data.data || []);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        }
        fetchNotifications();
    }, []);

    async function markAsRead(id: string) {
        try {
            const res = await fetch(`/api/notifications/${id}/read`, { method: "PUT" });
            if (res.ok) {
                setNotifications((prev) =>
                    prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
                );
                toast.success("Notification marked as read");
            }
        } catch (err) {
            console.error(err);
        }
    }

    return (
        <div className="space-y-8">
            <div className="card p-6 border-l-4 border-l-primary bg-gradient-to-r from-surface-container-low to-surface">
                <h1 className="text-2xl font-bold text-on-surface">Notifications</h1>
                <p className="mt-1 text-sm text-on-surface-variant">Stay updated on assignments, exam schedules, and AI warnings.</p>
            </div>

            {loading ? (
                <div className="flex h-64 items-center justify-center text-on-surface-variant">
                    <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent mr-3"></div>
                    Loading notifications...
                </div>
            ) : notifications.length === 0 ? (
                <div className="card p-12 text-center text-on-surface-variant">
                    No new notifications.
                </div>
            ) : (
                <div className="card p-5 divide-y divide-outline-variant/20">
                    {notifications.map((n) => (
                        <div
                            key={n.id}
                            className={`py-4 flex items-start justify-between gap-4 ${n.isRead ? "opacity-60" : ""}`}
                        >
                            <div className="flex items-start gap-3">
                                <div className="p-2 rounded-lg bg-primary-container/20 text-primary mt-0.5">
                                    <Bell className="h-4 w-4" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-on-surface">{n.title}</h4>
                                    <p className="text-xs text-on-surface-variant mt-0.5">{n.message}</p>
                                    <span className="text-[10px] text-on-surface-variant/80 mt-1 block">
                                        {new Date(n.createdAt).toLocaleString()}
                                    </span>
                                </div>
                            </div>
                            {!n.isRead && (
                                <button
                                    onClick={() => markAsRead(n.id)}
                                    className="text-xs text-primary hover:underline"
                                >
                                    Mark as read
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
