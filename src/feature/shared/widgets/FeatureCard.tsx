import { Ionicons } from '@expo/vector-icons';
import type { ComponentProps, ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useAppColor } from '@/feature/shared/utils/styles/appColor';
import { AppTextStyle } from '@/feature/shared/utils/styles/appTextStyle';

import { AppCard } from './AppCard';

type IconName = ComponentProps<typeof Ionicons>['name'];

interface FeatureCardProps {
  icon: IconName;
  title: string;
  subtitle?: string;
  onPress?: () => void;
  /** Replaces the chevron, for example with a switch. */
  trailing?: ReactNode;
  /** Use the error color, for destructive actions. */
  destructive?: boolean;
  testID?: string;
}

/** A tappable card with an icon, title and subtitle. Used for features, menus and settings. */
export function FeatureCard({
  icon,
  title,
  subtitle,
  onPress,
  trailing,
  destructive,
  testID,
}: FeatureCardProps) {
  const colors = useAppColor();
  const accent = destructive ? colors.errorColor : colors.primaryColor;

  return (
    <Pressable
      testID={testID}
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={subtitle ? `${title}. ${subtitle}` : title}
      disabled={!onPress}
      onPress={onPress}
      style={({ pressed }) => ({ opacity: pressed ? 0.85 : 1 })}
    >
      <AppCard style={styles.card}>
        <View style={[styles.iconBox, { backgroundColor: accent + '1A' }]}>
          <Ionicons name={icon} size={24} color={accent} />
        </View>
        <View style={styles.texts}>
          <Text
            style={[AppTextStyle.titleMedium, { color: destructive ? accent : colors.textPrimary }]}
          >
            {title}
          </Text>
          {subtitle ? (
            <Text style={[AppTextStyle.bodySmall, { color: colors.textSecondary }]}>
              {subtitle}
            </Text>
          ) : null}
        </View>
        {trailing ??
          (onPress ? (
            <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
          ) : null)}
      </AppCard>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 16 },
  iconBox: { padding: 10, borderRadius: 10 },
  texts: { flex: 1, gap: 2 },
});
