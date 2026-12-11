import { useEffect, useState } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';

import { useAppColor } from '@/feature/shared/utils/styles/appColor';
import { PrimaryButton } from '@/feature/shared/widgets/PrimaryButton';

import { SampleHeading, SampleLayout, SampleText } from '../SampleLayout';

function heavyWork(ms: number) {
  const end = Date.now() + ms;
  let value = 0;
  while (Date.now() < end) {
    value += Math.sqrt(value + 1);
  }
  return value;
}

export function BlockingJsThreadExample() {
  const colors = useAppColor();
  const [status, setStatus] = useState('Idle');
  const [ticks, setTicks] = useState(0);
  const jsDriven = useState(() => new Animated.Value(0))[0];
  const nativeDriven = useState(() => new Animated.Value(0))[0];

  // Two loops: one driven by JavaScript, one by the native UI thread.
  useEffect(() => {
    const timing = (value: Animated.Value, useNativeDriver: boolean) =>
      Animated.loop(
        Animated.sequence([
          Animated.timing(value, {
            toValue: 1,
            duration: 800,
            easing: Easing.linear,
            useNativeDriver,
          }),
          Animated.timing(value, {
            toValue: 0,
            duration: 800,
            easing: Easing.linear,
            useNativeDriver,
          }),
        ]),
      );
    const js = timing(jsDriven, false);
    const native = timing(nativeDriven, true);
    js.start();
    native.start();
    const interval = setInterval(() => setTicks((value) => value + 1), 250);
    return () => {
      js.stop();
      native.stop();
      clearInterval(interval);
    };
  }, [jsDriven, nativeDriven]);

  const move = (value: Animated.Value) =>
    value.interpolate({ inputRange: [0, 1], outputRange: [0, 200] });

  function block() {
    setStatus('Blocking the JS thread for 3 seconds...');
    // Let the status render first, then block.
    setTimeout(() => {
      heavyWork(3000);
      setStatus('Done. Notice the JS-driven box froze and the native-driven box did not.');
    }, 50);
  }

  return (
    <SampleLayout intro="JavaScript runs on one thread. Heavy work freezes everything that needs JS: taps, state updates and JS-driven animations. Native-driven animations keep running. Move heavy work to a server, a native module or break it into small chunks.">
      <PrimaryButton title="Block JS thread (3 s)" onPress={block} />
      <SampleText testID="blocking_status">{status}</SampleText>
      <SampleText>JS timer ticks: {ticks}</SampleText>

      <SampleHeading>JS-driven</SampleHeading>
      <View style={styles.lane}>
        <Animated.View
          style={[
            styles.box,
            { backgroundColor: colors.primaryColor, transform: [{ translateX: move(jsDriven) }] },
          ]}
        />
      </View>

      <SampleHeading>Native-driven</SampleHeading>
      <View style={styles.lane}>
        <Animated.View
          style={[
            styles.box,
            {
              backgroundColor: colors.accentColor,
              transform: [{ translateX: move(nativeDriven) }],
            },
          ]}
        />
      </View>
    </SampleLayout>
  );
}

const styles = StyleSheet.create({
  lane: { height: 56, justifyContent: 'center', paddingHorizontal: 16 },
  box: { width: 40, height: 40, borderRadius: 8 },
});
