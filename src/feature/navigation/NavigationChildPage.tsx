import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { AppRoutes } from '@/feature/shared/navigation/appRoutes';
import { useAppColor } from '@/feature/shared/utils/styles/appColor';
import { AppTextStyle } from '@/feature/shared/utils/styles/appTextStyle';
import { PrimaryButton } from '@/feature/shared/widgets/PrimaryButton';

interface NavigationChildPageProps {
  /** 1 or 2: which child tab this is. */
  index: 1 | 2;
}

export function NavigationChildPage({ index }: NavigationChildPageProps) {
  const colors = useAppColor();
  const router = useRouter();

  return (
    <View style={[styles.container, { backgroundColor: colors.backgroundPrimary }]}>
      <Ionicons name={index === 1 ? 'layers' : 'copy'} size={64} color={colors.primaryColor} />
      <Text
        testID={`navigation_child${index}_title`}
        style={[AppTextStyle.headlineSmall, { color: colors.textPrimary }]}
      >
        Child {index}
      </Text>
      <Text style={[AppTextStyle.bodyMedium, styles.text, { color: colors.textSecondary }]}>
        {index === 1
          ? 'This is the first tab of a nested navigator. Switch tabs below.'
          : 'This is the second tab. Each tab keeps its own state.'}
      </Text>
      {index === 2 ? (
        <PrimaryButton
          testID="navigation_open_counter"
          icon="add-circle-outline"
          title="Counter Example"
          onPress={() => router.push(AppRoutes.counter('Counter Example'))}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24 },
  text: { textAlign: 'center' },
});
