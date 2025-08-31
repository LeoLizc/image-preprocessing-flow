import { applyNodeChanges, applyEdgeChanges, type Node, type Edge, type OnNodesChange, type OnConnect, type OnEdgesChange, type OnSelectionChangeFunc, } from '@xyflow/react';
import { NODE_TYPES } from '../const/nodeConsts';
import { createWithEqualityFn } from 'zustand/traditional';
import { type ImageFile } from '../types/ImgageFile';
import { processWorkflow } from '@/services/workflow';
import type { ProcessedImages } from '@/types/ProcessedImages';

export interface NodeStore {
  nodes: Node[],
  edges: Edge[],
  images: ImageFile[],
  selectedNode: Node | undefined,
  onSelectionChange: OnSelectionChangeFunc,
  processedImages: ProcessedImages,
  onNodesChange: OnNodesChange,
  createNode: (type: string, x: number, y: number) => void,
  updateNode: (id: string, data: Record<string, unknown>) => void,
  onEdgesChange: OnEdgesChange,
  addEdge: OnConnect,
  addImages: (files: File[]) => void,
  removeImage: (id: string) => void,
  clearImages: () => void,
}

export const useStore = createWithEqualityFn<NodeStore>((set, get) => ({
  nodes: [
    {
      id: 'input',
      type: 'InputImage',
      position: { x: 0, y: 0 },
      data: {},
    },
  ],
  edges: [],
  images: [],
  processedImages: {},
  selectedNode: undefined,

  onSelectionChange({nodes}) {
    const selectedNode = nodes[0];
    set({ selectedNode });
  },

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
    const newNodes = get().nodes.map((node) =>
      node.id === id
        ? { ...node, data: data }
        : node,
    );

    const { edges, images } = get();

    processWorkflow(newNodes, edges, images).then((processedImages) => {
      set({ processedImages });
    });

    set({
      nodes: newNodes,
    });
  },

  onEdgesChange(changes) {
    const newEdges = applyEdgeChanges(changes, get().edges);
    const { nodes, images } = get();

    processWorkflow(nodes, newEdges, images).then((processedImages) => {
      set({ processedImages });
    });

    set({
      edges: newEdges,
    });
  },

  addEdge(data) {
    const id = crypto.randomUUID();
    const edge = { id, ...data };

    const existingEdge = get().edges.find((existingEdge) => existingEdge.target === data.target && existingEdge.targetHandle === data.targetHandle);
    if (existingEdge) {
      // Si ya existe una conexión, no agregar una nueva
      return;
    }

    const newEdges = [edge, ...get().edges];
    const {nodes, images} = get();

    processWorkflow(nodes, newEdges, images).then((processedImages) => {
      set({ processedImages });
    });

    set({ edges: newEdges });
  },

  addImages(files) {
    const currentImages = get().images;
    const newImages = files.map(file => ({
      id: crypto.randomUUID(),
      file,
      name: file.name,
      url: URL.createObjectURL(file),
    }));

    // Combinar con imágenes existentes, pero mantener el límite de 3
    const combinedImages = [...currentImages, ...newImages].slice(0, 3);

    const { nodes, edges } = get();

    processWorkflow(nodes, edges, combinedImages).then((processedImages) => {
      set({ processedImages });
    });
    
    set({ images: combinedImages });
  },

  removeImage(id) {
    const images = get().images;
    const imageToRemove = images.find(img => img.id === id);
    
    // Liberar la URL del objeto para evitar memory leaks
    if (imageToRemove) {
      URL.revokeObjectURL(imageToRemove.url);
    }
    
    set({
      images: images.filter(img => img.id !== id),
    });
  },

  clearImages() {
    const images = get().images;
    
    // Liberar todas las URLs de objetos
    images.forEach(img => {
      URL.revokeObjectURL(img.url);
    });
    
    set({ images: [] });
  },
}));
