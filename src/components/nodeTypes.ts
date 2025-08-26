import { 
  FilterNode, 
  AdjustmentNode, 
  TransformNode, 
  InputNode, 
  OutputNode 
} from './CustomNodes';

export const nodeTypes = {
  filter: FilterNode,
  adjustment: AdjustmentNode,
  transform: TransformNode,
  input: InputNode,
  output: OutputNode,
};
