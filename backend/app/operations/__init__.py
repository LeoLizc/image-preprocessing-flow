from .gaussian_blur import gaussian_blur_operation
from .consts import DEFAULT_SOURCE_HANDLE, DEFAULT_TARGET_HANDLE

OPERATIONS = {
    gaussian_blur_operation.id: gaussian_blur_operation,
}