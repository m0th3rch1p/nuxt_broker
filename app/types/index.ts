/* eslint-disable @typescript-eslint/no-explicit-any */
export interface ComponentSpec {
  component: string;
  props: Record<string, any>;
}

export interface AnimationSpec {
  target: "self" | string;
  css: Partial<CSSStyleDeclaration>;
  duration?: number;
  ease?: string;
}

export interface StepSpec {
  id: string;
  view: ComponentSpec;
  enter?: AnimationSpec[];
  progress?: AnimationSpec[];
  exit?: AnimationSpec[];
}

export interface SceneSpec {
  key: string;
  steps: StepSpec[];
  pin?: boolean | number;
}

export interface StoryData {
  title: string;
  scenes: SceneSpec[];
}
