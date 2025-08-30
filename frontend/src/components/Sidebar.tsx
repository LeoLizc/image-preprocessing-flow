import React, { useState, useCallback, useRef, useEffect } from 'react';
import { useStore } from '../stores/mainStore';
import './Sidebar.css';
import { base64ToBlob } from '@/services/workflow';
import { DEFAULT_SOURCE_HANDLE } from '@/const/defaultHandleNames';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  width: number;
  onWidthChange: (width: number) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, width, onWidthChange }) => {
  const [isResizing, setIsResizing] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const { images, removeImage, getSelectedNode, processedImages } = useStore((state) => ({
    images: state.images,
    removeImage: state.removeImage,
    getSelectedNode: state.getSelectedNode,
    processedImages: state.processedImages,
  }));

  // Determinar cuántas imágenes mostrar basado en el ancho
  const isExpanded = width > 350;
  const maxImages = isExpanded ? 2 : 1;
  const totalPages = Math.ceil(Math.max(images.length, maxImages) / maxImages);

  // Obtener elementos para la página actual
  const getDisplayItems = () => {
    const startIndex = currentPage * maxImages;
    const items = [];
    const selectedNode = getSelectedNode();
    
    for (let i = 0; i < maxImages; i++) {
      const imageIndex = startIndex + i;
      if (imageIndex < images.length) {
        // Imagen real
        items.push({
          type: 'image' as const,
          data: images[imageIndex]
        });
        if (
          selectedNode 
          && selectedNode.type !== 'InputImage' 
          && processedImages[selectedNode.id]
          && processedImages[selectedNode.id][imageIndex]
        ) {
          const blobImage = base64ToBlob(processedImages[selectedNode.id][imageIndex][DEFAULT_SOURCE_HANDLE]);
          items.push({
            type: 'image' as const,
            data: {
              id: `processed-${i}-${currentPage}`,
              url: blobImage ? URL.createObjectURL(blobImage) : '',
              name: `processed-${images[imageIndex].name}`
            }
          });
        } else {
          items.push({
            type: 'placeholder' as const,
            id: `placeholder-a-${i}-${currentPage}`
          });
        }
      } else {
        // Placeholder
        items.push({
          type: 'placeholder' as const,
          id: `placeholder-a-${i}-${currentPage}`
        });
        items.push({
          type: 'placeholder' as const,
          id: `placeholder-${i}-${currentPage}`
        });
      }
    }
    // console.log(items)
    
    return items;
  };

  const displayItems = getDisplayItems();

  const handlePrevPage = () => {
    setCurrentPage(prev => Math.max(0, prev - 1));
  };

  const handleNextPage = () => {
    setCurrentPage(prev => Math.min(totalPages - 1, prev + 1));
  };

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
        <div className="images-container">
          {displayItems.map((item) => (
            item.type === 'image' ? (
              <div key={item.data.id} className="image-preview">
                <div className="image-container">
                  <img 
                    src={item.data.url} 
                    alt={item.data.name}
                    className="preview-image"
                    loading="lazy"
                  />
                  <div className="image-overlay">
                    <button className="view-button" title="View image">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                        <circle cx="12" cy="12" r="3"/>
                      </svg>
                    </button>
                    <button 
                      className="remove-button" 
                      onClick={() => removeImage(item.data.id)}
                      title="Remove image"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <line x1="18" y1="6" x2="6" y2="18"/>
                        <line x1="6" y1="6" x2="18" y2="18"/>
                      </svg>
                    </button>
                  </div>
                </div>
                <div className="image-info">
                  <h4>{item.data.name}</h4>
                </div>
              </div>
            ) : (
              <div key={item.id} className="image-preview placeholder">
                <div className="image-container">
                  <div className="placeholder-content">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                      <circle cx="8.5" cy="8.5" r="1.5"/>
                      <polyline points="21,15 16,10 5,21"/>
                    </svg>
                    <p>No image</p>
                  </div>
                </div>
                <div className="image-info">
                  <h4>Empty slot</h4>
                </div>
              </div>
            )
          ))}
        </div>
        
        {totalPages > 1 && (
          <div className="pagination-controls">
            <button 
              className="pagination-button" 
              onClick={handlePrevPage}
              disabled={currentPage === 0}
              title="Previous images"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <polyline points="15,18 9,12 15,6"/>
              </svg>
            </button>
            
            <div className="pagination-indicator">
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  className={`page-dot ${i === currentPage ? 'active' : ''}`}
                  onClick={() => setCurrentPage(i)}
                  title={`Page ${i + 1}`}
                />
              ))}
            </div>
            
            <button 
              className="pagination-button" 
              onClick={handleNextPage}
              disabled={currentPage === totalPages - 1}
              title="Next images"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <polyline points="9,18 15,12 9,6"/>
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
