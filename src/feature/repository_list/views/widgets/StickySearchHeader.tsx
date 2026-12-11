import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { useAppColor } from '@/feature/shared/utils/styles/appColor';
import { AppTextStyle } from '@/feature/shared/utils/styles/appTextStyle';

interface StickySearchHeaderProps {
  value: string;
  currentUserName: string;
  totalCount: number;
  onChangeText: (value: string) => void;
  onSubmit: (value: string) => void;
  onClear: () => void;
}

/** Search box that stays at the top while the list scrolls (used as a sticky list header). */
export function StickySearchHeader({
  value,
  currentUserName,
  totalCount,
  onChangeText,
  onSubmit,
  onClear,
}: StickySearchHeaderProps) {
  const colors = useAppColor();

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.backgroundPrimary, borderBottomColor: colors.divider },
      ]}
    >
      <View
        style={[
          styles.field,
          { backgroundColor: colors.backgroundSecondary, borderColor: colors.divider },
        ]}
      >
        <Ionicons name="search" size={20} color={colors.textSecondary} />
        <TextInput
          testID="repositories_search_input"
          value={value}
          onChangeText={onChangeText}
          onSubmitEditing={() => onSubmit(value)}
          placeholder="Search GitHub username"
          placeholderTextColor={colors.gray}
          returnKeyType="search"
          autoCapitalize="none"
          autoCorrect={false}
          style={[AppTextStyle.bodyMedium, styles.input, { color: colors.textPrimary }]}
        />
        {value.length > 0 ? (
          <Pressable
            testID="repositories_search_clear"
            accessibilityLabel="Clear search"
            onPress={onClear}
            hitSlop={8}
          >
            <Ionicons name="close-circle" size={20} color={colors.textSecondary} />
          </Pressable>
        ) : null}
      </View>
      <Text
        testID="repositories_count"
        style={[AppTextStyle.bodySmall, { color: colors.textSecondary }]}
      >
        {totalCount} {totalCount === 1 ? 'repository' : 'repositories'} for @{currentUserName}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  input: { flex: 1, minHeight: 44 },
});
