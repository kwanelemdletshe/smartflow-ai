import type { Task } from "./notes";

const API_BASE_URL = "http://127.0.0.1:8000";

export interface SavedTask extends Task {
    id: string;
    note_id: string;
    status: "pending" | "completed";
    created_at: string;
}

export async function createTask(
    noteId: string,
    task: Task
): Promise<SavedTask> {
    const response = await fetch(
        `${API_BASE_URL}/api/tasks`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                note_id: noteId,
                ...task,
            }),
        }
    );

    if (!response.ok) {
        throw new Error("Failed to save task.");
    }

    return response.json();
}

export async function getTasks(): Promise<SavedTask[]> {
    const response = await fetch(
        `${API_BASE_URL}/api/tasks`
    );

    if (!response.ok) {
        throw new Error("Failed to load tasks.");
    }

    return response.json();
}

export async function updateTaskStatus(
    taskId: string,
    status: "pending" | "completed"
): Promise<SavedTask> {
    const response = await fetch(
        `${API_BASE_URL}/api/tasks/${taskId}`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ status }),
        }
    );

    if (!response.ok) {
        throw new Error("Failed to update task.");
    }

    return response.json();
}

export async function updateTaskPriority(
    taskId: string,
    priority: "low" | "medium" | "high"
): Promise<SavedTask> {
    const response = await fetch(
        `${API_BASE_URL}/api/tasks/${taskId}`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ priority }),
        }
    );

    if (!response.ok) {
        throw new Error("Failed to update priority.");
    }

    return response.json();
}


export async function deleteTask(
    taskId: string
): Promise<void> {
    const response = await fetch(
        `${API_BASE_URL}/api/tasks/${taskId}`,
        {
            method: "DELETE",
        }
    );

    if (!response.ok) {
        throw new Error("Failed to delete task.");
    }
}
