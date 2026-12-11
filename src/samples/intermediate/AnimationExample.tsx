import { useEffect, useState } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';

import { useAppColor } from '@/feature/shared/utils/styles/appColor';
import { PrimaryButton } from '@/feature/shared/widgets/PrimaryButton';

import { SampleHeading, SampleLayout } from '../SampleLayout';

export function AnimationExample() {
  const colors = useAppColor();
  const [expanded, setExpanded] = useState(false);
  const progress = useState(() => new Animated.Value(0))[0];
  const spin = useState(() => new Animated.Value(0))[0];

  // Animate when `expanded` changes. `useNativeDriver` runs the animation on the UI thread,
  // so it stays smooth even when the JS thread is busy.
  useEffect(() => {
    Animated.timing(progress, {
      toValue: expanded ? 1 : 0,
      duration: 400,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [expanded, progress]);

  // A looping animation. Stop it on unmount to avoid leaks.
  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(spin, {
        toValue: 1,
        duration: 1500,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );
    loop.start();
    return () => loop.stop();
  }, [spin]);

  const translateX = progress.interpolate({ inputRange: [0, 1], outputRange: [0, 160] });
  const scale = progress.interpolate({ inputRange: [0, 1], outputRange: [1, 1.4] });
  const rotate = spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });

  return (
    <SampleLayout intro="Animated.Value + interpolate + useNativeDriver. Tap the button to move and scale the box. The second box spins with a looping animation that is stopped in the effect cleanup.">
      <PrimaryButton
        title={expanded ? 'Move back' : 'Move and scale'}
        onPress={() => setExpanded((value) => !value)}
      />

      <SampleHeading>Timing</SampleHeading>
      <View style={styles.stage}>
        <Animated.View
          style={[
            styles.box,
            { backgroundColor: colors.primaryColor, transform: [{ translateX }, { scale }] },
          ]}
        />
      </View>

      <SampleHeading>Loop</SampleHeading>
      <View style={styles.stage}>
        <Animated.View
          style={[styles.box, { backgroundColor: colors.accentColor, transform: [{ rotate }] }]}
        />
      </View>
    </SampleLayout>
  );
}

const styles = StyleSheet.create({
  stage: { height: 90, justifyContent: 'center', paddingHorizontal: 16 },
  box: { width: 48, height: 48, borderRadius: 8 },
});
