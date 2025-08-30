import base64
from .DTOs.graph_data import Node, Edge
from typing import List, Dict, Union
import numpy as np
from numpy.typing import NDArray
from .operations import OPERATIONS, DEFAULT_TARGET_HANDLE, DEFAULT_SOURCE_HANDLE
import cv2

def encode_image_to_base64(image: np.ndarray, ext: str = ".png") -> str:
    success, buffer = cv2.imencode(ext, image)
    if not success:
        raise ValueError("cv2.imencode failed")
    return base64.b64encode(buffer.tobytes()).decode("utf-8")

def apply_operations(nodes: List[Node], edges: List[Edge], images: List[NDArray[np.uint8]]) -> Dict[str, List[Dict[str, str]]]:
    processed_images: Dict[str, List[Dict[str, str]]] = {}
    
    # Encontrar el nodo de entrada
    input_nodes = [n for n in nodes if n.type == "InputImage"]
    if not input_nodes:
        return {}
    
    input_node = input_nodes[0]
    
    # Crear mapas para facilitar el acceso
    node_map = {node.id: node for node in nodes}
    edges_from_node: Dict[str, Dict[str, List[Edge]]] = {}
    edges_to_node = {}
    
    for edge in edges:
        if edge.sourceHandle is None:
            edge.sourceHandle = DEFAULT_SOURCE_HANDLE
        if edge.targetHandle is None:
            edge.targetHandle = DEFAULT_TARGET_HANDLE

        if edge.source not in edges_from_node:
            edges_from_node[edge.source] = {}
        if edge.target not in edges_from_node[edge.source]:
            edges_from_node[edge.source][edge.target] = []
        edges_from_node[edge.source][edge.target].append(edge)

        if edge.target not in edges_to_node:
            edges_to_node[edge.target] = []
        edges_to_node[edge.target].append(edge)
    
    # Recorrido del grafo usando DFS/BFS
    visited = set()
    
    def process_node(node_id: str, current_images: List[Dict[str, NDArray[np.uint8]]], source_edges: Union[List[Edge], None]= None):
        if node_id in visited:
            return
        
        visited.add(node_id)
        node = node_map[node_id]
        
        # Si es un nodo de operación, aplicar la operación
        if node.type != "InputImage" and source_edges is not None:
            operation_id = node.type
            if operation_id and operation_id in OPERATIONS:
                operation = OPERATIONS[operation_id]
                
                # Aplicar la operación a todas las imágenes
                processed_imgs: List[Dict[str, NDArray[np.uint8]]] = []
                # Extraer parámetros del nodo si los hay
                params = {k: v for k, v in node.data.items() if k != "operation"}

                for img in current_images:
                    image_params = {
                        **params
                    }
                    for edge in source_edges:
                        target_handle = edge.targetHandle if edge.targetHandle is not None else DEFAULT_TARGET_HANDLE
                        source_handle = edge.sourceHandle if edge.sourceHandle is not None else DEFAULT_SOURCE_HANDLE

                        image_params[target_handle] = img[source_handle]
                    processed_img = operation.function(**image_params)
                    processed_imgs.append(processed_img)
                
                # Guardar las imágenes procesadas con la id del nodo
                processed_images[node_id] = [{key: encode_image_to_base64(img[key]) for key in img} for img in processed_imgs]
                current_images = processed_imgs
        
        # Continuar con los nodos conectados
        if node_id in edges_from_node:
            for edge_target in edges_from_node[node_id]:
                process_node(edge_target, current_images, edges_from_node[node_id][edge_target])
    
    # Comenzar el procesamiento desde el nodo de entrada
    process_node(input_node.id, [{DEFAULT_SOURCE_HANDLE: img for img in images}])
    
    return processed_images

def reverse_apply_operations(nodes: List[Node], edges: List[Edge], images: List[NDArray[np.uint8]]) -> Dict[str, List[Dict[str, str]]]:
    # Las operaciones se aplican desde los nodos hoja hacia atrás
    processed_images: Dict[str, List[Dict[str, NDArray[np.uint8]]]] = {}

    # Crear mapas para facilitar el acceso
    node_map = {node.id: node for node in nodes}
    edges_from_node: Dict[str, Dict[str, List[Edge]]] = {}
    edges_to_node: Dict[str, Dict[str, List[Edge]]] = {}
    
    for edge in edges:
        if edge.sourceHandle is None:
            edge.sourceHandle = DEFAULT_SOURCE_HANDLE
        if edge.targetHandle is None:
            edge.targetHandle = DEFAULT_TARGET_HANDLE

        if edge.source not in edges_from_node:
            edges_from_node[edge.source] = {}
        if edge.target not in edges_from_node[edge.source]:
            edges_from_node[edge.source][edge.target] = []
        edges_from_node[edge.source][edge.target].append(edge)

        if edge.target not in edges_to_node:
            edges_to_node[edge.target] = {}
        if edge.source not in edges_to_node[edge.target]:
            edges_to_node[edge.target][edge.source] = []
        edges_to_node[edge.target][edge.source].append(edge)

    leaf_nodes = [node.id for node in nodes if node.id not in edges_from_node]

    # Implementar la lógica para aplicar las operaciones en orden inverso
    def process_node(node_id: str) -> List[Dict[str, NDArray[np.uint8]]]:

        if node_id in processed_images:
            return processed_images[node_id]

        node = node_map[node_id]

        result_images: List[Dict[str, NDArray[np.uint8]]] = []
        if node.type != "InputImage":
            # Aplicar la operación inversa
            operation = OPERATIONS.get(node.type)
            if operation:
                incoming_edges = edges_to_node.get(node.id, {})
                for i in range(len(images)):
                    params = {**node.data}
                    for source_id, edges in incoming_edges.items():
                        source_images = process_node(source_id)
                        if not source_images:
                            return []
                        img = source_images[i % len(source_images)]
                        for edge in edges:
                            source_handle = edge.sourceHandle if edge.sourceHandle is not None else DEFAULT_SOURCE_HANDLE
                            target_handle = edge.targetHandle if edge.targetHandle is not None else DEFAULT_TARGET_HANDLE
                            params[target_handle] = img[source_handle]

                    processed_img = operation.function(**params)
                    result_images.append(processed_img)

        else:
            result_images = [{DEFAULT_SOURCE_HANDLE: img} for img in images]

        processed_images[node_id] = result_images
        return result_images

    # Comenzar el procesamiento desde los nodos hoja
    for leaf in leaf_nodes:
        process_node(leaf)

    return {
        node_id: [{key: encode_image_to_base64(img[key]) for key in img} for img in imgs]
        for node_id, imgs in processed_images.items()
    }