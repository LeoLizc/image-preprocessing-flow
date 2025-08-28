import base64
from .DTOs.graph_data import Node, Edge
from typing import List, Dict, Set
import numpy as np
from numpy.typing import NDArray
from .operations import OPERATIONS
import cv2


def encode_image_to_base64(image: np.ndarray, ext: str = ".png") -> str:
    success, buffer = cv2.imencode(ext, image)
    if not success:
        raise ValueError("cv2.imencode failed")
    return base64.b64encode(buffer.tobytes()).decode("utf-8")

def apply_operations(nodes: List[Node], edges: List[Edge], images: List[NDArray[np.uint8]]) -> Dict[str, List[str]]:
    processed_images: Dict[str, List[str]] = {}
    
    # Encontrar el nodo de entrada
    input_nodes = [n for n in nodes if n.type == "InputImage"]
    if not input_nodes:
        return {}
    
    input_node = input_nodes[0]
    
    # Crear mapas para facilitar el acceso
    node_map = {node.id: node for node in nodes}
    edges_from_node = {}
    edges_to_node = {}
    
    for edge in edges:
        if edge.source not in edges_from_node:
            edges_from_node[edge.source] = []
        edges_from_node[edge.source].append(edge)
        
        if edge.target not in edges_to_node:
            edges_to_node[edge.target] = []
        edges_to_node[edge.target].append(edge)
    
    # Recorrido del grafo usando DFS/BFS
    visited = set()
    
    def process_node(node_id: str, current_images: List[NDArray[np.uint8]]):
        if node_id in visited:
            return
        
        visited.add(node_id)
        node = node_map[node_id]
        
        # Si es un nodo de operación, aplicar la operación
        if node.type != "input":
            operation_id = node.type
            if operation_id and operation_id in OPERATIONS:
                operation = OPERATIONS[operation_id]
                
                # Aplicar la operación a todas las imágenes
                processed_imgs = []
                # Extraer parámetros del nodo si los hay
                params = {k: v for k, v in node.data.items() if k != "operation"}

                for img in current_images:
                    processed_img = operation.function(img, **params)
                    processed_imgs.append(processed_img)
                
                # Guardar las imágenes procesadas con la id del nodo
                processed_images[node_id] = [encode_image_to_base64(img) for img in processed_imgs]
                current_images = processed_imgs
        
        # Continuar con los nodos conectados
        if node_id in edges_from_node:
            for edge in edges_from_node[node_id]:
                process_node(edge.target, current_images)
    
    # Comenzar el procesamiento desde el nodo de entrada
    process_node(input_node.id, images)
    
    return processed_images

