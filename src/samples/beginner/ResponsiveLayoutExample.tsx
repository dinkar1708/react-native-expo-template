import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppColor } from '@/feature/shared/utils/styles/appColor';

import { SampleHeading, SampleLayout, SampleText } from '../SampleLayout';

export function ResponsiveLayoutExample() {
  const colors = useAppColor();
  const { width, height, fontScale, scale } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  // The hook re-renders on rotation and on split-screen resize.
  const columns = width >= 600 ? 4 : width >= 400 ? 3 : 2;

  return (
    <SampleLayout intro="useWindowDimensions gives the screen size and updates on rotation. Rotate the device and watch the grid change its number of columns.">
      <SampleHeading>Window</SampleHeading>
      <SampleText testID="responsive_size">
        {Math.round(width)} x {Math.round(height)} dp, pixel ratio {scale}, font scale {fontScale}
      </SampleText>
      <SampleText>
        Safe area insets: top {insets.top}, bottom {insets.bottom}, left {insets.left}, right{' '}
        {insets.right}
      </SampleText>

      <SampleHeading>{`${columns} columns`}</SampleHeading>
      <View style={styles.grid}>
        {Array.from({ length: 12 }, (_, index) => (
          <View
            key={index}
            style={[
              styles.cell,
              { width: `${100 / columns - 2}%`, backgroundColor: colors.primaryColor + '33' },
            ]}
          >
            <SampleText>{index + 1}</SampleText>
          </View>
        ))}
      </View>
    </SampleLayout>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  cell: { aspectRatio: 1, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
});
