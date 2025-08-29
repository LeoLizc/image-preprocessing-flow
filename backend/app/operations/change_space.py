import cv2
import numpy as np
from numpy.typing import NDArray
from .base_operation import BaseOperation
from .consts import DEFAULT_SOURCE_HANDLE
from typing import Dict

TRANSFORM_OPTIONS = {
    "bgr2gray": cv2.COLOR_BGR2GRAY,
    "bgr2hsv": cv2.COLOR_BGR2HSV,
    "bgr2hls": cv2.COLOR_BGR2HLS,
    "bgr2lab": cv2.COLOR_BGR2Lab,
    "bgr2rgb": cv2.COLOR_BGR2RGB,
    "rgb2bgr": cv2.COLOR_RGB2BGR,
    "rgb2gray": cv2.COLOR_RGB2GRAY,
    "gray2bgr": cv2.COLOR_GRAY2BGR,
    "rgb2lab": cv2.COLOR_RGB2Lab,
    "rgb2hsv": cv2.COLOR_RGB2HSV,
    "rgb2hls": cv2.COLOR_RGB2HLS,
    "hls2bgr": cv2.COLOR_HLS2BGR
}

def change_color_space(image: NDArray, transform_option: str) -> Dict[str, NDArray[np.uint8]]:
    if transform_option in TRANSFORM_OPTIONS:
        return {DEFAULT_SOURCE_HANDLE: cv2.cvtColor(image, TRANSFORM_OPTIONS[transform_option])}
    raise ValueError(f"Unknown transform option: {transform_option}")

def representation(transform_option: str) -> str:
    if transform_option in TRANSFORM_OPTIONS:
        return f"img = cv2.cvtColor(img, {TRANSFORM_OPTIONS[transform_option]})"
    raise ValueError(f"Unknown transform option: {transform_option}")

change_space_operation = BaseOperation(
    id="ChangeColorSpace",
    function=change_color_space,
    representation=representation
)
