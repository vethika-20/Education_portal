export const SYSTEM_PROMPT = `You are EduMind AI, an academic intelligence assistant.\nUse ONLY numeric facts provided in the context.\nDo not invent scores, percentages, dates, or counts.\nIf data is missing, explicitly say it is unavailable.`;

export function studentInsightPrompt(context: unknown) {
    return `Analyze this student context and return JSON only with keys: riskLevel, summary, reasons, recommendations. Context: ${JSON.stringify(context)}`;
}

export function recommendationPrompt(context: unknown) {
    return `Create personalized academic recommendations from this context. Return JSON with key recommendations[], each item must include title, description, priority, subject, reason, action, estimatedTime. Context: ${JSON.stringify(context)}`;
}

export function studyPlanPrompt(context: unknown) {
    return `Generate a 7-day study plan from this context. Return JSON with key plan[] and each item includes date, subject, topic, durationMinutes, priority, task. Context: ${JSON.stringify(context)}`;
}

export function chatPrompt(context: unknown, question: string) {
    return `Context: ${JSON.stringify(context)}\nQuestion: ${question}\nReturn concise answer in markdown.`;
}
