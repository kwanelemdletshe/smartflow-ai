import { useEffect, useState } from "react";
import AudioUpload from "./components/AudioUpload";
import type { Task } from "./api/notes";
import {
  analyzeNotes,
  saveNote,
  type AnalysisResult,
} from "./api/notes";

import {
  createTask,
  getTasks,
  updateTaskStatus,
  type SavedTask,
} from "./api/tasks";

import "./App.css";
import TaskDashboard from "./components/tasks/TaskDashboard";

import {
  deleteTask,
  updateTaskPriority,
} from "./api/tasks";

function App() {
  const [notes, setNotes] = useState("");

  const [result, setResult] =
    useState<AnalysisResult | null>(null);

  const [savedTasks, setSavedTasks] =
    useState<SavedTask[]>([]);

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);


  async function loadTasks() {
    try {
      const tasks = await getTasks();
      setSavedTasks(tasks);
    } catch {
      setError("Could not load saved tasks.");
    }
  }


  useEffect(() => {
    getTasks()
      .then(setSavedTasks)
      .catch(() => setError("Could not load saved tasks."));
  }, []);


  async function handleAnalyze() {
    if (!notes.trim()) {
      setError("Please enter some notes.");
      return;
    }

    setLoading(true);
    setError(null);
    setMessage(null);
    setResult(null);

    try {
      const analysis = await analyzeNotes(notes);
      setResult(analysis);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Analysis failed."
      );
    } finally {
      setLoading(false);
    }
  }


  async function handleSave() {
    if (!result) return;

    const hasEmptyTitle = result.tasks.some(
      (task) => !task.title.trim()
    );

    if (hasEmptyTitle) {
      setError("Task titles cannot be empty.");
      return;
    }
    
    setSaving(true);
    setError(null);
    setMessage(null);

    try {
      const savedNote = await saveNote(
        notes,
        result.summary
      );

      for (const task of result.tasks) {
        await createTask(savedNote.id, task);
      }

      await loadTasks();

      setMessage("Notes and tasks saved successfully!");

      setResult(null);
      setNotes("");

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to save notes and tasks."
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteTask(taskId: string) {
    try {
      await deleteTask(taskId);
      await loadTasks();
    } catch {
      setError("Failed to delete task.");
    }
  }


  async function handlePriorityChange(
    taskId: string,
    priority: "low" | "medium" | "high"
  ) {
    try {
      await updateTaskPriority(taskId, priority);
      await loadTasks();
    } catch {
      setError("Failed to update priority.");
    }
  }

  async function handleToggleTask(task: SavedTask) {
    const newStatus =
      task.status === "completed"
        ? "pending"
        : "completed";

    try {
      await updateTaskStatus(task.id, newStatus);
      await loadTasks();
    } catch {
      setError("Failed to update task.");
    }
  }


  return (
    <div className="app-container">

      <header className="app-header">
        <h1>SmartFlow AI</h1>
        <p>Your intelligent productivity assistant</p>
      </header>

      <main className="main-content">

        <section className="notes-section">

          <h2>AI Notes Organiser</h2>

          <p>
            Transform messy notes into organised tasks.
          </p>
          
          <AudioUpload
            onTranscriptReady={(transcript) => {
              setNotes(transcript);
              setResult(null);
              setError(null);
            }}
          />

          <textarea
            placeholder="Paste your notes here..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={8}
          />

          <button
            onClick={handleAnalyze}
            disabled={loading || saving}
          >
            {loading ? "Analysing..." : "Analyse Notes"}
          </button>

          {error && (
            <div className="error-message" role="alert">
              {error}
            </div>
          )}

          {message && (
            <p className="success-message" role="status">
              {message}
            </p>
          )}

          {result && (
            <div className="results-section">

              <h2>AI Summary</h2>
              <p>{result.summary}</p>

              <h2>Extracted Tasks</h2>

              {result.tasks.length === 0 ? (
                <p>No tasks found.</p>
              ) : (
                <div className="tasks-list">
                    {result.tasks.map((task, index) => (
                      <div className="task-card" key={index}>

                        <label>
                          Task Title
                          <input
                            type="text"
                            value={task.title}
                            onChange={(e) =>
                              updateExtractedTask(
                                index,
                                "title",
                                e.target.value
                              )
                            }
                          />
                        </label>

                        <label>
                          Owner
                          <input
                            type="text"
                            value={task.owner ?? ""}
                            onChange={(e) =>
                              updateExtractedTask(
                                index,
                                "owner",
                                e.target.value.trim() || null
                              )
                            }
                          />
                        </label>

                        <label>
                          Due Date
                          <input
                            type="date"
                            value={task.due_date ?? ""}
                            onChange={(e) =>
                              updateExtractedTask(
                                index,
                                "due_date",
                                e.target.value || null
                              )
                            }
                          />
                        </label>

                        <label>
                          Priority
                          <select
                            value={task.priority}
                            onChange={(e) =>
                              updateExtractedTask(
                                index,
                                "priority",
                                e.target.value as Task["priority"]
                              )
                            }
                          >
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                          </select>
                        </label>

                        <button
                          type="button"
                          className="delete-button"
                          onClick={() => removeExtractedTask(index)}
                        >
                          Remove Task
                        </button>

                      </div>
                    ))}
                </div>
              )}

              <button
                onClick={handleSave}
                disabled={saving}
              >
                {saving ? "Saving..." : "Save Notes & Tasks"}
              </button>

            </div>
          )}

          <TaskDashboard
            tasks={savedTasks}
            onToggle={handleToggleTask}
            onDelete={handleDeleteTask}
            onPriorityChange={handlePriorityChange}
          />

        </section>

      </main>

    </div>
  );

  function updateExtractedTask<K extends keyof Task>(
    index: number,
    field: K,
    value: Task[K]
  ) {
    setResult((previous) => {
      if (!previous) return null;

      const updatedTasks = [...previous.tasks];

      updatedTasks[index] = {
        ...updatedTasks[index],
        [field]: value,
      };

      return {
        ...previous,
        tasks: updatedTasks,
      };
    });
  }

  function removeExtractedTask(index: number) {
    setResult((previous) => {
      if (!previous) return null;

      return {
        ...previous,
        tasks: previous.tasks.filter(
          (_, taskIndex) => taskIndex !== index
        ),
      };
    });
  }
}

export default App;