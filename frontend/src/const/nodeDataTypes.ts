export type DefaultValueType = 'default';

export type GaussianBlurData = {
  kernelWidth: number;
  kernelHeight: number;
  sigma: number | DefaultValueType;
}

export enum TargetSpaces {
  BGR2GRAY = "bgr2gray",
  BGR2HSV = "bgr2hsv",
  BGR2HLS = "bgr2hls",
  BGR2LAB = "bgr2lab",
  BGR2RGB = "bgr2rgb",
  RGB2BGR = "rgb2bgr",
  RGB2GRAY = "rgb2gray",
  GRAY2BGR = "gray2bgr",
  RGB2LAB = "rgb2lab",
  RGB2HSV = "rgb2hsv",
  RGB2HLS = "rgb2hls",
  HLS2BGR = "hls2bgr"
}

export type ChangeSpaceData = {
  targetColorSpace: TargetSpaces;
}