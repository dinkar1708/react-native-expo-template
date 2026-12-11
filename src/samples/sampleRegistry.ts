import type { ComponentType } from 'react';

import { BlockingJsThreadExample } from './advanced/BlockingJsThreadExample';
import { NativeModuleExample } from './advanced/NativeModuleExample';
import { SvgDrawingExample } from './advanced/SvgDrawingExample';
import { KeyboardHandlingExample } from './beginner/KeyboardHandlingExample';
import { KeysExample } from './beginner/KeysExample';
import { LifecycleExample } from './beginner/LifecycleExample';
import { ListMistakesExample } from './beginner/ListMistakesExample';
import { RefVsStateExample } from './beginner/RefVsStateExample';
import { ResponsiveLayoutExample } from './beginner/ResponsiveLayoutExample';
import { AnimationExample } from './intermediate/AnimationExample';
import { MemoryLeakExample } from './intermediate/MemoryLeakExample';
import { NetworkErrorExample } from './intermediate/NetworkErrorExample';
import { RerenderExample } from './intermediate/RerenderExample';

export type SampleLevel = 'beginner' | 'intermediate' | 'advanced';

export interface Sample {
  /** Used in the route: /samples/<id>. */
  id: string;
  title: string;
  description: string;
  level: SampleLevel;
  /** Where to read the code. */
  codeReference: string;
  component: ComponentType;
}

/**
 * Add a new sample here: create the component, then add one entry.
 * (This is the role `samples_list_page.dart` plays in the Flutter template.)
 */
export const samples: Sample[] = [
  {
    id: 'keys',
    title: 'List Keys',
    description: 'Why the key must be stable, not the index',
    level: 'beginner',
    codeReference: 'src/samples/beginner/KeysExample.tsx',
    component: KeysExample,
  },
  {
    id: 'lifecycle',
    title: 'Lifecycle with useEffect',
    description: 'Mount, update and cleanup',
    level: 'beginner',
    codeReference: 'src/samples/beginner/LifecycleExample.tsx',
    component: LifecycleExample,
  },
  {
    id: 'ref-vs-state',
    title: 'useRef vs useState',
    description: 'Which one re-renders the screen',
    level: 'beginner',
    codeReference: 'src/samples/beginner/RefVsStateExample.tsx',
    component: RefVsStateExample,
  },
  {
    id: 'list-mistakes',
    title: 'ScrollView vs FlatList',
    description: 'Common long list mistakes',
    level: 'beginner',
    codeReference: 'src/samples/beginner/ListMistakesExample.tsx',
    component: ListMistakesExample,
  },
  {
    id: 'keyboard',
    title: 'Keyboard Handling',
    description: 'Keep inputs visible, one-tap buttons',
    level: 'beginner',
    codeReference: 'src/samples/beginner/KeyboardHandlingExample.tsx',
    component: KeyboardHandlingExample,
  },
  {
    id: 'responsive',
    title: 'Responsive Layout',
    description: 'useWindowDimensions and safe area insets',
    level: 'beginner',
    codeReference: 'src/samples/beginner/ResponsiveLayoutExample.tsx',
    component: ResponsiveLayoutExample,
  },
  {
    id: 'animation',
    title: 'Animations',
    description: 'Animated API with the native driver',
    level: 'intermediate',
    codeReference: 'src/samples/intermediate/AnimationExample.tsx',
    component: AnimationExample,
  },
  {
    id: 'memory-leak',
    title: 'Memory Leaks',
    description: 'Timers and cleanup functions',
    level: 'intermediate',
    codeReference: 'src/samples/intermediate/MemoryLeakExample.tsx',
    component: MemoryLeakExample,
  },
  {
    id: 'rerender',
    title: 'Re-renders',
    description: 'React.memo and useCallback',
    level: 'intermediate',
    codeReference: 'src/samples/intermediate/RerenderExample.tsx',
    component: RerenderExample,
  },
  {
    id: 'network-error',
    title: 'Network Errors',
    description: 'One ApiError type for every failure',
    level: 'intermediate',
    codeReference: 'src/samples/intermediate/NetworkErrorExample.tsx',
    component: NetworkErrorExample,
  },
  {
    id: 'blocking-js-thread',
    title: 'Blocking the JS Thread',
    description: 'Why heavy work freezes the app',
    level: 'advanced',
    codeReference: 'src/samples/advanced/BlockingJsThreadExample.tsx',
    component: BlockingJsThreadExample,
  },
  {
    id: 'svg-drawing',
    title: 'Custom Drawing (SVG)',
    description: 'Progress ring and clock face',
    level: 'advanced',
    codeReference: 'src/samples/advanced/SvgDrawingExample.tsx',
    component: SvgDrawingExample,
  },
  {
    id: 'native-module',
    title: 'Native Module',
    description: 'Calling Swift and Kotlin from JS',
    level: 'advanced',
    codeReference: 'src/samples/advanced/NativeModuleExample.tsx',
    component: NativeModuleExample,
  },
];

export function findSample(id: string | undefined): Sample | undefined {
  return samples.find((sample) => sample.id === id);
}

export const levelTitles: Record<SampleLevel, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};
