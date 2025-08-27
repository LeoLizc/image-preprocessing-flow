export type DefaultValueType = 'default';

export type GaussianBlurData = {
  kernelWidth: number;
  kernelHeight: number;
  sigma: number | DefaultValueType;
}