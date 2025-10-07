import React, { useState } from "react";
import {
  ChevronRight,
  ChevronDown,
  MoreHorizontal,
  Folder,
  FolderOpen,
} from "lucide-react";
import { clsx } from "clsx";
import ContextMenu from "./ContextMenu";
import InlineInput from "./InlineInput";

const FolderItem = ({
  folder,
  onToggle,
  onSelect,
  selectedId,
  onStartCreating,
  onStartRenaming,
  onDelete,
  isCreating,
  isRenaming,
  onCreateFolder,
  onRenameFolder,
  onCancelEdit,
}) => {
  const [contextMenu, setContextMenu] = useState({ isOpen: false, x: 0, y: 0 });

  const hasChildren = folder.children && folder.children.length > 0;
  const isSelected = selectedId === folder.id;
  const maxDepthReached = folder.level >= 2;

  const handleContextMenu = (e) => {
    e.preventDefault();
    setContextMenu({
      isOpen: true,
      x: e.clientX,
      y: e.clientY,
    });
  };

  const handleToggle = (e) => {
    e.stopPropagation();
    onToggle(folder.id);
  };

  const handleSelect = () => {
    onSelect(folder.id);
  };

  const handleThreeDotsClick = (e) => {
    e.stopPropagation();
    setContextMenu({
      isOpen: true,
      x: e.clientX,
      y: e.clientY,
    });
  };

  const FolderIcon = folder.isExpanded && hasChildren ? FolderOpen : Folder;

  return (
    <div>
      <div
        className={clsx(
          "flex items-center gap-1 py-2 px-2 cursor-pointer hover:bg-blue-50 group transition-all duration-200 rounded-md mx-1",
          isSelected && "bg-blue-100 border-l-3 border-blue-500 shadow-sm",
          "text-sm"
        )}
        style={{ paddingLeft: `${8 + folder.level * 12}px` }}
        onClick={handleSelect}
        onContextMenu={handleContextMenu}
      >
        <button
          onClick={handleToggle}
          className={clsx(
            "w-4 h-4 flex items-center justify-center",
            !hasChildren && "invisible"
          )}
        >
          {hasChildren &&
            (folder.isExpanded ? (
              <ChevronDown className="w-3 h-3 text-gray-600" />
            ) : (
              <ChevronRight className="w-3 h-3 text-gray-600" />
            ))}
        </button>

        <FolderIcon className="w-4 h-4 text-blue-500 flex-shrink-0" />

        <div className="flex-1 min-w-0">
          {isRenaming ? (
            <InlineInput
              value={folder.name}
              onSave={(newName) => onRenameFolder(folder.id, newName)}
              onCancel={onCancelEdit}
            />
          ) : (
            <span className="block truncate" title={folder.name}>
              {folder.name}
            </span>
          )}
        </div>

        <button
          onClick={handleThreeDotsClick}
          className="w-6 h-6 opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-gray-200 rounded flex items-center justify-center"
          title="More options"
        >
          <MoreHorizontal className="w-4 h-4 text-gray-500" />
        </button>
      </div>

      <ContextMenu
        isOpen={contextMenu.isOpen}
        x={contextMenu.x}
        y={contextMenu.y}
        onClose={() => setContextMenu({ isOpen: false, x: 0, y: 0 })}
        folder={folder}
        onRename={onStartRenaming}
        onAddFolder={onStartCreating}
        onDelete={onDelete}
        maxDepthReached={maxDepthReached}
      />

      {isCreating && (
        <div
          className="flex items-center gap-1 py-1 px-2"
          style={{ paddingLeft: `${24 + folder.level * 12}px` }}
        >
          <Folder className="w-4 h-4 text-blue-500" />
          <InlineInput
            onSave={(name) => onCreateFolder(folder.id, name)}
            onCancel={onCancelEdit}
            placeholder="New folder name"
          />
        </div>
      )}

      {folder.isExpanded && hasChildren && (
        <div>
          {folder.children.map((child) => (
            <FolderItem
              key={child.id}
              folder={child}
              onToggle={onToggle}
              onSelect={onSelect}
              selectedId={selectedId}
              onStartCreating={onStartCreating}
              onStartRenaming={onStartRenaming}
              onDelete={onDelete}
              isCreating={isCreating === child.id}
              isRenaming={isRenaming === child.id}
              onCreateFolder={onCreateFolder}
              onRenameFolder={onRenameFolder}
              onCancelEdit={onCancelEdit}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default FolderItem;
