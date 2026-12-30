import { useState } from "react";

import type { SavedTask } from "../../api/tasks";

interface TaskDashboardProps {
    tasks: SavedTask[];
    onToggle: (task: SavedTask) => Promise<void>;
    onDelete: (taskId: string) => Promise<void>;
    onPriorityChange: (
        taskId: string,
        priority: "low" | "medium" | "high"
    ) => Promise<void>;
}

type FilterType = "all" | "pending" | "completed";

function TaskDashboard({
    tasks,
    onToggle,
    onDelete,
    onPriorityChange,
}: TaskDashboardProps) {

    const [filter, setFilter] =
        useState<FilterType>("all");

    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(
        (task) => task.status === "completed"
    ).length;

    const pendingTasks = tasks.filter(
        (task) => task.status === "pending"
    ).length;

    const today = new Date().toLocaleDateString("en-CA");

    const overdueTasks = tasks.filter(
        (task) =>
            task.status === "pending" &&
            task.due_date !== null &&
            task.due_date < today
    ).length;

    const filteredTasks = tasks.filter((task) => {
        if (filter === "all") return true;

        return task.status === filter;
    });

    return (
        <section className="dashboard-section">

            <h2>Task Dashboard</h2>

            <div className="stats-grid">

                <div className="stat-card">
                    <h3>Total Tasks</h3>
                    <p>{totalTasks}</p>
                </div>

                <div className="stat-card">
                    <h3>Pending</h3>
                    <p>{pendingTasks}</p>
                </div>

                <div className="stat-card">
                    <h3>Completed</h3>
                    <p>{completedTasks}</p>
                </div>

                <div className="stat-card">
                    <h3>Overdue</h3>
                    <p>{overdueTasks}</p>
                </div>

            </div>

            <div className="task-filters">

                <button onClick={() => setFilter("all")}>
                    All
                </button>

                <button onClick={() => setFilter("pending")}>
                    Pending
                </button>

                <button onClick={() => setFilter("completed")}>
                    Completed
                </button>

            </div>

            <div className="tasks-list">

                {filteredTasks.length === 0 ? (
                    <p>No tasks found.</p>
                ) : (
                    filteredTasks.map((task) => (

                        <div className="task-card" key={task.id}>

                            <h3>{task.title}</h3>

                            <p>
                                Owner: {task.owner ?? "Not specified"}
                            </p>

                            <p>
                                Due: {task.due_date ?? "Not specified"}
                            </p>

                            <p>Status: {task.status}</p>

                            <label>
                                Priority:
                                <select
                                    value={task.priority}
                                    onChange={(e) =>
                                        onPriorityChange(
                                            task.id,
                                            e.target.value as
                                            "low" | "medium" | "high"
                                        )
                                    }
                                >
                                    <option value="low">Low</option>
                                    <option value="medium">Medium</option>
                                    <option value="high">High</option>
                                </select>
                            </label>

                            <div className="task-actions">

                                <button onClick={() => onToggle(task)}>
                                    {task.status === "completed"
                                        ? "Mark Pending"
                                        : "Mark Completed"}
                                </button>

                                <button
                                    className="delete-button"
                                    onClick={() => onDelete(task.id)}
                                >
                                    Delete
                                </button>

                            </div>

                        </div>

                    ))
                )}

            </div>

        </section>
    );
}

export default TaskDashboard;