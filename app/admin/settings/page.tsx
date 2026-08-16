"use client";

import { useState } from "react";
import { Settings, Shield, Cpu, Key } from "lucide-react";
import { toast } from "sonner";

export default function AdminSettingsPage() {
    const [aiProvider, setAiProvider] = useState("OPENAI");
    const [modelName, setModelName] = useState("gpt-4o");

    function handleSave(e: React.FormEvent) {
        e.preventDefault();
        toast.success("Institutional settings & AI configuration updated!");
    }

    return (
        <div className="space-y-8 max-w-2xl">
            <div className="card p-6 border-l-4 border-l-primary bg-gradient-to-r from-surface-container-low to-surface">
                <h1 className="text-2xl font-bold text-on-surface">Institutional System Settings</h1>
                <p className="mt-1 text-sm text-on-surface-variant">Configure platform credentials, RBAC rules, and AI engine parameters.</p>
            </div>

            <form onSubmit={handleSave} className="card p-6 space-y-6">
                <div className="space-y-4">
                    <h3 className="text-base font-bold text-on-surface flex items-center gap-2">
                        <Cpu className="h-4 w-4 text-primary" />
                        AI Provider & Engine Abstraction
                    </h3>
                    <div>
                        <label className="text-xs font-semibold text-on-surface">Primary AI Provider</label>
                        <select
                            value={aiProvider}
                            onChange={(e) => setAiProvider(e.target.value)}
                            className="mt-1.5 w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                        >
                            <option value="OPENAI">OpenAI API (GPT-4o / GPT-4o-mini)</option>
                            <option value="GEMINI">Google Gemini API (Gemini 1.5 Pro / Flash)</option>
                        </select>
                    </div>

                    <div>
                        <label className="text-xs font-semibold text-on-surface">AI Model</label>
                        <input
                            type="text"
                            value={modelName}
                            onChange={(e) => setModelName(e.target.value)}
                            className="mt-1.5 w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                        />
                    </div>
                </div>

                <div className="pt-4 border-t border-outline-variant/30 flex justify-end">
                    <button
                        type="submit"
                        className="rounded-lg bg-primary px-5 py-2.5 text-xs font-semibold text-on-primary hover:bg-primary-container"
                    >
                        Save Configuration
                    </button>
                </div>
            </form>
        </div>
    );
}
