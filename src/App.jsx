import React from "react";
import FolderTree from "./components/treeViewUI/FolderTree";

const App = () => {
  return (
    <div className="h-screen bg-gray-50 flex">
      <div className="flex-shrink-0">
        <FolderTree />
      </div>

      <div className="flex-1 p-4 md:p-6 lg:p-8 overflow-auto">
        
      </div>
    </div>
  );
};

export default App;
