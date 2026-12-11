/* eslint-disable react-hooks/refs -- this sample shows exactly this behavior on purpose */
import { useRef, useState } from 'react';

import { PrimaryButton } from '@/feature/shared/widgets/PrimaryButton';

import { SampleHeading, SampleLayout, SampleText } from '../SampleLayout';

export function RefVsStateExample() {
  const [stateCount, setStateCount] = useState(0);
  const refCount = useRef(0);
  const renders = useRef(0);
  renders.current += 1;

  return (
    <SampleLayout intro="useState re-renders the screen when it changes. useRef keeps a value between renders but changing it does not re-render. Tap the ref button: the number on screen stays old until something else re-renders.">
      <SampleHeading>useState</SampleHeading>
      <SampleText testID="refstate_state">State count: {stateCount}</SampleText>
      <PrimaryButton
        title="Increment state (re-renders)"
        onPress={() => setStateCount((value) => value + 1)}
      />

      <SampleHeading>useRef</SampleHeading>
      <SampleText testID="refstate_ref">Ref count shown: {refCount.current}</SampleText>
      <PrimaryButton
        title="Increment ref (no re-render)"
        onPress={() => {
          refCount.current += 1;
          console.log('ref value is now', refCount.current);
        }}
      />

      <SampleText>Render count: {renders.current}</SampleText>
    </SampleLayout>
  );
}
