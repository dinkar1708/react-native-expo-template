import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { useAppColor } from '@/feature/shared/utils/styles/appColor';
import { AppTextStyle } from '@/feature/shared/utils/styles/appTextStyle';
import { AppCard } from '@/feature/shared/widgets/AppCard';

interface SampleLayoutProps {
  /** One or two sentences: what the sample shows. */
  intro: string;
  children: ReactNode;
  /** Turn off when the sample has its own scrolling list. */
  scroll?: boolean;
}

/** Common shell for the samples: an intro card, then the demo. */
export function SampleLayout({ intro, children, scroll = true }: SampleLayoutProps) {
  const colors = useAppColor();
  const body = (
    <>
      <AppCard style={styles.intro}>
        <Text style={[AppTextStyle.bodyMedium, { color: colors.textSecondary }]}>{intro}</Text>
      </AppCard>
      {children}
    </>
  );

  if (!scroll) {
    return (
      <View style={[styles.fill, styles.content, { backgroundColor: colors.backgroundPrimary }]}>
        {body}
      </View>
    );
  }
  return (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      style={{ backgroundColor: colors.backgroundPrimary }}
      contentContainerStyle={styles.content}
    >
      {body}
    </ScrollView>
  );
}

/** A small heading used inside samples. */
export function SampleHeading({ children }: { children: string }) {
  const colors = useAppColor();
  return <Text style={[AppTextStyle.titleMedium, { color: colors.textPrimary }]}>{children}</Text>;
}

/** A line of explanation or output inside a sample. */
export function SampleText({ children, testID }: { children: ReactNode; testID?: string }) {
  const colors = useAppColor();
  return (
    <Text testID={testID} style={[AppTextStyle.bodyMedium, { color: colors.textSecondary }]}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  content: { padding: 16, gap: 12 },
  intro: { padding: 16 },
});
