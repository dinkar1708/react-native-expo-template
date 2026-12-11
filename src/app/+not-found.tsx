import { Link, Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { AppRoutes } from '@/feature/shared/navigation/appRoutes';
import { useAppColor } from '@/feature/shared/utils/styles/appColor';
import { AppTextStyle } from '@/feature/shared/utils/styles/appTextStyle';

export default function NotFound() {
  const colors = useAppColor();
  return (
    <View style={[styles.container, { backgroundColor: colors.backgroundPrimary }]}>
      <Stack.Screen options={{ title: 'Not found' }} />
      <Text style={[AppTextStyle.titleLarge, { color: colors.textPrimary }]}>
        This page does not exist.
      </Text>
      <Link
        href={AppRoutes.splash}
        style={[AppTextStyle.labelLarge, { color: colors.primaryColor }]}
      >
        Go to the start screen
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 },
});
