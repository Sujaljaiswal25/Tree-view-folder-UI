// Mock API for folder management
let nextId = 1;

// Initial folder structure matching the screenshot
const initialFolders = [
  {
    id: "root",
    name: "Test Case Workspace",
    parentId: null,
    level: 0,
    isExpanded: true,
    children: [
      {
        id: "1",
        name: "Subtitle Position Tests upcoming",
        parentId: "root",
        level: 1,
        isExpanded: true,
        children: [
          {
            id: "2",
            name: "Login Tests-1",
            parentId: "1",
            level: 2,
            isExpanded: false,
            children: [],
          },
          {
            id: "3",
            name: "Login Tests-2",
            parentId: "1",
            level: 2,
            isExpanded: false,
            children: [],
          },
        ],
      },
      {
        id: "4",
        name: "Subtitle Position Tests newtool",
        parentId: "root",
        level: 1,
        isExpanded: false,
        children: [],
      },
    ],
  },
];

export const flattenFolders = (folders, result = []) => {
  folders.forEach((folder) => {
    result.push(folder);
    if (folder.children && folder.children.length > 0) {
      flattenFolders(folder.children, result);
    }
  });
  return result;
};

export const buildFolderTree = (flatFolders) => {
  const map = {};
  const roots = [];

  flatFolders.forEach((folder) => {
    map[folder.id] = { ...folder, children: [] };
  });

  flatFolders.forEach((folder) => {
    if (folder.parentId === null) {
      roots.push(map[folder.id]);
    } else if (map[folder.parentId]) {
      map[folder.parentId].children.push(map[folder.id]);
    }
  });

  return roots;
};

export const findFolderById = (folders, id) => {
  return flattenFolders(folders).find((folder) => folder.id === id);
};

export const getAllChildrenIds = (folder) => {
  const ids = [folder.id];
  if (folder.children) {
    folder.children.forEach((child) => {
      ids.push(...getAllChildrenIds(child));
    });
  }
  return ids;
};

export class FolderAPI {
  constructor() {
    this.folders = [...initialFolders];
    nextId = 5; 
  }

  flattenFolders(folders = this.folders) {
    return flattenFolders(folders);
  }

  getFolders() {
    return new Promise((resolve) => {
      setTimeout(() => resolve([...this.folders]), 100);
    });
  }

  createFolder(name, parentId = "root") {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (!name || name.trim().length === 0) {
          reject(new Error("Folder name cannot be empty"));
          return;
        }

        if (name.length > 100) {
          reject(new Error("Folder name cannot exceed 100 characters"));
          return;
        }

        const flatFolders = flattenFolders(this.folders);
        const parent = flatFolders.find((f) => f.id === parentId);

        if (!parent) {
          reject(new Error("Parent folder not found"));
          return;
        }

        if (parent.level >= 2) {
          reject(new Error("Maximum folder depth reached"));
          return;
        }

        const siblings = parent.children || [];
        if (
          siblings.some(
            (sibling) => sibling.name.toLowerCase() === name.toLowerCase()
          )
        ) {
          reject(
            new Error(
              "A folder with this name already exists in the same location"
            )
          );
          return;
        }

        const newFolder = {
          id: String(nextId++),
          name: name.trim(),
          parentId: parentId,
          level: parent.level + 1,
          isExpanded: false,
          children: [],
        };

        parent.children.push(newFolder);
        parent.isExpanded = true; 

        resolve(newFolder);
      }, 100);
    });
  }

  renameFolder(id, newName) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (!newName || newName.trim().length === 0) {
          reject(new Error("Folder name cannot be empty"));
          return;
        }

        if (newName.length > 100) {
          reject(new Error("Folder name cannot exceed 100 characters"));
          return;
        }

        const flatFolders = flattenFolders(this.folders);
        const folder = flatFolders.find((f) => f.id === id);

        if (!folder) {
          reject(new Error("Folder not found"));
          return;
        }

        const parent = flatFolders.find((f) => f.id === folder.parentId);
        if (parent) {
          const siblings = parent.children.filter((child) => child.id !== id);
          if (
            siblings.some(
              (sibling) => sibling.name.toLowerCase() === newName.toLowerCase()
            )
          ) {
            reject(
              new Error(
                "A folder with this name already exists in the same location"
              )
            );
            return;
          }
        }

        folder.name = newName.trim();
        resolve(folder);
      }, 100);
    });
  }

  deleteFolder(id) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (id === "root") {
          reject(new Error("Cannot delete root folder"));
          return;
        }

        const flatFolders = flattenFolders(this.folders);
        const folder = flatFolders.find((f) => f.id === id);

        if (!folder) {
          reject(new Error("Folder not found"));
          return;
        }

        const parent = flatFolders.find((f) => f.id === folder.parentId);
        if (parent) {
          const index = parent.children.findIndex((child) => child.id === id);
          if (index !== -1) {
            parent.children.splice(index, 1);
          }
        }

        resolve({ deletedFolder: folder, parent });
      }, 100);
    });
  }

  toggleFolder(id) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const flatFolders = flattenFolders(this.folders);
        const folder = flatFolders.find((f) => f.id === id);

        if (folder) {
          folder.isExpanded = !folder.isExpanded;
        }

        resolve(folder);
      }, 50);
    });
  }

  expandAll() {
    return new Promise((resolve) => {
      setTimeout(() => {
        const flatFolders = flattenFolders(this.folders);
        flatFolders.forEach((folder) => {
          folder.isExpanded = true;
        });
        resolve(this.folders);
      }, 100);
    });
  }

  searchFolders(query) {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (!query || query.length < 3) {
          resolve(this.folders);
          return;
        }

        const flatFolders = flattenFolders(this.folders);
        const matchingFolders = flatFolders.filter((folder) =>
          folder.name.toLowerCase().includes(query.toLowerCase())
        );

       
        const relevantFolderIds = new Set();

        matchingFolders.forEach((folder) => {
          relevantFolderIds.add(folder.id);

          let currentParentId = folder.parentId;
          while (currentParentId) {
            relevantFolderIds.add(currentParentId);
            const parent = flatFolders.find((f) => f.id === currentParentId);
            currentParentId = parent ? parent.parentId : null;
          }
        });

        const filteredFolders = flatFolders.filter((folder) =>
          relevantFolderIds.has(folder.id)
        );

        const searchResults = buildFolderTree(filteredFolders);
        resolve(searchResults);
      }, 200);
    });
  }
}

export const folderAPI = new FolderAPI();
