from pydantic import BaseModel
from typing import Callable
from numpy.typing import NDArray
import numpy as np

class BaseOperation(BaseModel):
    id: str
    function: Callable[..., NDArray[np.uint8]]
    representation: str
