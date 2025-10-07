import { useState, useEffect } from "react";
import { folderAPI } from "../data/mockApi";

export const useFolders = () => {
  const [folders, setFolders] = useState([]);
  const [selectedId, setSelectedId] = useState("root");
  const [isLoading, setIsLoading] = useState(true);

  const loadFolders = async (showLoading = false) => {
    try {
      if (showLoading) {
        setIsLoading(true);
      }
      const data = await folderAPI.getFolders();
      setFolders(data);
    } catch (error) {
      console.error("Failed to load folders:", error);
    } finally {
      if (showLoading) {
        setIsLoading(false);
      }
    }
  };

  useEffect(() => {
    loadFolders(true);
  }, []);

  const toggleFolder = async (id) => {
    try {
      await folderAPI.toggleFolder(id);
      loadFolders();
    } catch (error) {
      console.error("Failed to toggle folder:", error);
    }
  };

  const expandAll = async () => {
    try {
      await folderAPI.expandAll();
      loadFolders();
    } catch (error) {
      console.error("Failed to expand all folders:", error);
    }
  };

  const createFolder = async (parentId, name) => {
    try {
      const newFolder = await folderAPI.createFolder(name, parentId);
      await loadFolders();
      setSelectedId(newFolder.id);
      return newFolder;
    } catch (error) {
      throw error;
    }
  };

  const renameFolder = async (id, newName) => {
    try {
      await folderAPI.renameFolder(id, newName);
      loadFolders();
    } catch (error) {
      throw error;
    }
  };

  const deleteFolder = async (folder) => {
    try {
      const flatFolders = folderAPI.flattenFolders(folders);
      const parentFolder = flatFolders.find((f) => f.id === folder.parentId);
      let newSelectedId = "root";

      if (parentFolder && parentFolder.children) {
        const siblingIndex = parentFolder.children.findIndex(
          (child) => child.id === folder.id
        );

        if (siblingIndex > 0) {
          newSelectedId = parentFolder.children[siblingIndex - 1].id;
        } else if (siblingIndex < parentFolder.children.length - 1) {
          newSelectedId = parentFolder.children[siblingIndex + 1].id;
        } else {
          newSelectedId = parentFolder.id;
        }
      }

      await folderAPI.deleteFolder(folder.id);
      setSelectedId(newSelectedId);
      loadFolders();
    } catch (error) {
      throw error;
    }
  };

  return {
    folders,
    selectedId,
    isLoading,
    setSelectedId,
    toggleFolder,
    expandAll,
    createFolder,
    renameFolder,
    deleteFolder,
  };
};

export const useSearch = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const searchFolders = async (query) => {
    try {
      const results = await folderAPI.searchFolders(query);
      return results;
    } catch (error) {
      console.error("Search failed:", error);
      return [];
    }
  };

  return {
    searchQuery,
    setSearchQuery,
    searchFolders,
  };
};
