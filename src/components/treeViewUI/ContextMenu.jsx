import React, { useEffect, useRef } from "react";
import { clsx } from "clsx";

const ContextMenu = ({
  isOpen,
  x,
  y,
  onClose,
  folder,
  onRename,
  onAddFolder,
  onDelete,
  maxDepthReached,
}) => {
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={menuRef}
      className="fixed bg-white border border-gray-200 rounded-lg shadow-xl py-2 z-50 min-w-[160px]"
      style={{ left: x, top: y }}
    >
      <button
        onClick={() => {
          onRename(folder);
          onClose();
        }}
        className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2 transition-colors"
      >
        Rename
      </button>
      <button
        onClick={() => {
          onAddFolder(folder);
          onClose();
        }}
        disabled={maxDepthReached}
        className={clsx(
          "w-full px-3 py-2 text-left text-sm flex items-center gap-2 transition-colors",
          maxDepthReached
            ? "text-gray-400 cursor-not-allowed bg-gray-50"
            : "hover:bg-gray-50 active:bg-gray-100"
        )}
        title={
          maxDepthReached
            ? "Maximum folder depth reached (3 levels)"
            : "Create a new sub-folder"
        }
      >
        Add Folder
        {maxDepthReached && <span className="text-xs">(Max depth)</span>}
      </button>
      <button
        className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2 text-gray-400 cursor-not-allowed transition-colors"
        disabled
      >
        Add Test Case
      </button>
      {folder.id !== "root" && (
        <button
          onClick={() => {
            onDelete(folder);
            onClose();
          }}
          className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 text-red-600 flex items-center gap-2 transition-colors"
        >
          Delete
        </button>
      )}
    </div>
  );
};

export default ContextMenu;
