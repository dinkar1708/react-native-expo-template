import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { AppRoutes } from '@/feature/shared/navigation/appRoutes';
import { useAppColor } from '@/feature/shared/utils/styles/appColor';
import { AppTextStyle } from '@/feature/shared/utils/styles/appTextStyle';
import { AppCard } from '@/feature/shared/widgets/AppCard';
import { FeatureCard } from '@/feature/shared/widgets/FeatureCard';
import { SectionHeader } from '@/feature/shared/widgets/SectionHeader';
import { SharedAppBar } from '@/feature/shared/widgets/SharedAppBar';

import { levelTitles, samples, type SampleLevel } from './sampleRegistry';

const LEVELS: SampleLevel[] = ['beginner', 'intermediate', 'advanced'];

export function SamplesListPage() {
  const colors = useAppColor();
  const router = useRouter();

  return (
    <>
      <SharedAppBar title="React Native Examples" />
      <ScrollView
        style={{ backgroundColor: colors.backgroundPrimary }}
        contentContainerStyle={styles.content}
      >
        <AppCard style={styles.header}>
          <View style={[styles.iconBox, { backgroundColor: colors.primaryColor + '1A' }]}>
            <Ionicons name="code-slash" size={32} color={colors.primaryColor} />
          </View>
          <View style={styles.texts}>
            <Text style={[AppTextStyle.headlineSmall, { color: colors.textPrimary }]}>
              Code Samples
            </Text>
            <Text style={[AppTextStyle.bodyMedium, { color: colors.textSecondary }]}>
              Small, runnable examples for common questions
            </Text>
          </View>
        </AppCard>

        <SectionHeader label="In the app" />
        <FeatureCard
          testID="sample_state_management"
          icon="add-circle-outline"
          title="State Management"
          subtitle="Zustand: src/feature/counter"
          onPress={() => router.push(AppRoutes.counter('Counter'))}
        />
        <FeatureCard
          testID="sample_api_integration"
          icon="cloud-download-outline"
          title="API Integration"
          subtitle="TanStack Query: src/feature/repository_list"
          onPress={() => router.push(AppRoutes.repositories('Repositories'))}
        />
        <FeatureCard
          testID="sample_search_filter"
          icon="search-outline"
          title="Search & Filter"
          subtitle="Debounced search: src/feature/users"
          onPress={() => router.push(AppRoutes.users('Search Users'))}
        />

        {LEVELS.map((level) => (
          <View key={level} style={styles.group}>
            <SectionHeader label={levelTitles[level]} testID={`samples_${level}_header`} />
            {samples
              .filter((sample) => sample.level === level)
              .map((sample) => (
                <FeatureCard
                  key={sample.id}
                  testID={`sample_${sample.id}`}
                  icon="document-text-outline"
                  title={sample.title}
                  subtitle={sample.description}
                  onPress={() => router.push(AppRoutes.sample(sample.id))}
                />
              ))}
          </View>
        ))}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, gap: 12, paddingBottom: 48 },
  header: { flexDirection: 'row', alignItems: 'center', padding: 20, gap: 16, marginBottom: 12 },
  iconBox: { padding: 12, borderRadius: 12 },
  texts: { flex: 1, gap: 4 },
  group: { gap: 12 },
});
