/* eslint-disable react-hooks/refs -- this sample shows exactly this behavior on purpose */
import { memo, useCallback, useRef, useState } from 'react';

import { PrimaryButton } from '@/feature/shared/widgets/PrimaryButton';

import { SampleHeading, SampleLayout, SampleText } from '../SampleLayout';

function CountedChild({ label, onPress }: { label: string; onPress: () => void }) {
  const renders = useRef(0);
  renders.current += 1;
  return <PrimaryButton title={`${label} (rendered ${renders.current}x)`} onPress={onPress} />;
}

// memo skips the render when the props are equal.
const MemoChild = memo(CountedChild);

export function RerenderExample() {
  const [count, setCount] = useState(0);

  // A new function every render breaks memo. useCallback keeps the same function.
  const unstable = () => console.log('pressed unstable');
  const stable = useCallback(() => console.log('pressed stable'), []);

  return (
    <SampleLayout intro="Every state change re-renders the component and its children. React.memo skips children whose props did not change, but only if the props are stable. Tap 'Re-render parent' and compare the counters.">
      <PrimaryButton
        title={`Re-render parent (${count})`}
        onPress={() => setCount((value) => value + 1)}
      />

      <SampleHeading>No memo</SampleHeading>
      <CountedChild label="Plain child" onPress={stable} />

      <SampleHeading>memo + new function each render (wasted)</SampleHeading>
      <MemoChild label="Memo, unstable prop" onPress={unstable} />

      <SampleHeading>memo + useCallback (works)</SampleHeading>
      <MemoChild label="Memo, stable prop" onPress={stable} />

      <SampleText>Only the last child skips re-rendering.</SampleText>
    </SampleLayout>
  );
}
