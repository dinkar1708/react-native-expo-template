import { useEffect, useState } from 'react';
import { View } from 'react-native';

import { PrimaryButton } from '@/feature/shared/widgets/PrimaryButton';

import { SampleHeading, SampleLayout, SampleText } from '../SampleLayout';

function Child({ log }: { log: (line: string) => void }) {
  const [count, setCount] = useState(0);

  // Runs once after the first render. The returned function runs on unmount (like `dispose`).
  useEffect(() => {
    log('mount: effect ran');
    return () => log('unmount: cleanup ran');
  }, [log]);

  // Runs after the first render and after every change of `count`.
  useEffect(() => {
    log(`update: count is ${count}`);
  }, [count, log]);

  return (
    <PrimaryButton title={`Child count: ${count}`} onPress={() => setCount((value) => value + 1)} />
  );
}

export function LifecycleExample() {
  const [visible, setVisible] = useState(true);
  const [lines, setLines] = useState<string[]>([]);
  // Stable function, so the effects above do not re-run because of it.
  const [log] = useState(() => (line: string) => {
    console.log(line);
    setLines((value) => [...value, line].slice(-12));
  });

  return (
    <SampleLayout intro="useEffect is the lifecycle hook: mount, update and cleanup. Toggle the child and watch the log. In development, React Strict Mode runs effects twice on purpose, to help you find missing cleanups.">
      <PrimaryButton
        title={visible ? 'Remove child' : 'Show child'}
        onPress={() => setVisible((value) => !value)}
      />
      {visible ? <Child log={log} /> : null}

      <SampleHeading>Log</SampleHeading>
      <View testID="lifecycle_log">
        {lines.map((line, index) => (
          <SampleText key={index}>{line}</SampleText>
        ))}
      </View>
    </SampleLayout>
  );
}
