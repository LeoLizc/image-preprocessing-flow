from .gaussian_blur import gaussian_blur_operation
from .change_space import change_space_operation
from .consts import DEFAULT_SOURCE_HANDLE, DEFAULT_TARGET_HANDLE

OPERATIONS = {
    gaussian_blur_operation.id: gaussian_blur_operation,
    change_space_operation.id: change_space_operation,
}