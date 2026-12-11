import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { useState, type ReactElement } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { useUserSessionStore } from '@/feature/shared/providers/userSessionStore';
import { useAppColor } from '@/feature/shared/utils/styles/appColor';
import { AppTextStyle } from '@/feature/shared/utils/styles/appTextStyle';
import { AppCard } from '@/feature/shared/widgets/AppCard';
import { ErrorView } from '@/feature/shared/widgets/ErrorView';
import { SharedAppBar } from '@/feature/shared/widgets/SharedAppBar';

import type { RepositoryListModel } from '../models/repositoryListModel';
import { useRepositories } from '../providers/useRepositories';
import { StickySearchHeader } from './widgets/StickySearchHeader';

const DEFAULT_USER = 'google';

function RepositoryRow({ model }: { model: RepositoryListModel }) {
  const colors = useAppColor();
  return (
    <AppCard style={styles.card} testID={`repository_${model.id}`}>
      <View style={styles.titleRow}>
        <View style={[styles.folder, { backgroundColor: colors.primaryColor + '1A' }]}>
          <Ionicons name="folder" size={20} color={colors.primaryColor} />
        </View>
        <Text
          numberOfLines={1}
          style={[AppTextStyle.labelLarge, styles.name, { color: colors.textPrimary }]}
        >
          {model.name}
        </Text>
      </View>

      {model.description ? (
        <Text numberOfLines={2} style={[AppTextStyle.bodySmall, { color: colors.textSecondary }]}>
          {model.description}
        </Text>
      ) : null}

      <View style={styles.stats}>
        <View style={styles.stat}>
          <Ionicons name="star-outline" size={16} color="#FFB300" />
          <Text style={[AppTextStyle.bodySmall, { color: colors.textPrimary }]}>
            {model.stargazersCount ?? 0}
          </Text>
        </View>
        <View style={styles.stat}>
          <Ionicons name="git-branch-outline" size={16} color="#1E88E5" />
          <Text style={[AppTextStyle.bodySmall, { color: colors.textPrimary }]}>
            {model.forksCount ?? 0}
          </Text>
        </View>
        {model.language ? (
          <View style={[styles.language, { backgroundColor: colors.accentColor + '1A' }]}>
            <Text
              style={[AppTextStyle.bodySmall, { color: colors.accentColor, fontWeight: '500' }]}
            >
              {model.language}
            </Text>
          </View>
        ) : null}
        <View style={styles.spacer} />
        <Ionicons name="chevron-forward" size={16} color={colors.textSecondary} />
      </View>
    </AppCard>
  );
}

export function RepositoryListPage() {
  const { title } = useLocalSearchParams<{ title?: string }>();
  const colors = useAppColor();
  const sessionUsername = useUserSessionStore((state) => state.session?.username);

  // Start with the signed-in user. Searching for another GitHub user changes `currentUserName`.
  const [currentUserName, setCurrentUserName] = useState(sessionUsername ?? DEFAULT_USER);
  const [searchText, setSearchText] = useState(sessionUsername ?? DEFAULT_USER);

  const repositories = useRepositories(currentUserName);
  const items = repositories.data ?? [];

  function searchUser(newUserName: string) {
    const target =
      newUserName.trim().length === 0 ? (sessionUsername ?? DEFAULT_USER) : newUserName.trim();
    setCurrentUserName(target);
    setSearchText(target);
  }

  function clearSearch() {
    setSearchText('');
    searchUser(sessionUsername ?? DEFAULT_USER);
  }

  const header = (
    <StickySearchHeader
      value={searchText}
      currentUserName={currentUserName}
      totalCount={items.length}
      onChangeText={setSearchText}
      onSubmit={searchUser}
      onClear={clearSearch}
    />
  );

  // The first load failed (no data to show). A failed next page keeps the list, see the footer.
  const firstLoadFailed = repositories.isError && repositories.data === undefined;

  async function refresh() {
    await repositories.refetch();
  }

  function retryFooter() {
    if (repositories.isFetchNextPageError) {
      void repositories.fetchNextPage();
    } else {
      void repositories.refetch();
    }
  }

  let footer: ReactElement | undefined;
  if (repositories.isFetchingNextPage) {
    footer = <ActivityIndicator style={styles.footer} color={colors.primaryColor} />;
  } else if (repositories.isError) {
    footer = (
      <Pressable
        testID="repositories_retry_next_page"
        accessibilityRole="button"
        onPress={retryFooter}
        style={styles.footer}
      >
        <Text style={[AppTextStyle.labelLarge, { color: colors.primaryColor }]}>
          Failed to load. Tap to retry
        </Text>
      </Pressable>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.backgroundPrimary }]}>
      <SharedAppBar title={`${title ?? 'Repositories'} (@${currentUserName})`} />

      {/* Always on top, so the keyboard stays open while a new user loads. */}
      {header}

      {repositories.isPending ? (
        <View style={styles.center}>
          <ActivityIndicator
            size="large"
            color={colors.primaryColor}
            testID="repositories_loading"
          />
        </View>
      ) : firstLoadFailed ? (
        <ErrorView error={repositories.error} onRetry={() => void refresh()} />
      ) : (
        <FlatList
          testID="repositories_list"
          data={items}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => <RepositoryRow model={item} />}
          keyboardShouldPersistTaps="handled"
          onEndReachedThreshold={0.5}
          onEndReached={() => {
            if (
              repositories.hasNextPage &&
              !repositories.isFetchingNextPage &&
              !repositories.isError
            ) {
              void repositories.fetchNextPage();
            }
          }}
          refreshControl={
            <RefreshControl
              refreshing={repositories.isRefetching && !repositories.isFetchingNextPage}
              onRefresh={refresh}
              tintColor={colors.primaryColor}
            />
          }
          ListEmptyComponent={
            <View style={styles.empty} testID="repositories_empty">
              <Ionicons name="folder-open-outline" size={64} color={colors.gray} />
              <Text style={[AppTextStyle.titleMedium, { color: colors.textPrimary }]}>
                No repositories found
              </Text>
              <Text style={[AppTextStyle.bodyMedium, { color: colors.textSecondary }]}>
                @{currentUserName} has no public repositories.
              </Text>
            </View>
          }
          ListFooterComponent={footer}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  card: { marginHorizontal: 16, marginVertical: 8, padding: 16, gap: 12 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  folder: { padding: 8, borderRadius: 8 },
  name: { flex: 1, fontWeight: '600' },
  stats: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  stat: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  language: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  spacer: { flex: 1 },
  empty: { alignItems: 'center', gap: 8, padding: 48 },
  footer: { padding: 24, alignItems: 'center' },
});
