import React, { useState } from 'react';

const FolderIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
  </svg>
);

const FileIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path>
    <polyline points="13 2 13 9 20 9"></polyline>
  </svg>
);

const ChevronRight = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6"></polyline>
  </svg>
);

const ChevronDown = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9"></polyline>
  </svg>
);

const TrashIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"></polyline>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
  </svg>
);

const PlusIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

function Folder({ explorer, onAdd, onDelete }) {
  const [expand, setExpand] = useState(false);
  const [showInput, setShowInput] = useState({ visible: false, isFolder: null });

  const handleAdd = (e) => {
    if (e.key === "Enter" && e.target.value) {
      onAdd(explorer.id, e.target.value, showInput.isFolder);
      setShowInput({ ...showInput, visible: false });
      setExpand(true);
    }
  };

  if (explorer.isFolder) {
    return (
      <div style={{ marginTop: 5 }}>
        <div className="item-row" onClick={() => setExpand(!expand)}>
          <div className="item-info">
            <span className="icon" style={{ opacity: 0.6 }}>
              {expand ? <ChevronDown /> : <ChevronRight />}
            </span>
            <span className="icon icon-folder">
              <FolderIcon />
            </span>
            <span className="item-name">{explorer.name}</span>
          </div>

          <div className="actions" onClick={(e) => e.stopPropagation()}>
            <button className="btn-icon" onClick={() => setShowInput({ visible: true, isFolder: true })} title="New Folder">
              <PlusIcon /> <FolderIcon />
            </button>
            <button className="btn-icon" onClick={() => setShowInput({ visible: true, isFolder: false })} title="New File">
              <PlusIcon /> <FileIcon />
            </button>
            {explorer.id !== "root" && (
              <button className="btn-icon delete" onClick={() => onDelete(explorer.id)} title="Delete">
                <TrashIcon />
              </button>
            )}
          </div>
        </div>

        <div className="children-container" style={{ display: expand ? "block" : "none" }}>
          {showInput.visible && (
            <div className="item-row">
              <div className="item-info">
                <span className="icon" style={{ opacity: 0 }}>
                  <ChevronRight />
                </span>
                <span className={`icon ${showInput.isFolder ? 'icon-folder' : 'icon-file'}`}>
                  {showInput.isFolder ? <FolderIcon /> : <FileIcon />}
                </span>
                <input
                  type="text"
                  autoFocus
                  className="input-main"
                  style={{ padding: '4px 8px', fontSize: '0.85rem' }}
                  onKeyDown={handleAdd}
                  onBlur={() => setShowInput({ ...showInput, visible: false })}
                  placeholder={`New ${showInput.isFolder ? 'folder' : 'file'}...`}
                />
              </div>
            </div>
          )}

          {explorer.items.map((item) => (
            <Folder key={item.id} explorer={item} onAdd={onAdd} onDelete={onDelete} />
          ))}
        </div>
      </div>
    );
  } else {
    return (
      <div className="item-row">
        <div className="item-info">
          <span className="icon" style={{ opacity: 0 }}>
            <ChevronRight />
          </span>
          <span className="icon icon-file">
            <FileIcon />
          </span>
          <span className="item-name">{explorer.name}</span>
        </div>
        <div className="actions">
          <button className="btn-icon delete" onClick={() => onDelete(explorer.id)} title="Delete">
            <TrashIcon />
          </button>
        </div>
      </div>
    );
  }
}

export default Folder;
