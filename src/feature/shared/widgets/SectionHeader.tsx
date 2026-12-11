import { StyleSheet, Text } from 'react-native';

import { useAppColor } from '@/feature/shared/utils/styles/appColor';
import { AppTextStyle } from '@/feature/shared/utils/styles/appTextStyle';

interface SectionHeaderProps {
  label: string;
  testID?: string;
}

/** A section title. Marked as a header for screen readers and UI tests. */
export function SectionHeader({ label, testID }: SectionHeaderProps) {
  const colors = useAppColor();
  return (
    <Text
      testID={testID}
      accessibilityRole="header"
      style={[AppTextStyle.titleLarge, styles.header, { color: colors.textPrimary }]}
    >
      {label}
    </Text>
  );
}

const styles = StyleSheet.create({
  header: { paddingHorizontal: 4, marginTop: 8, marginBottom: 4 },
});
