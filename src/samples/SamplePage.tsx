import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { useAppColor } from '@/feature/shared/utils/styles/appColor';
import { AppTextStyle } from '@/feature/shared/utils/styles/appTextStyle';
import { SharedAppBar } from '@/feature/shared/widgets/SharedAppBar';

import { findSample } from './sampleRegistry';

/** Shows one sample by its id, with the path of its source file at the bottom. */
export function SamplePage() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const colors = useAppColor();
  const sample = findSample(id);

  if (!sample) {
    return (
      <View style={[styles.notFound, { backgroundColor: colors.backgroundPrimary }]}>
        <SharedAppBar title="Sample" />
        <Text style={[AppTextStyle.bodyMedium, { color: colors.textSecondary }]}>
          Sample not found.
        </Text>
      </View>
    );
  }

  const Sample = sample.component;
  return (
    <View style={[styles.container, { backgroundColor: colors.backgroundPrimary }]}>
      <SharedAppBar title={sample.title} />
      <View style={styles.body}>
        <Sample />
      </View>
      <Text
        selectable
        style={[
          AppTextStyle.bodySmall,
          styles.reference,
          { color: colors.textSecondary, borderTopColor: colors.divider },
        ]}
      >
        Code: {sample.codeReference}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  body: { flex: 1 },
  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  reference: { padding: 12, borderTopWidth: StyleSheet.hairlineWidth },
});
