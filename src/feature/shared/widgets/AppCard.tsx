import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useAppColor } from '@/feature/shared/utils/styles/appColor';

interface AppCardProps {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

/** A rounded card with a soft shadow. */
export function AppCard({ children, style, testID }: AppCardProps) {
  const colors = useAppColor();
  return (
    <View
      testID={testID}
      style={[
        styles.card,
        { backgroundColor: colors.cardBackground, borderColor: colors.divider },
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
});
