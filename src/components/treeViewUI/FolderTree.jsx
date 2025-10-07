import React, { useState, useEffect } from "react";
import {
  ChevronRight,
  ChevronDown,
  FolderPlus,
  Expand,
  Folder,
} from "lucide-react";
import { useFolders, useSearch } from "../../hooks/useFolders";
import Header from "./Header";
import FolderItem from "./FolderItem";
import InlineInput from "./InlineInput";

const FolderTree = () => {
  const {
    folders,
    selectedId,
    isLoading,
    setSelectedId,
    toggleFolder,
    expandAll,
    createFolder,
    renameFolder,
    deleteFolder,
  } = useFolders();

  const { searchQuery, setSearchQuery, searchFolders } = useSearch();
  const [displayFolders, setDisplayFolders] = useState([]);
  const [isCreating, setIsCreating] = useState(null);
  const [isRenaming, setIsRenaming] = useState(null);

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (searchQuery.length >= 3) {
        const results = await searchFolders(searchQuery);
        setDisplayFolders(results);
      } else {
        setDisplayFolders(folders);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery, folders, searchFolders]);

  useEffect(() => {
    if (searchQuery.length < 3) {
      setDisplayFolders(folders);
    }
  }, [folders, searchQuery]);

  const handleCreateFolder = async (parentId, name) => {
    try {
      await createFolder(parentId, name);
      setIsCreating(null);
    } catch (error) {
      alert(error.message);
      setIsCreating(null);
    }
  };

  const handleRenameFolder = async (id, newName) => {
    try {
      await renameFolder(id, newName);
      setIsRenaming(null);
    } catch (error) {
      alert(error.message);
      setIsRenaming(null);
    }
  };

  const handleDeleteFolder = async (folder) => {
    try {
      await deleteFolder(folder);
    } catch (error) {
      alert(error.message);
    }
  };

  const handleStartCreating = (folder) => {
    setIsCreating(folder.id);
    setIsRenaming(null);
  };

  const handleStartRenaming = (folder) => {
    setIsRenaming(folder.id);
    setIsCreating(null);
  };

  const handleCancelEdit = () => {
    setIsCreating(null);
    setIsRenaming(null);
  };

  if (isLoading) {
    return (
      <div className="w-80 bg-white border-r border-gray-200 h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-2"></div>
          <p className="text-sm text-gray-600">Loading folders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-80 bg-white border-r border-gray-200 h-screen flex flex-col">
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <div className="flex-1 overflow-auto">
        <div className="p-2">
          {displayFolders.map((folder) => (
            <div key={folder.id}>
              {/* Root folder with special styling */}
              <div className="flex items-center gap-1 py-2 px-2 text-sm font-medium">
                <button
                  onClick={() => toggleFolder(folder.id)}
                  className="w-4 h-4 flex items-center justify-center"
                >
                  {folder.isExpanded ? (
                    <ChevronDown className="w-3 h-3 text-gray-600" />
                  ) : (
                    <ChevronRight className="w-3 h-3 text-gray-600" />
                  )}
                </button>

                <span className="flex-1">{folder.name}</span>

                <button
                  onClick={() => handleStartCreating(folder)}
                  className="w-4 h-4 hover:bg-gray-100 rounded"
                  title="Create Folder"
                >
                  <FolderPlus className="w-3 h-3 text-gray-600" />
                </button>

                <button
                  onClick={expandAll}
                  className="w-4 h-4 hover:bg-gray-100 rounded"
                  title="Expand All"
                >
                  <Expand className="w-3 h-3 text-gray-600" />
                </button>
              </div>

              {/* Creating at root level */}
              {isCreating === folder.id && (
                <div className="flex items-center gap-1 py-1 px-2 ml-4">
                  <Folder className="w-4 h-4 text-blue-500" />
                  <InlineInput
                    onSave={(name) => handleCreateFolder(folder.id, name)}
                    onCancel={handleCancelEdit}
                    placeholder="New folder name"
                  />
                </div>
              )}

              {/* Render children */}
              {folder.isExpanded && folder.children && (
                <div>
                  {folder.children.map((child) => (
                    <FolderItem
                      key={child.id}
                      folder={child}
                      onToggle={toggleFolder}
                      onSelect={setSelectedId}
                      selectedId={selectedId}
                      onStartCreating={handleStartCreating}
                      onStartRenaming={handleStartRenaming}
                      onDelete={handleDeleteFolder}
                      isCreating={isCreating === child.id}
                      isRenaming={isRenaming === child.id}
                      onCreateFolder={handleCreateFolder}
                      onRenameFolder={handleRenameFolder}
                      onCancelEdit={handleCancelEdit}
                    />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FolderTree;
