"use client";

import { useState } from "react";
import { Settings, Shield, Bell, Key } from "lucide-react";
import { toast } from "sonner";

export default function StudentSettingsPage() {
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);

    function handleSave(e: React.FormEvent) {
        e.preventDefault();
        toast.success("Settings updated successfully!");
        setCurrentPassword("");
        setNewPassword("");
    }

    return (
        <div className="space-y-8 max-w-2xl">
            <div className="card p-6 border-l-4 border-l-primary bg-gradient-to-r from-surface-container-low to-surface">
                <h1 className="text-2xl font-bold text-on-surface">Account Settings</h1>
                <p className="mt-1 text-sm text-on-surface-variant">Manage your account preferences and security configuration.</p>
            </div>

            <form onSubmit={handleSave} className="card p-6 space-y-6">
                <div className="space-y-4">
                    <h3 className="text-base font-bold text-on-surface flex items-center gap-2">
                        <Key className="h-4 w-4 text-primary" />
                        Security & Password
                    </h3>
                    <div>
                        <label className="text-xs font-medium text-on-surface">Current Password</label>
                        <input
                            type="password"
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                            className="mt-1 w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                        />
                    </div>
                    <div>
                        <label className="text-xs font-medium text-on-surface">New Password</label>
                        <input
                            type="password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            className="mt-1 w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                        />
                    </div>
                </div>

                <div className="pt-4 border-t border-outline-variant/30 space-y-4">
                    <h3 className="text-base font-bold text-on-surface flex items-center gap-2">
                        <Bell className="h-4 w-4 text-primary" />
                        Preferences
                    </h3>
                    <label className="flex items-center gap-3 cursor-pointer">
                        <input
                            type="checkbox"
                            checked={notificationsEnabled}
                            onChange={(e) => setNotificationsEnabled(e.target.checked)}
                            className="rounded border-outline-variant text-primary focus:ring-primary"
                        />
                        <span className="text-xs text-on-surface font-medium">Enable AI insight notifications</span>
                    </label>
                </div>

                <div className="pt-4 flex justify-end">
                    <button
                        type="submit"
                        className="rounded-lg bg-primary px-5 py-2.5 text-xs font-semibold text-on-primary hover:bg-primary-container"
                    >
                        Save Settings
                    </button>
                </div>
            </form>
        </div>
    );
}
