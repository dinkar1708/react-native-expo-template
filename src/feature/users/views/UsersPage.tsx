import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { useAppColor } from '@/feature/shared/utils/styles/appColor';
import { AppTextStyle } from '@/feature/shared/utils/styles/appTextStyle';
import { ErrorView } from '@/feature/shared/widgets/ErrorView';
import { SharedAppBar } from '@/feature/shared/widgets/SharedAppBar';

import { useUsersFilterStore } from '../providers/usersFilterStore';
import { useFilteredUsers } from '../providers/useUsers';

const DEBOUNCE_MS = 300;

export function UsersPage() {
  const { title } = useLocalSearchParams<{ title?: string }>();
  const colors = useAppColor();
  const users = useFilteredUsers();
  const setQuery = useUsersFilterStore((state) => state.setQuery);
  const clearFilter = useUsersFilterStore((state) => state.clear);

  const [isSearching, setIsSearching] = useState(true);
  const [text, setText] = useState('');
  const debounce = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Start with an empty filter, and cancel the pending debounce when leaving the screen.
  useEffect(() => {
    clearFilter();
    return () => {
      clearTimeout(debounce.current);
      clearFilter();
    };
  }, [clearFilter]);

  function onChangeText(value: string) {
    setText(value);
    // Filter after the user stops typing.
    clearTimeout(debounce.current);
    debounce.current = setTimeout(() => setQuery(value), DEBOUNCE_MS);
  }

  function toggleSearch() {
    if (isSearching) {
      setText('');
      clearFilter();
    }
    setIsSearching((value) => !value);
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.backgroundPrimary }]}>
      <SharedAppBar
        title={title ?? 'Search Users'}
        right={() => (
          <Pressable
            testID="users_toggle_search"
            accessibilityRole="button"
            accessibilityLabel={isSearching ? 'Close search' : 'Search'}
            onPress={toggleSearch}
            hitSlop={8}
          >
            <Ionicons
              name={isSearching ? 'close' : 'search'}
              size={24}
              color={colors.textPrimary}
            />
          </Pressable>
        )}
      />

      {isSearching ? (
        <View
          style={[
            styles.search,
            { backgroundColor: colors.backgroundSecondary, borderColor: colors.divider },
          ]}
        >
          <Ionicons name="search" size={20} color={colors.textSecondary} />
          <TextInput
            testID="users_search_input"
            autoFocus
            value={text}
            onChangeText={onChangeText}
            placeholder="Search users"
            placeholderTextColor={colors.gray}
            style={[AppTextStyle.bodyMedium, styles.input, { color: colors.textPrimary }]}
            autoCapitalize="none"
            autoCorrect={false}
          />
          {text.length > 0 ? (
            <Pressable
              accessibilityLabel="Clear search"
              onPress={() => onChangeText('')}
              hitSlop={8}
            >
              <Ionicons name="close-circle" size={20} color={colors.textSecondary} />
            </Pressable>
          ) : null}
        </View>
      ) : null}

      {users.isPending ? (
        <View style={styles.center}>
          <ActivityIndicator color={colors.primaryColor} />
          <Text style={[AppTextStyle.bodyMedium, { color: colors.textSecondary }]}>Loading...</Text>
        </View>
      ) : users.isError ? (
        <ErrorView error={users.error} onRetry={() => users.refetch()} />
      ) : (
        <FlatList
          data={users.data}
          keyExtractor={(user) => String(user.id)}
          keyboardShouldPersistTaps="handled"
          ListEmptyComponent={
            <Text style={[AppTextStyle.bodyMedium, styles.empty, { color: colors.textSecondary }]}>
              No users found.
            </Text>
          }
          renderItem={({ item }) => (
            <View
              style={[styles.row, { borderBottomColor: colors.divider }]}
              testID={`user_${item.id}`}
            >
              <Ionicons name="person-circle-outline" size={36} color={colors.primaryColor} />
              <View>
                <Text style={[AppTextStyle.labelLarge, { color: colors.textPrimary }]}>
                  {item.name}
                </Text>
                <Text style={[AppTextStyle.bodySmall, { color: colors.textSecondary }]}>
                  User ID: {item.id}
                </Text>
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    margin: 16,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  input: { flex: 1, minHeight: 44 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8 },
  empty: { textAlign: 'center', padding: 32 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
});
