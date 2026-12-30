import { useState } from "react";

import { transcribeAudio } from "../api/transcription";

interface AudioUploadProps {
    onTranscriptReady: (transcript: string) => void;
}

function AudioUpload({
    onTranscriptReady,
}: AudioUploadProps) {

    const [selectedFile, setSelectedFile] =
        useState<File | null>(null);

    const [uploading, setUploading] = useState(false);

    const [error, setError] =
        useState<string | null>(null);

    async function handleUpload() {
        if (!selectedFile) {
            setError("Please select an audio file.");
            return;
        }

        setUploading(true);
        setError(null);

        try {
            const result = await transcribeAudio(selectedFile);

            onTranscriptReady(result.transcript);

        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Transcription failed."
            );

        } finally {
            setUploading(false);
        }
    }

    return (
        <div className="audio-upload">

            <h3>Audio Transcription</h3>

            <p>
                Upload a meeting recording or voice note.
            </p>

            <input
                type="file"
                accept=".mp3,.wav,.m4a,.webm,audio/*"
                onChange={(event) =>
                    setSelectedFile(
                        event.target.files?.[0] ?? null
                    )
                }
            />

            <button
                onClick={handleUpload}
                disabled={uploading || !selectedFile}
            >
                {uploading
                    ? "Transcribing..."
                    : "Transcribe Audio"}
            </button>

            {error && (
                <div className="error-message" role="alert">
                    {error}
                </div>
            )}

        </div>
    );
}

export default AudioUpload;