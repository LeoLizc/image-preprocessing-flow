import React, { useState, useCallback, useRef, useEffect } from 'react';
import './Sidebar.css';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  width: number;
  onWidthChange: (width: number) => void;
}

const sampleImages = [
  {
    id: 1,
    name: 'Original',
    url: 'https://picsum.photos/300/200?random=1',
    description: 'Original input image'
  },
  {
    id: 2,
    name: 'Blurred',
    url: 'https://picsum.photos/300/200?random=2',
    description: 'Image with blur filter applied'
  },
  {
    id: 3,
    name: 'Enhanced',
    url: 'https://picsum.photos/300/200?random=3',
    description: 'Brightness and contrast adjusted'
  },
  {
    id: 4,
    name: 'Final',
    url: 'https://picsum.photos/300/200?random=4',
    description: 'Final processed image'
  }
];

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, width, onWidthChange }) => {
  const [isResizing, setIsResizing] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizing(true);
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isResizing) return;

    const newWidth = window.innerWidth - e.clientX;
    const minWidth = 250;
    const maxWidth = window.innerWidth * 0.6; // Max 60% of screen width

    if (newWidth >= minWidth && newWidth <= maxWidth) {
      onWidthChange(newWidth);
    }
  }, [isResizing, onWidthChange]);

  const handleMouseUp = useCallback(() => {
    setIsResizing(false);
  }, []);

  useEffect(() => {
    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'ew-resize';
      document.body.style.userSelect = 'none';
    } else {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'auto';
      document.body.style.userSelect = 'auto';
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'auto';
      document.body.style.userSelect = 'auto';
    };
  }, [isResizing, handleMouseMove, handleMouseUp]);

  return (
    <div 
      ref={sidebarRef}
      className={`sidebar ${isOpen ? 'open' : 'closed'}`}
      style={{ width: `${width}px` }}
    >
      {/* Resize handle */}
      <div 
        className="resize-handle"
        onMouseDown={handleMouseDown}
        title="Drag to resize sidebar"
      />
      
      <div className="sidebar-header">
        <h3>Image Preview</h3>
        <button className="close-button" onClick={onClose}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>
      
      <div className="sidebar-content">
        {sampleImages.map((image) => (
          <div key={image.id} className="image-preview">
            <div className="image-container">
              <img 
                src={image.url} 
                alt={image.name}
                className="preview-image"
                loading="lazy"
              />
              <div className="image-overlay">
                <button className="view-button">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                </button>
                <button className="download-button">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                    <polyline points="7,10 12,15 17,10"/>
                    <line x1="12" y1="15" x2="12" y2="3"/>
                  </svg>
                </button>
              </div>
            </div>
            <div className="image-info">
              <h4>{image.name}</h4>
              <p>{image.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
