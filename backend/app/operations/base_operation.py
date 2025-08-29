from pydantic import BaseModel
from typing import Callable, Dict
from numpy.typing import NDArray
import numpy as np

class BaseOperation(BaseModel):
    id: str
    function: Callable[..., Dict[str, NDArray[np.uint8]]]
    representation: Callable[..., str]
