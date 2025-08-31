import React, { useState, useCallback, useRef } from 'react';
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  BackgroundVariant,
  ReactFlowProvider,
  type ReactFlowInstance,
  type OnInit,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import Toolbar from './components/Toolbar';
import Sidebar from './components/Sidebar';
import './App.css';
import { useStore, type NodeStore } from './stores/mainStore';
import { shallow } from 'zustand/shallow';
import { nodeTypes } from './components/nodeTypes';

const selector = (state: NodeStore) => 
  ({
    nodes: state.nodes,
    edges: state.edges,
    onNodesChange: state.onNodesChange,
    onEdgesChange: state.onEdgesChange,
    addEdge: state.addEdge,
    createNode: state.createNode,
    onSelect: state.onSelectionChange,
  });

function FlowComponent() {
  const { nodes, edges, onNodesChange, onEdgesChange, addEdge, createNode, onSelect } = useStore(selector, shallow);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [sidebarWidth, setSidebarWidth] = useState(350);
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [reactFlowInstance, setReactFlowInstance] = useState<ReactFlowInstance | null>(null);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const reactFlowBounds = reactFlowWrapper.current?.getBoundingClientRect();
      const nodeId = event.dataTransfer.getData('application/reactflow');

      if (typeof nodeId === 'undefined' || !nodeId || !reactFlowBounds || !reactFlowInstance) {
        return;
      }

      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      });

      createNode(nodeId, position.x, position.y);
    },
    [createNode, reactFlowInstance]
  );

  const onInit: OnInit = useCallback((rfInstance) => {
    setReactFlowInstance(rfInstance);
  }, []);

  return (
    <div className="app">
      <Toolbar onToggleSidebar={toggleSidebar} />
      <div className="main-content">
        <div 
          className={`flow-container ${sidebarOpen ? 'sidebar-open' : ''}`}
          style={{ marginRight: sidebarOpen ? `${sidebarWidth}px` : '0' }}
        >
          <div className="reactflow-wrapper" ref={reactFlowWrapper}>
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={addEdge}
              onInit={onInit}
              onDrop={onDrop}
              onDragOver={onDragOver}
              nodeTypes={nodeTypes}
              onSelectionChange={onSelect}
              fitView
            >
              <Controls />
              <MiniMap />
              <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
            </ReactFlow>
          </div>
        </div>
        <Sidebar 
          isOpen={sidebarOpen} 
          onClose={() => setSidebarOpen(false)}
          width={sidebarWidth}
          onWidthChange={setSidebarWidth}
        />
      </div>
    </div>
  );
}

function App() {
  return (
    <ReactFlowProvider>
      <FlowComponent />
    </ReactFlowProvider>
  );
}

export default App;
