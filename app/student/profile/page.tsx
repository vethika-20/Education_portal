"use client";

import { useEffect, useState } from "react";
import { User, Mail, GraduationCap, Calendar, Shield } from "lucide-react";

export default function StudentProfilePage() {
    const [profile, setProfile] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchProfile() {
            try {
                const res = await fetch("/api/students/me");
                if (res.ok) {
                    const data = await res.json();
                    setProfile(data.data);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        }
        fetchProfile();
    }, []);

    return (
        <div className="space-y-8 max-w-3xl">
            <div className="card p-6 border-l-4 border-l-primary bg-gradient-to-r from-surface-container-low to-surface">
                <h1 className="text-2xl font-bold text-on-surface">Student Profile</h1>
                <p className="mt-1 text-sm text-on-surface-variant">Your personal and academic record details.</p>
            </div>

            {loading ? (
                <div className="flex h-64 items-center justify-center text-on-surface-variant">
                    <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent mr-3"></div>
                    Loading profile...
                </div>
            ) : (
                <div className="card p-6 space-y-6">
                    <div className="flex items-center gap-4 border-b border-outline-variant/30 pb-6">
                        <div className="h-16 w-16 rounded-full bg-primary-container/30 border border-primary/30 flex items-center justify-center text-2xl font-bold text-primary">
                            {profile?.name ? profile.name[0] : "S"}
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-on-surface">{profile?.name}</h2>
                            <p className="text-xs text-on-surface-variant flex items-center gap-1 mt-0.5">
                                <Mail className="h-3.5 w-3.5" />
                                {profile?.email}
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                        <div className="p-3 rounded-lg border border-outline-variant/30 bg-surface-container-lowest">
                            <span className="text-xs text-on-surface-variant">Student Identification ID</span>
                            <p className="font-semibold text-on-surface mt-1">{profile?.studentId || "N/A"}</p>
                        </div>
                        <div className="p-3 rounded-lg border border-outline-variant/30 bg-surface-container-lowest">
                            <span className="text-xs text-on-surface-variant">Academic Standing GPA</span>
                            <p className="font-semibold text-primary mt-1">{profile?.gpa ? profile.gpa.toFixed(2) : "0.00"}</p>
                        </div>
                        <div className="p-3 rounded-lg border border-outline-variant/30 bg-surface-container-lowest">
                            <span className="text-xs text-on-surface-variant">Current Semester</span>
                            <p className="font-semibold text-on-surface mt-1">Semester {profile?.semester || 1}</p>
                        </div>
                        <div className="p-3 rounded-lg border border-outline-variant/30 bg-surface-container-lowest">
                            <span className="text-xs text-on-surface-variant">Academic Year</span>
                            <p className="font-semibold text-on-surface mt-1">Year {profile?.year || 1}</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
