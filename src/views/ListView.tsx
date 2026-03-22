import { useStore } from "../store/useStore";
import { useState, useRef } from "react";

const ROW_HEIGHT = 50;
const VISIBLE_COUNT = 10;
const BUFFER = 5;

const ListView = () => {
  const tasks = useStore((state) => state.tasks);
  const setTasks = useStore((state) => state.setTasks);

  const [sortField, setSortField] = useState<string>("title");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollTop, setScrollTop] = useState(0);

  const handleScroll = () => {
    if (containerRef.current) {
      setScrollTop(containerRef.current.scrollTop);
    }
  };

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  const handleStatusChange = (taskId: string, newStatus: "todo" | "inprogress" | "review" | "done") => {
    const updatedTasks = tasks.map((task) =>
      task.id === taskId ? { ...task, status: newStatus } : task
    );
    setTasks(updatedTasks);
  };

  const sortedTasks = [...tasks].sort((a, b) => {
    const valueA = a[sortField as keyof typeof a];
    const valueB = b[sortField as keyof typeof b];

    if (valueA < valueB) return sortOrder === "asc" ? -1 : 1;
    if (valueA > valueB) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  // 🔥 Virtual scroll calculations
  const startIndex = Math.max(
    0,
    Math.floor(scrollTop / ROW_HEIGHT) - BUFFER
  );
  const endIndex = Math.min(
    sortedTasks.length,
    startIndex + VISIBLE_COUNT + BUFFER * 2
  );

  const visibleTasks = sortedTasks.slice(startIndex, endIndex);

  const totalHeight = sortedTasks.length * ROW_HEIGHT;
  const offsetY = startIndex * ROW_HEIGHT;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">List View</h1>

      {/* Header */}
      <div className="grid grid-cols-4 bg-gray-200 p-2 font-semibold">
        <div onClick={() => handleSort("title")} className="cursor-pointer">
          Title
        </div>
        <div onClick={() => handleSort("status")} className="cursor-pointer">
          Status
        </div>
        <div onClick={() => handleSort("priority")} className="cursor-pointer">
          Priority
        </div>
        <div onClick={() => handleSort("assignee")} className="cursor-pointer">
          Assignee
        </div>
      </div>

      {/* Scroll Container */}
      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="h-[400px] overflow-y-auto border"
      >
        <div style={{ height: totalHeight, position: "relative" }}>
          <div
            style={{
              transform: `translateY(${offsetY}px)`,
              position: "absolute",
              width: "100%",
            }}
          >
            {visibleTasks.map((task) => (
              <div
                key={task.id}
                className="grid grid-cols-4 p-2 border-b items-center"
                style={{ height: ROW_HEIGHT }}
              >
                <div>{task.title}</div>

                <div>
                  <select
                    value={task.status}
                    onChange={(e) =>
                      handleStatusChange(task.id, e.target.value as "todo" | "inprogress" | "review" | "done")
                    }
                    className="border p-1 rounded"
                  >
                    <option value="todo">To Do</option>
                    <option value="inprogress">In Progress</option>
                    <option value="review">Review</option>
                    <option value="done">Done</option>
                  </select>
                </div>

                <div>{task.priority}</div>
                <div>{task.assignee}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListView;