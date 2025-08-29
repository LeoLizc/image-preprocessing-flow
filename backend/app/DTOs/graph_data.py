from pydantic import BaseModel, Field
from typing import List, Dict, Any, Optional, Union

# Models
class Position(BaseModel):
    x: float
    y: float

class Node(BaseModel):
    id: str
    type: str
    position: Position
    data: Dict[str, Any]

class Edge(BaseModel):
    id: str
    type: Union[str, None] = None
    target: str
    source: str
    sourceHandle: Union[str, None] = None
    targetHandle: Union[str, None] = None
    data: Optional[Dict[str, Any]] = None

class GraphData(BaseModel):
    nodes: List[Node]
    edges: List[Edge]
    images: List[str]  # base64 encoded images