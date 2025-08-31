import React, { useState, useEffect, useCallback } from 'react';
import { Handle, Position, type Node, type NodeProps } from '@xyflow/react';
import type { GaussianBlurData, ChangeSpaceData } from '../const/nodeDataTypes';
import { TargetSpaces } from '../const/nodeDataTypes';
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

  // Estados locales para los inputs
  const [localValues, setLocalValues] = useState({
    kernelHeight,
    kernelWidth,
    sigma
  });

  // Debounce timeout ref
  const [debounceTimer, setDebounceTimer] = useState<number | null>(null);

  // Función para actualizar el nodo con debounce
  const debouncedUpdate = useCallback((field: keyof GaussianBlurData, value: number) => {
    // Limpiar el timer anterior si existe
    if (debounceTimer) {
      clearTimeout(debounceTimer);
    }

    // Actualizar el valor local inmediatamente
    setLocalValues(prev => ({
      ...prev,
      [field]: value
    }));

    // Configurar nuevo timer para actualizar el store
    const newTimer = setTimeout(() => {
      updateNode(id, {
        ...data,
        [field]: value,
      });
    }, 300); // 300ms de debounce

    setDebounceTimer(newTimer);
  }, [debounceTimer, updateNode, id, data]);

  // Sincronizar valores locales cuando cambien los datos del nodo
  useEffect(() => {
    setLocalValues({
      kernelHeight,
      kernelWidth,
      sigma
    });
  }, [kernelHeight, kernelWidth, sigma]);

  // Limpiar timer al desmontar
  useEffect(() => {
    return () => {
      if (debounceTimer) {
        clearTimeout(debounceTimer);
      }
    };
  }, [debounceTimer]);

  const handleInputChange = (field: keyof GaussianBlurData, value: number) => {
    debouncedUpdate(field, value);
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
          value={localValues.kernelWidth}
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
          value={localValues.kernelHeight}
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
          value={localValues.sigma}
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

export type ChangeSpaceNode = Node<ChangeSpaceData, typeof NODE_TYPES.ChangeSpace.id>;
export function ChangeSpaceNode({ data, id }: NodeProps<ChangeSpaceNode>) {
  const { targetColorSpace } = data;
  const { updateNode } = useStore((store) => ({ updateNode: store.updateNode }), shallow);

  // Estados locales para los inputs
  const [localValues, setLocalValues] = useState({
    targetColorSpace
  });

  // Debounce timeout ref
  const [debounceTimer, setDebounceTimer] = useState<number | null>(null);

  // Función para actualizar el nodo con debounce
  const debouncedUpdate = useCallback((field: keyof ChangeSpaceData, value: TargetSpaces) => {
    // Limpiar el timer anterior si existe
    if (debounceTimer) {
      clearTimeout(debounceTimer);
    }

    // Actualizar el valor local inmediatamente
    setLocalValues(prev => ({
      ...prev,
      [field]: value
    }));

    // Configurar nuevo timer para actualizar el store
    const newTimer = setTimeout(() => {
      updateNode(id, {
        ...data,
        [field]: value,
      });
    }, 300); // 300ms de debounce

    setDebounceTimer(newTimer);
  }, [debounceTimer, updateNode, id, data]);

  // Sincronizar valores locales cuando cambien los datos del nodo
  useEffect(() => {
    setLocalValues({
      targetColorSpace
    });
  }, [targetColorSpace]);

  // Limpiar timer al desmontar
  useEffect(() => {
    return () => {
      if (debounceTimer) {
        clearTimeout(debounceTimer);
      }
    };
  }, [debounceTimer]);

  const handleInputChange = (field: keyof ChangeSpaceData, value: TargetSpaces) => {
    debouncedUpdate(field, value);
  };

  return (
    <div className={styles.changeSpaceNode}>
      <Handle type="target" position={Position.Left} />

      <div className={styles.header}>
        <h2>Change Color Space</h2>
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>Target Color Space</label>
        <select
          className={`${styles.input} nodrag`}
          value={localValues.targetColorSpace}
          onChange={(e) => handleInputChange('targetColorSpace', e.target.value as TargetSpaces)}
        >
          {Object.values(TargetSpaces).map((space) => (
            <option key={space} value={space}>
              {space.toUpperCase()}
            </option>
          ))}
        </select>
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
