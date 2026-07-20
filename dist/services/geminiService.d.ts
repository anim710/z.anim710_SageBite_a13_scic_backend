/** Pause between SSE text chunks so replies feel typed, not dumped. */
export declare const STREAM_CHUNK_DELAY_MS = 35;
/** Serialize Gemini calls and wait at least MIN_CALL_GAP_MS between them. */
export declare function withGeminiThrottle<T>(fn: () => Promise<T>): Promise<T>;
export declare function isQuotaError(err: unknown): boolean;
export declare function systemPrompt(role: string): string;
export declare function generateText(opts: {
    system: string;
    user: string;
    history?: {
        role: "user" | "assistant";
        content: string;
    }[];
}): Promise<string>;
export declare function streamText(opts: {
    system: string;
    user: string;
    history?: {
        role: "user" | "assistant";
        content: string;
    }[];
}): AsyncGenerator<string, void, unknown>;
export declare function streamImageAnalysis(opts: {
    system: string;
    prompt: string;
    mimeType: string;
    data: string;
}): AsyncGenerator<string, void, unknown>;
/** Yield a full string in small pieces so demo/fallback replies feel streamed. */
export declare function trickleText(text: string, chunkSize?: number): AsyncGenerator<string, void, unknown>;
export declare function parseJsonLoose<T>(text: string): T;
/** Offline-friendly fallback when Gemini is unavailable (demo mode). */
export declare function demoChatReply(message: string): string;
export declare function demoMealPlan(params: {
    days: number;
    calorieTarget: number;
    dietaryRestrictions: string[];
    cuisinePrefs: string[];
    detailLevel: string;
}): string;
export declare function demoRecommendations(titles: string[]): {
    recommendations: {
        title: string;
        reason: string;
        fitScore: number;
    }[];
};
export declare function demoImageAnalysis(): string;
