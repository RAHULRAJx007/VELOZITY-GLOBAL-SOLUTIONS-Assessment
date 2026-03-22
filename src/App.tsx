import { useState } from "react";
import ListView from "./views/ListView";
import Kanban from "./views/Kanban";
import Timeline from "./views/Timeline";

function App() {
  const [view, setView] = useState<"list" | "kanban" | "timeline">("list");

  const renderView = () => {
    if (view === "list") return <ListView />;
    if (view === "kanban") return <Kanban />;
    if (view === "timeline") return <Timeline />;
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* 🔥 VIEW SWITCHER */}
      <div className="flex gap-4 p-4 bg-white shadow">
        <button
          onClick={() => setView("list")}
          className={`px-4 py-2 rounded ${
            view === "list" ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
        >
          List
        </button>

        <button
          onClick={() => setView("kanban")}
          className={`px-4 py-2 rounded ${
            view === "kanban" ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
        >
          Kanban
        </button>

        <button
          onClick={() => setView("timeline")}
          className={`px-4 py-2 rounded ${
            view === "timeline" ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
        >
          Timeline
        </button>
      </div>

      {/* 🔥 ACTIVE VIEW */}
      {renderView()}
    </div>
  );
}

export default App;