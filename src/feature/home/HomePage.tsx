import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { AppRoutes } from '@/feature/shared/navigation/appRoutes';
import { useAppColor } from '@/feature/shared/utils/styles/appColor';
import { AppTextStyle } from '@/feature/shared/utils/styles/appTextStyle';
import { AppCard } from '@/feature/shared/widgets/AppCard';
import { FeatureCard } from '@/feature/shared/widgets/FeatureCard';
import { SectionHeader } from '@/feature/shared/widgets/SectionHeader';

export function HomePage() {
  const colors = useAppColor();
  const router = useRouter();

  return (
    <ScrollView
      style={{ backgroundColor: colors.backgroundPrimary }}
      contentContainerStyle={styles.content}
    >
      <AppCard testID="home_welcome_card" style={styles.welcome}>
        <View style={[styles.iconBox, { backgroundColor: colors.primaryColor + '1A' }]}>
          <Ionicons name="home" size={32} color={colors.primaryColor} />
        </View>
        <View style={styles.welcomeTexts}>
          <Text style={[AppTextStyle.headlineSmall, { color: colors.textPrimary }]}>
            Welcome Back!
          </Text>
          <Text
            testID="home_welcome_subtitle"
            style={[AppTextStyle.bodyMedium, { color: colors.textSecondary }]}
          >
            Ready to explore? Check out the features below
          </Text>
        </View>
      </AppCard>

      <SectionHeader label="Features" testID="home_features_header" />

      <FeatureCard
        testID="home_feature_explore_samples"
        icon="bulb-outline"
        title="Explore Code Samples"
        subtitle="Beginner to advanced training examples"
        onPress={() => router.push(AppRoutes.samples)}
      />
      <FeatureCard
        testID="home_feature_api_integration"
        icon="code-slash-outline"
        title="API Integration"
        subtitle="Axios, TanStack Query and pagination"
        onPress={() => router.push(AppRoutes.repositories('Repositories'))}
      />
      <FeatureCard
        testID="home_feature_search_filter"
        icon="search-outline"
        title="Search & Filter"
        subtitle="Debounced search over a list"
        onPress={() => router.push(AppRoutes.users('Search Users'))}
      />
      <FeatureCard
        testID="home_feature_state_management"
        icon="add-circle-outline"
        title="State Management"
        subtitle="Zustand store with actions"
        onPress={() => router.push(AppRoutes.counter('Counter'))}
      />
      <FeatureCard
        testID="home_feature_expo_router_navigation"
        icon="navigate-outline"
        title="Expo Router Navigation"
        subtitle="Nested tab navigation"
        onPress={() => router.push(AppRoutes.navigation('Navigation'))}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, gap: 12 },
  welcome: { flexDirection: 'row', alignItems: 'center', padding: 20, gap: 16, marginBottom: 12 },
  iconBox: { padding: 12, borderRadius: 12 },
  welcomeTexts: { flex: 1, gap: 4 },
});
