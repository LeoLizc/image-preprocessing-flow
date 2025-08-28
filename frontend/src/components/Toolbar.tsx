import React, { useState, useEffect, useRef } from 'react';
import './Toolbar.css';
import { NODE_TYPES } from '../const/nodeConsts';
import { useStore } from '@/stores/mainStore';
import { shallow } from 'zustand/shallow';

interface ToolbarProps {
  onToggleSidebar: () => void;
}

const nodeTypes = Object.values(NODE_TYPES);

const Toolbar: React.FC<ToolbarProps> = ({ onToggleSidebar }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showNodeMenu, setShowNodeMenu] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const { processData } = useStore((store) => ({
    processData: store.processData,
  }), shallow);

  const filteredNodes = nodeTypes.filter(node =>
    node.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
    node.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowNodeMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleNodeDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
    // No cerrar el menú aquí - se cerrará cuando el arrastre termine
  };

  const handleNodeDragEnd = () => {
    // Cerrar el menú después de que termine el arrastre
    setTimeout(() => {
      setShowNodeMenu(false);
    }, 100);
  };

  return (
    <div className="toolbar">
      <div className="toolbar-left">
        <h1 className="app-title">Image Preprocessing Flow</h1>
      </div>
      
      <div className="toolbar-center">
        <div className="search-container" ref={searchRef}>
          <input
            type="text"
            placeholder="Search nodes to add..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onFocus={() => setShowNodeMenu(true)}
            className="search-input"
          />
          
          {showNodeMenu && (
            <div className="node-menu">
              {filteredNodes.length > 0 ? (
                filteredNodes.map((node) => (
                  <div
                    key={node.id}
                    className="node-item"
                    draggable
                    onDragStart={(e) => handleNodeDragStart(e, node.id)}
                    onDragEnd={handleNodeDragEnd}
                  >
                    <span className="node-label">{node.label}</span>
                    <span className="node-category">{node.category}</span>
                  </div>
                ))
              ) : (
                <div className="no-results">No nodes found</div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="toolbar-right">
        <button
          className="toolbar-button"
          onClick={processData}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <circle cx="12" cy="12" r="10"/>
          </svg>
          Process
        </button>

        <button className="toolbar-button" onClick={onToggleSidebar}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
            <line x1="15" y1="3" x2="15" y2="21"/>
          </svg>
          Preview
        </button>
      </div>
    </div>
  );
};

export default Toolbar;
