import React from "react";
import SearchBar from "./SearchBar";

const Header = ({ searchQuery, onSearchChange }) => {
  return (
    <div className="p-4 border-b border-gray-200">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-6 h-6 bg-black text-white flex items-center justify-center text-xs font-bold rounded">
          ⚗
        </div>
        <span className="font-semibold text-lg">TestKase</span>
      </div>

      <div className="flex gap-1 mb-4">
        <button className="px-3 py-1.5 bg-blue-500 text-white text-xs rounded">
          All Test Cases
        </button>
        <button className="px-3 py-1.5 bg-gray-100 text-gray-600 text-xs rounded">
          Unmapped
        </button>
        <button className="px-3 py-1.5 bg-gray-100 text-gray-600 text-xs rounded">
          Archive
        </button>
      </div>

      <SearchBar searchQuery={searchQuery} onSearchChange={onSearchChange} />
    </div>
  );
};

export default Header;
