import { applyNodeChanges, applyEdgeChanges, type Node, type Edge, type OnNodesChange, type OnConnect, type OnEdgesChange } from '@xyflow/react';
import { NODE_TYPES } from '../const/nodeConsts';
import { createWithEqualityFn } from 'zustand/traditional';

export interface NodeStore {
  nodes: Node[],
  edges: Edge[],
  onNodesChange: OnNodesChange,
  createNode: (type: string, x: number, y: number) => void,
  updateNode: (id: string, data: object) => void,
  onEdgesChange: OnEdgesChange,
  addEdge: OnConnect,
}

export const useStore = createWithEqualityFn<NodeStore>((set, get) => ({
  nodes: [
    {
      id: 'output',
      type: 'default',
      position: { x: 0, y: 0 },
      data: { label: 'Default' },
    },
  ],
  edges: [],

  onNodesChange(changes) {
    set({
      nodes: applyNodeChanges(changes, get().nodes),
    });
  },

  createNode(type, x, y) {
    const id = crypto.randomUUID();
    let data: Record<string, unknown> | null = null;
    const position = { x, y };

    switch (type) {
      case NODE_TYPES.GaussianBlur.id: {
        data = NODE_TYPES.GaussianBlur.defaultData;
        break;
      }
      case NODE_TYPES.InputImage.id: {
        data = NODE_TYPES.InputImage.defaultData;
        if (get().nodes.find((node) => node.type === NODE_TYPES.InputImage.id)) {
          data = null;
        }
        break;
      }
      default: {
        data = NODE_TYPES[type]?.defaultData || { label: 'No data' };
        break;
      }
    }

    if (!data) return;
    set({ nodes: [...get().nodes, { id, type, data, position }] });
  },

  updateNode(id, data) {
    set({
      nodes: get().nodes.map((node) =>
        node.id === id
          ? { ...node, data: Object.assign(node.data, data) }
          : node,
      ),
    });
  },

  onEdgesChange(changes) {
    set({
      edges: applyEdgeChanges(changes, get().edges),
    });
  },

  addEdge(data) {
    const id = crypto.randomUUID();
    const edge = { id, ...data };

    set({ edges: [edge, ...get().edges] });
  },
}));
