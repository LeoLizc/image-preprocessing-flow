import React from 'react';
import { Handle, Position } from '@xyflow/react';

interface CustomNodeData {
  label: string;
  category?: string;
}

interface CustomNodeProps {
  data: CustomNodeData;
}

// Nodo personalizado para filtros
export const FilterNode: React.FC<CustomNodeProps> = ({ data }) => {
  return (
    <div className="custom-node filter-node">
      <Handle type="target" position={Position.Left} />
      <div className="node-content">
        <div className="node-icon">🎨</div>
        <div className="node-label">{data.label}</div>
      </div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
};

// Nodo personalizado para ajustes
export const AdjustmentNode: React.FC<CustomNodeProps> = ({ data }) => {
  return (
    <div className="custom-node adjustment-node">
      <Handle type="target" position={Position.Left} />
      <div className="node-content">
        <div className="node-icon">⚙️</div>
        <div className="node-label">{data.label}</div>
      </div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
};

// Nodo personalizado para transformaciones
export const TransformNode: React.FC<CustomNodeProps> = ({ data }) => {
  return (
    <div className="custom-node transform-node">
      <Handle type="target" position={Position.Left} />
      <div className="node-content">
        <div className="node-icon">🔄</div>
        <div className="node-label">{data.label}</div>
      </div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
};

// Nodo personalizado para entrada
export const InputNode: React.FC<CustomNodeProps> = ({ data }) => {
  return (
    <div className="custom-node input-node">
      <div className="node-content">
        <div className="node-icon">📷</div>
        <div className="node-label">{data.label}</div>
      </div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
};

// Nodo personalizado para salida
export const OutputNode: React.FC<CustomNodeProps> = ({ data }) => {
  return (
    <div className="custom-node output-node">
      <Handle type="target" position={Position.Left} />
      <div className="node-content">
        <div className="node-icon">💾</div>
        <div className="node-label">{data.label}</div>
      </div>
    </div>
  );
};
