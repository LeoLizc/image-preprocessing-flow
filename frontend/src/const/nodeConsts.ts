import type { GaussianBlurData } from './nodeDataTypes';

export const DEFAULT_VALUE = 'default' as const;

export type NodeTypeType = {
  [key: string]: {
    id: string;
    label: string;
    category: string;
    defaultData: Record<string, unknown>;
  };
}

export const NODE_TYPES: NodeTypeType = {
  GaussianBlur:{
    id: 'GaussianBlur',
    label: 'Blur',
    category: 'Filter',
    defaultData: {
      kernelWidth: 5,
      kernelHeight: 5,
      sigma: -1,
    } as GaussianBlurData,
  },
  // Sharpen:{
  //   id: 'Sharpen',
  //   label: 'Sharpen',
  //   category: 'Filter',
  //   defaultData: {}
  // },
  // Brightness:{
  //   id: 'Brightness',
  //   label: 'Brightness',
  //   category: 'Adjustment',
  //   defaultData: {}
  // },
  // Contrast:{
  //   id: 'Contrast',
  //   label: 'Contrast',
  //   category: 'Adjustment',
  //   defaultData: {}
  // },
  InputImage:{
    id: 'InputImage',
    label: 'Input Image',
    category: 'Input',
    defaultData: {}
  },
} as const;