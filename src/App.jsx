import React, { useState } from "react";
import SegmentDrawer from "./components/SegmentDrawer";
import "./App.css";
const App = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <button
        onClick={() => setIsDrawerOpen(true)}
        className="border border-teal-700 text-teal-700 px-6 py-3 rounded-lg text-lg hover:bg-teal-700 hover:text-white transition"
      >
        Save segment
      </button>

      <SegmentDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
    </div>
  );
};

export default App;
