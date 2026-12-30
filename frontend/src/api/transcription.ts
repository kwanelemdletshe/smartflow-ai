const API_BASE_URL = "http://127.0.0.1:8000";

export interface TranscriptionResult {
    filename: string;
    transcript: string;
}

export async function transcribeAudio(
    file: File
): Promise<TranscriptionResult> {

    const formData = new FormData();

    formData.append("file", file);

    const response = await fetch(
        `${API_BASE_URL}/api/transcription`,
        {
            method: "POST",
            body: formData,
        }
    );

    if (!response.ok) {
        let message = "Audio transcription failed.";

        try {
            const errorData = await response.json();

            if (typeof errorData.detail === "string") {
                message = errorData.detail;
            }
        } catch {
            // Keep the default error message.
        }

        throw new Error(message);
    }

    return response.json();
}