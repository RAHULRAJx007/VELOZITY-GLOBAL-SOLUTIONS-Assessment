import { useStore } from "../store/useStore";
import { useState } from "react";

const columns = [
  { key: "todo", title: "To Do" },
  { key: "inprogress", title: "In Progress" },
  { key: "review", title: "Review" },
  { key: "done", title: "Done" },
];

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "critical":
      return "bg-red-500 text-white";
    case "high":
      return "bg-orange-400 text-white";
    case "medium":
      return "bg-yellow-300";
    case "low":
      return "bg-green-300";
    default:
      return "bg-gray-200";
  }
};

const getInitials = (name: string) => {
  return name.charAt(0).toUpperCase();
};

const formatDate = (date: string) => {
  const d = new Date(date);
  const today = new Date();

  const diffDays = Math.floor(
    (today.getTime() - d.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (diffDays === 0) return "Due Today";
  if (diffDays > 7) return `${diffDays} days overdue`;

  return d.toLocaleDateString();
};

const isOverdue = (date: string) => {
  return new Date(date) < new Date();
};

const Kanban = () => {
  const tasks = useStore((state) => state.tasks);
  const setTasks = useStore((state) => state.setTasks);

  const [draggedTask, setDraggedTask] = useState<any>(null);
  const [activeColumn, setActiveColumn] = useState<string | null>(null);

  return (
    <div className="flex gap-4 p-4 overflow-x-auto">
      {columns.map((column) => {
        const columnTasks = tasks.filter(
          (task) => task.status === column.key
        );

        return (
          <div
            key={column.key}
            onDragOver={(e) => {
              e.preventDefault();
              setActiveColumn(column.key);
            }}
            onDragLeave={() => setActiveColumn(null)}
            onDrop={() => {
              if (!draggedTask) return;

              const updatedTasks = tasks.map((task) =>
                task.id === draggedTask.id
                  ? { ...task, status: column.key as "todo" | "inprogress" | "review" | "done" }
                  : task
              );

              setTasks(updatedTasks);
              setDraggedTask(null);
              setActiveColumn(null);
            }}
            className={`rounded p-3 w-64 flex-shrink-0 transition ${
              activeColumn === column.key
                ? "bg-blue-100"
                : "bg-gray-100"
            }`}
          >
            {/* Header */}
            <div className="font-bold mb-3 flex justify-between">
              <span>{column.title}</span>
              <span className="text-sm text-gray-500">
                {columnTasks.length}
              </span>
            </div>

            {/* Tasks */}
            <div className="space-y-3 max-h-[70vh] overflow-y-auto">
              {columnTasks.length === 0 ? (
                <div className="text-gray-400 text-sm text-center py-4">
                  No tasks
                </div>
              ) : (
                columnTasks.map((task) => (
                  <div
                    key={task.id}
                    draggable
                    onDragStart={() => setDraggedTask(task)}
                    onDragEnd={() => setDraggedTask(null)}
                    className={`p-3 rounded shadow space-y-2 cursor-grab active:cursor-grabbing transition ${
                      draggedTask?.id === task.id
                        ? "opacity-50 bg-gray-200"
                        : "bg-white"
                    }`}
                  >
                    {/* Title */}
                    <div className="font-medium">{task.title}</div>

                    {/* Assignee */}
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs">
                        {getInitials(task.assignee)}
                      </div>
                      <span className="text-gray-600">
                        {task.assignee}
                      </span>
                    </div>

                    {/* Priority */}
                    <div
                      className={`text-xs px-2 py-1 rounded w-fit ${getPriorityColor(
                        task.priority
                      )}`}
                    >
                      {task.priority.toUpperCase()}
                    </div>

                    {/* Due Date */}
                    <div
                      className={`text-xs ${
                        isOverdue(task.dueDate)
                          ? "text-red-500"
                          : "text-gray-500"
                      }`}
                    >
                      {formatDate(task.dueDate)}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Kanban;