export interface Task {
    title: string;
    owner: string | null;
    due_date: string | null;
    priority: "low" | "medium" | "high";
}

export interface AnalysisResult {
    summary: string;
    tasks: Task[];
}

const API_BASE_URL = "http://127.0.0.1:8000";

export async function analyzeNotes(
    text: string
): Promise<AnalysisResult> {

    const response = await fetch(
        `${API_BASE_URL}/api/notes/analyze`,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json",
            },

            body: JSON.stringify({
                text: text,
            }),
        }
    );

    if (!response.ok) {
        let message = "Failed to analyse notes.";

        try {
            const errorData = await response.json();

            if (typeof errorData.detail === "string") {
                message = errorData.detail;
            }
        } catch {
            // Use the default error message.
        }

        throw new Error(message);
    }

    const data: AnalysisResult = await response.json();

    return data;
}

export interface SavedNote {
    id: string;
    original_text: string;
    summary: string | null;
    created_at: string;
}

export async function saveNote(
    originalText: string,
    summary: string
): Promise<SavedNote> {
    const response = await fetch(
        `${API_BASE_URL}/api/notes`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                original_text: originalText,
                summary: summary,
            }),
        }
    );

    if (!response.ok) {
        throw new Error("Failed to save note.");
    }

    return response.json();
}