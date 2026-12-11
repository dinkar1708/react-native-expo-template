import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { AppRoutes } from '@/feature/shared/navigation/appRoutes';
import { useAppColor } from '@/feature/shared/utils/styles/appColor';
import { AppTextStyle } from '@/feature/shared/utils/styles/appTextStyle';
import { AppCard } from '@/feature/shared/widgets/AppCard';
import { FeatureCard } from '@/feature/shared/widgets/FeatureCard';
import { SectionHeader } from '@/feature/shared/widgets/SectionHeader';

export function ExplorePage() {
  const colors = useAppColor();
  const router = useRouter();

  return (
    <ScrollView
      style={{ backgroundColor: colors.backgroundPrimary }}
      contentContainerStyle={styles.content}
    >
      <AppCard style={styles.discover}>
        <View style={[styles.iconBox, { backgroundColor: colors.accentColor + '1A' }]}>
          <Ionicons name="compass" size={32} color={colors.accentColor} />
        </View>
        <View style={styles.texts}>
          <Text
            testID="explore_discover_header"
            accessibilityRole="header"
            style={[AppTextStyle.headlineSmall, { color: colors.textPrimary }]}
          >
            Discover More
          </Text>
          <Text style={[AppTextStyle.bodyMedium, { color: colors.textSecondary }]}>
            Find popular repositories and people
          </Text>
        </View>
      </AppCard>

      <SectionHeader label="Trending" testID="explore_trending_header" />

      <FeatureCard
        testID="explore_trending_popular_repositories"
        icon="trending-up-outline"
        title="Popular Repositories"
        subtitle="Browse repositories with pagination"
        onPress={() => router.push(AppRoutes.repositories('Repositories'))}
      />
      <FeatureCard
        testID="explore_trending_active_users"
        icon="people-outline"
        title="Active Users"
        subtitle="Search and filter users"
        onPress={() => router.push(AppRoutes.users('Search Users'))}
      />
      <FeatureCard
        testID="explore_trending_featured_projects"
        icon="star-outline"
        title="Featured Projects"
        subtitle="A curated list of projects"
        onPress={() => router.push(AppRoutes.repositories('Featured'))}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, gap: 12 },
  discover: { flexDirection: 'row', alignItems: 'center', padding: 20, gap: 16, marginBottom: 12 },
  iconBox: { padding: 12, borderRadius: 12 },
  texts: { flex: 1, gap: 4 },
});
