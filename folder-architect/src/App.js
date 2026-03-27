import React, { useState } from "react";
import "./App.css";

function App() {
  const [structure, setStructure] = useState({
    name: "root",
    type: "folder",
    children: []
  });

  const [path, setPath] = useState([]);
  const [clipboard, setClipboard] = useState(null);
  const [mode, setMode] = useState(""); // copy / cut

  // GET CURRENT FOLDER
  const getCurrentFolder = () => {
    let current = structure;
    path.forEach((p) => {
      current = current.children.find((c) => c.name === p);
    });
    return current;
  };

  // CREATE FOLDER
  const addFolder = () => {
    const name = prompt("Enter folder name");
    if (!name) return;

    const updated = { ...structure };
    let current = updated;

    path.forEach((p) => {
      current = current.children.find((c) => c.name === p);
    });

    current.children.push({
      name,
      type: "folder",
      children: []
    });

    setStructure(updated);
  };

  // CREATE FILE
  const addFile = () => {
    const name = prompt("Enter file name");
    if (!name) return;

    const updated = { ...structure };
    let current = updated;

    path.forEach((p) => {
      current = current.children.find((c) => c.name === p);
    });

    current.children.push({
      name,
      type: "file"
    });

    setStructure(updated);
  };

  // COPY / CUT
  const handleAction = (item, action) => {
    setClipboard(item);
    setMode(action);
  };

  // REMOVE ITEM (FOR CUT)
  const removeItem = (name) => {
    const updated = { ...structure };
    let current = updated;

    path.forEach((p) => {
      current = current.children.find((c) => c.name === p);
    });

    current.children = current.children.filter((c) => c.name !== name);
    setStructure(updated);
  };

  // PASTE
  const pasteItem = () => {
    if (!clipboard) {
      alert("Nothing to paste");
      return;
    }

    const updated = { ...structure };
    let current = updated;

    path.forEach((p) => {
      current = current.children.find((c) => c.name === p);
    });

    current.children.push({ ...clipboard });

    if (mode === "cut") {
      removeItem(clipboard.name);
      setClipboard(null);
    }

    setStructure(updated);
  };

  const current = getCurrentFolder();

  return (
    <div className="App">
      <h1>📁 Folder Architect</h1>

      <button onClick={addFolder}>New Folder</button>
      <button onClick={addFile}>New File</button>
      <button onClick={pasteItem}>Paste</button>

      <h3>Path: /{path.join("/")}</h3>

      <div>
        {current.children.map((item, index) => (
          <div key={index}>
            <span
              onClick={() => {
                if (item.type === "folder") {
                  setPath([...path, item.name]);
                }
              }}
              style={{ cursor: "pointer", marginRight: "10px" }}
            >
              {item.type === "folder" ? "📁" : "📄"} {item.name}
            </span>

            <button onClick={() => handleAction(item, "copy")}>Copy</button>
            <button onClick={() => handleAction(item, "cut")}>Cut</button>
          </div>
        ))}
      </div>

      {path.length > 0 && (
        <button onClick={() => setPath(path.slice(0, -1))}>
          ⬅ Back
        </button>
      )}
    </div>
  );
}

export default App;