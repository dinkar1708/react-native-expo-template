import { useRouter } from 'expo-router';
import { Alert, ScrollView, StyleSheet, Switch } from 'react-native';

import { AppRoutes } from '@/feature/shared/navigation/appRoutes';
import { useThemeModeStore } from '@/feature/shared/providers/themeModeStore';
import { useUserSessionStore } from '@/feature/shared/providers/userSessionStore';
import { useAppColor } from '@/feature/shared/utils/styles/appColor';
import { showSnackBar } from '@/feature/shared/utils/uiUtils';
import { FeatureCard } from '@/feature/shared/widgets/FeatureCard';
import { SectionHeader } from '@/feature/shared/widgets/SectionHeader';
import { SharedAppBar } from '@/feature/shared/widgets/SharedAppBar';

// Public pages used to demonstrate the WebView screen.
const HELP_CENTER_URL = 'https://example.com';
const TERMS_URL = 'https://example.com/terms';
const PRIVACY_URL = 'https://example.com/privacy';

export function SettingsPage() {
  const colors = useAppColor();
  const router = useRouter();
  const mode = useThemeModeStore((state) => state.mode);
  const toggleMode = useThemeModeStore((state) => state.toggle);
  const logout = useUserSessionStore((state) => state.logout);

  function confirmDeleteAccount() {
    Alert.alert(
      'Delete Account',
      'This will permanently delete your account and all data on this device. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Yes, Delete',
          style: 'destructive',
          onPress: async () => {
            // TODO: call the delete account API, then clear the local data.
            await logout();
            showSnackBar('Account deleted', { type: 'success' });
            router.replace(AppRoutes.login);
          },
        },
      ],
    );
  }

  return (
    <>
      <SharedAppBar title="Settings" />
      <ScrollView
        style={{ backgroundColor: colors.backgroundPrimary }}
        contentContainerStyle={styles.content}
      >
        <SectionHeader label="Appearance" testID="settings_appearance_header" />
        <FeatureCard
          testID="settings_dark_mode"
          icon="moon-outline"
          title="Dark Mode"
          subtitle={mode === 'dark' ? 'On' : 'Off'}
          trailing={
            <Switch
              testID="settings_dark_mode_switch"
              value={mode === 'dark'}
              onValueChange={toggleMode}
              trackColor={{ true: colors.primaryColor }}
            />
          }
        />

        <SectionHeader label="Support" />
        <FeatureCard
          testID="settings_help_center"
          icon="help-buoy-outline"
          title="Help Center"
          subtitle="Frequently asked questions"
          onPress={() => router.push(AppRoutes.webview('Help Center', HELP_CENTER_URL))}
        />
        <FeatureCard
          testID="settings_terms"
          icon="document-text-outline"
          title="Terms of Service"
          onPress={() => router.push(AppRoutes.webview('Terms of Service', TERMS_URL))}
        />
        <FeatureCard
          testID="settings_privacy"
          icon="shield-checkmark-outline"
          title="Privacy Policy"
          onPress={() => router.push(AppRoutes.webview('Privacy Policy', PRIVACY_URL))}
        />

        <SectionHeader label="Danger Zone" />
        <FeatureCard
          testID="settings_delete_account"
          icon="trash-outline"
          title="Delete Account"
          subtitle="Permanently remove your account"
          destructive
          onPress={confirmDeleteAccount}
        />
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, gap: 12 },
});
