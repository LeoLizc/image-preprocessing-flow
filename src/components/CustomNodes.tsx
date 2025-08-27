import React from 'react';
import { Handle, Position, type Node, type NodeProps } from '@xyflow/react';
import type { GaussianBlurData } from '../const/nodeDataTypes';
import type { NODE_TYPES } from '../const/nodeConsts';
import { useStore } from '../stores/mainStore';
import { shallow } from 'zustand/shallow';
import styles from './CustomNodes.module.css';

interface CustomNodeData {
  label: string;
  category?: string;
}

interface CustomNodeProps {
  data: CustomNodeData;
}

export type GaussianBlurNode = Node<GaussianBlurData, typeof NODE_TYPES.GaussianBlur.id>;

export function GaussianBlurNode({ data, id }: NodeProps<GaussianBlurNode>) {
  const { kernelHeight, kernelWidth, sigma } = data;
  const { updateNode } = useStore((store) => ({ updateNode: store.updateNode }), shallow);

  const handleInputChange = (field: keyof GaussianBlurData, value: number) => {
    updateNode(id, {
      ...data,
      [field]: value,
    });
  };

  return (
    <div className={styles.gaussianBlurNode}>
      <Handle type="target" position={Position.Left} />
      
      <div className={styles.header}>
        <h2>Gaussian Blur</h2>
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>Kernel Width</label>
        <input
          type="number"
          className={`${styles.input} nodrag`}
          value={kernelWidth}
          min="1"
          max="50"
          step="1"
          onChange={(e) => handleInputChange('kernelWidth', parseInt(e.target.value) || 1)}
        />
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>Kernel Height</label>
        <input
          type="number"
          className={`${styles.input} nodrag`}
          value={kernelHeight}
          min="1"
          max="50"
          step="1"
          onChange={(e) => handleInputChange('kernelHeight', parseInt(e.target.value) || 1)}
        />
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>Sigma</label>
        <input
          type="number"
          className={`${styles.input} nodrag`}
          value={sigma}
          min="-1"
          max="10"
          step="0.1"
          onChange={(e) => handleInputChange('sigma', parseFloat(e.target.value) || -1)}
        />
      </div>

      <Handle type="source" position={Position.Right} />
    </div>
  );
};

// Nodo personalizado para entrada
export const InputNode: React.FC<CustomNodeProps> = () => {
  const { images, addImages, removeImage } = useStore((store) => ({ 
    images: store.images,
    addImages: store.addImages,
    removeImage: store.removeImage
  }), shallow);
  
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    
    if (files.length > 0) {
      addImages(files);
    }
    
    // Limpiar el input para permitir seleccionar el mismo archivo nuevamente
    event.target.value = '';
  };

  return (
    <div className={styles.inputNode}>
      <div className={styles.header}>
        <span className={styles.icon}>📷</span>
        <span>Input Images</span>
      </div>

      {images.length < 3 && (
        <div className={styles.formGroup}>
          <label className={styles.label}>Select Images ({images.length}/3)</label>
          <input
            type="file"
            className={`${styles.fileInput} nodrag`}
            accept="image/*"
            multiple
            onChange={handleFileChange}
          />
        </div>
      )}

      {images.length > 0 && (
        <div className={styles.selectedFiles}>
          <div className={styles.label}>Selected files ({images.length}/3):</div>
          {images.map((image) => (
            <div key={image.id} className={styles.fileItem}>
              <span className={styles.fileName}>{image.name}</span>
              <button 
                className={`${styles.removeButton} nodrag`}
                onClick={() => removeImage(image.id)}
                type="button"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}

      <Handle type="source" position={Position.Right} />
    </div>
  );
};
