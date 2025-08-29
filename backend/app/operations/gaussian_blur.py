import cv2
from numpy.typing import NDArray
from typing import Dict
import numpy as np
from .base_operation import BaseOperation
from .consts import DEFAULT_SOURCE_HANDLE

def gaussian_blur(image: NDArray[np.uint8], kernelHeight: int = 5, kernelWidth: int = 5, sigma: float = 0) -> Dict[str, NDArray[np.uint8]]:
    """Apply Gaussian Blur to the input image.
    
    Args:
        image (NDArray[np.uint8]): Input image in BGR format.
        kernelHeight (int, optional): Kernel height for the Gaussian blur. Must be odd and positive. Defaults to 5.
        kernelWidth (int, optional): Kernel width for the Gaussian blur. Must be odd and positive. Defaults to 5.
        sigma (float, optional): Standard deviation for the Gaussian kernel. Defaults to 0.

    Returns:
        NDArray[np.uint8]: Blurred image.
    """
    if kernelHeight % 2 == 0 or kernelHeight <= 0:
        raise ValueError("Kernel height must be a positive odd integer.")
    if kernelWidth % 2 == 0 or kernelWidth <= 0:
        raise ValueError("Kernel width must be a positive odd integer.")
    if sigma < 0:
        raise ValueError("Sigma must be a non-negative float.")

    blurred_image = cv2.GaussianBlur(image, (kernelWidth, kernelHeight), sigma)
    return {DEFAULT_SOURCE_HANDLE: blurred_image}

def representation(kernelHeight: int, kernelWidth: int, sigma: float) -> str:
    return f"img = cv2.GaussianBlur(img, ({kernelWidth}, {kernelHeight}), {sigma})"

# Crear la instancia de BaseOperation para Gaussian Blur
gaussian_blur_operation = BaseOperation(
    id="GaussianBlur",
    function=gaussian_blur,
    representation=representation
)

