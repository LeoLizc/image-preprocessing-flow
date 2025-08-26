import React from 'react';
import './Sidebar.css';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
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

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  return (
    <div className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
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
