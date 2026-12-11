import { useEffect, useState } from 'react';

import { PrimaryButton } from '@/feature/shared/widgets/PrimaryButton';

import { SampleHeading, SampleLayout, SampleText } from '../SampleLayout';

/** Leak: the interval keeps running after the component is gone. */
function LeakyTicker() {
  const [ticks, setTicks] = useState(0);
  useEffect(() => {
    setInterval(() => {
      console.log('leaky tick (still running after unmount!)');
      setTicks((value) => value + 1);
    }, 1000);
    // No cleanup: the timer is never cleared.
  }, []);
  return <SampleText>Leaky ticks: {ticks}</SampleText>;
}

/** Fixed: the cleanup function clears the interval. */
function FixedTicker() {
  const [ticks, setTicks] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTicks((value) => value + 1), 1000);
    return () => clearInterval(id);
  }, []);
  return <SampleText>Fixed ticks: {ticks}</SampleText>;
}

export function MemoryLeakExample() {
  const [showLeaky, setShowLeaky] = useState(true);
  const [showFixed, setShowFixed] = useState(true);

  return (
    <SampleLayout intro="Timers, listeners and subscriptions must be cleaned up in the effect cleanup. Remove the leaky ticker and watch the console: its timer keeps running. The fixed one stops.">
      <SampleHeading>Wrong: no cleanup</SampleHeading>
      {showLeaky ? <LeakyTicker /> : <SampleText>Removed (but the timer still runs)</SampleText>}
      <PrimaryButton title="Remove leaky ticker" onPress={() => setShowLeaky(false)} />

      <SampleHeading>Right: cleanup with clearInterval</SampleHeading>
      {showFixed ? <FixedTicker /> : <SampleText>Removed (timer cleared)</SampleText>}
      <PrimaryButton title="Remove fixed ticker" onPress={() => setShowFixed(false)} />
    </SampleLayout>
  );
}
