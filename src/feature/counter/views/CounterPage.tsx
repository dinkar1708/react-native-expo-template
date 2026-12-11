import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useCounterStore } from '@/feature/counter/providers/counterStore';
import { useAppColor } from '@/feature/shared/utils/styles/appColor';
import { AppTextStyle } from '@/feature/shared/utils/styles/appTextStyle';
import { PrimaryButton } from '@/feature/shared/widgets/PrimaryButton';
import { SharedAppBar } from '@/feature/shared/widgets/SharedAppBar';

export function CounterPage() {
  const { title } = useLocalSearchParams<{ title?: string }>();
  const colors = useAppColor();
  const { value, increment, decrement, reset } = useCounterStore();

  return (
    <View style={[styles.container, { backgroundColor: colors.backgroundPrimary }]}>
      <SharedAppBar title={title ?? 'Counter'} />

      <View style={styles.center}>
        <Text
          testID="counter_hint"
          accessibilityRole="header"
          style={[AppTextStyle.titleMedium, { color: colors.textSecondary }]}
        >
          Push plus button to increase counter:
        </Text>
        <Text testID="counter_value" style={[styles.value, { color: colors.textPrimary }]}>
          {value}
        </Text>

        <View style={styles.row}>
          <Pressable
            testID="counter_decrement"
            accessibilityRole="button"
            accessibilityLabel="Decrement"
            onPress={decrement}
            style={[styles.round, { backgroundColor: colors.backgroundSecondary }]}
          >
            <Ionicons name="remove" size={24} color={colors.textPrimary} />
          </Pressable>
          <View style={styles.reset}>
            <PrimaryButton
              testID="counter_reset"
              title="Reset"
              variant="outlined"
              onPress={reset}
            />
          </View>
          <Pressable
            testID="counter_increment"
            accessibilityRole="button"
            accessibilityLabel="Increment"
            onPress={increment}
            style={[styles.round, { backgroundColor: colors.primaryColor }]}
          >
            <Ionicons name="add" size={24} color={colors.onPrimary} />
          </Pressable>
        </View>
      </View>

      <Pressable
        testID="counter_fab"
        accessibilityRole="button"
        accessibilityLabel="Increment"
        onPress={increment}
        style={[styles.fab, { backgroundColor: colors.primaryColor }]}
      >
        <Ionicons name="add" size={28} color={colors.onPrimary} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16, padding: 24 },
  value: { fontSize: 64, fontWeight: '700' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  round: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reset: { minWidth: 120 },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
  },
});
