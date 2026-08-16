"use client";

import { useState } from "react";
import { Brain, Send, User, Bot, Sparkles, X, MessageSquare } from "lucide-react";

export function AIChatModal() {
    const [open, setOpen] = useState(false);
    const [messages, setMessages] = useState<Array<{ sender: "user" | "ai"; text: string }>>([
        { sender: "ai", text: "Hello! I am EduMind AI. Ask me about your academic performance, weak subjects, study plan, or upcoming exams!" },
    ]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSend(e: React.FormEvent) {
        e.preventDefault();
        if (!input.trim() || loading) return;

        const userMsg = input.trim();
        setInput("");
        setMessages((prev) => [...prev, { sender: "user", text: userMsg }]);
        setLoading(true);

        try {
            const res = await fetch("/api/ai/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message: userMsg }),
            });
            if (res.ok) {
                const data = await res.json();
                setMessages((prev) => [...prev, { sender: "ai", text: data.data?.response || "I have analyzed your academic data." }]);
            } else {
                setMessages((prev) => [...prev, { sender: "ai", text: "Sorry, I am having trouble connecting to AI services right now." }]);
            }
        } catch (err) {
            setMessages((prev) => [...prev, { sender: "ai", text: "Error connecting to AI service." }]);
        } finally {
            setLoading(false);
        }
    }

    return (
        <>
            {/* Floating Trigger Button */}
            <button
                onClick={() => setOpen(true)}
                className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-5 py-3 text-sm font-bold text-on-primary shadow-xl hover:scale-105 transition-all ai-glow"
            >
                <Brain className="h-5 w-5 animate-pulse" />
                <span>Ask EduMind AI</span>
            </button>

            {/* Modal Dialog */}
            {open && (
                <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-end sm:justify-center bg-black/40 p-2 sm:p-4">
                    <div className="card w-full max-w-lg h-[540px] flex flex-col bg-surface shadow-2xl overflow-hidden border border-primary/30">
                        {/* Header */}
                        <div className="flex items-center justify-between p-4 bg-surface-container border-b border-outline-variant/30">
                            <div className="flex items-center gap-2">
                                <Sparkles className="h-5 w-5 text-tertiary-fixed-dim" />
                                <h3 className="text-base font-bold text-on-surface">EduMind AI Academic Assistant</h3>
                            </div>
                            <button
                                onClick={() => setOpen(false)}
                                className="rounded-lg p-1 text-on-surface-variant hover:bg-surface-container-high"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        {/* Messages Body */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-surface-container-lowest">
                            {messages.map((m, idx) => (
                                <div
                                    key={idx}
                                    className={`flex items-start gap-2.5 ${m.sender === "user" ? "flex-row-reverse" : ""}`}
                                >
                                    <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                                        m.sender === "user" ? "bg-primary text-on-primary" : "bg-primary-container text-primary"
                                    }`}>
                                        {m.sender === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                                    </div>
                                    <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed ${
                                        m.sender === "user"
                                            ? "bg-primary text-on-primary rounded-tr-none"
                                            : "bg-surface border border-outline-variant/30 text-on-surface rounded-tl-none"
                                    }`}>
                                        {m.text}
                                    </div>
                                </div>
                            ))}
                            {loading && (
                                <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent"></div>
                                    <span>EduMind AI is thinking...</span>
                                </div>
                            )}
                        </div>

                        {/* Quick Prompts & Form Input */}
                        <div className="p-3 bg-surface border-t border-outline-variant/30 space-y-2">
                            <div className="flex gap-2 overflow-x-auto pb-1 text-[11px]">
                                <button
                                    onClick={() => setInput("What subjects am I weak in?")}
                                    className="px-2.5 py-1 rounded-full border border-outline-variant/40 bg-surface-container-low text-on-surface-variant hover:bg-primary-container/20 whitespace-nowrap"
                                >
                                    Weak subjects?
                                </button>
                                <button
                                    onClick={() => setInput("Create a study plan for me.")}
                                    className="px-2.5 py-1 rounded-full border border-outline-variant/40 bg-surface-container-low text-on-surface-variant hover:bg-primary-container/20 whitespace-nowrap"
                                >
                                    Create study plan
                                </button>
                                <button
                                    onClick={() => setInput("Why is my GPA decreasing?")}
                                    className="px-2.5 py-1 rounded-full border border-outline-variant/40 bg-surface-container-low text-on-surface-variant hover:bg-primary-container/20 whitespace-nowrap"
                                >
                                    GPA Analysis
                                </button>
                            </div>

                            <form onSubmit={handleSend} className="flex items-center gap-2">
                                <input
                                    type="text"
                                    placeholder="Ask EduMind AI..."
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    className="flex-1 rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-2 text-xs text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/40"
                                />
                                <button
                                    type="submit"
                                    disabled={loading || !input.trim()}
                                    className="rounded-lg bg-primary p-2 text-on-primary hover:bg-primary-container disabled:opacity-50"
                                >
                                    <Send className="h-4 w-4" />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
