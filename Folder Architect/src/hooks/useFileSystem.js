import { useState } from 'react';

const initialData = {
  id: "root",
  name: "project-nexus",
  isFolder: true,
  items: [
    {
      id: "1",
      name: "src",
      isFolder: true,
      items: [
        { id: "2", name: "App.jsx", isFolder: false },
        { id: "3", name: "index.css", isFolder: false },
      ],
    },
    { id: "4", name: "package.json", isFolder: false },
  ],
};

export const useFileSystem = () => {
  const [data, setData] = useState(initialData);

  const insertNode = (tree, parentId, name, isFolder) => {
    if (tree.id === parentId && tree.isFolder) {
      return {
        ...tree,
        items: [
          ...tree.items,
          {
            id: new Date().getTime().toString(),
            name,
            isFolder,
            items: isFolder ? [] : undefined,
          },
        ],
      };
    }

    if (tree.items) {
      return {
        ...tree,
        items: tree.items.map((item) => insertNode(item, parentId, name, isFolder)),
      };
    }

    return tree;
  };

  const deleteNode = (tree, id) => {
    if (tree.id === id) return null;

    if (tree.items) {
      return {
        ...tree,
        items: tree.items
          .map((item) => deleteNode(item, id))
          .filter((item) => item !== null),
      };
    }

    return tree;
  };

  const addNode = (parentId, name, isFolder) => {
    const updatedTree = insertNode(data, parentId, name, isFolder);
    setData(updatedTree);
  };

  const removeNode = (id) => {
    const updatedTree = deleteNode(data, id);
    setData(updatedTree);
  };

  return { data, addNode, removeNode };
};
