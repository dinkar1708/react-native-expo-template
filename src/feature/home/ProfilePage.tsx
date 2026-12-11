import { Ionicons } from '@expo/vector-icons';
import * as Application from 'expo-application';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Linking,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';

import { getAppConfig } from '@/feature/shared/app_flavour/appConfig';
import { AppRoutes } from '@/feature/shared/navigation/appRoutes';
import { useUserSessionStore } from '@/feature/shared/providers/userSessionStore';
import { useAppColor } from '@/feature/shared/utils/styles/appColor';
import { AppTextStyle } from '@/feature/shared/utils/styles/appTextStyle';
import { showSnackBar } from '@/feature/shared/utils/uiUtils';
import { AppCard } from '@/feature/shared/widgets/AppCard';
import { FeatureCard } from '@/feature/shared/widgets/FeatureCard';
import { SectionHeader } from '@/feature/shared/widgets/SectionHeader';

/** App version text. The build number is shown only in the dev flavor. */
export function buildVersionString(
  environment: 'dev' | 'prod',
  version: string | null,
  buildNumber: string | null,
): string {
  if (!version) return 'Loading version...';
  return environment === 'dev'
    ? `Version ${version} (${buildNumber ?? '-'})`
    : `Version ${version}`;
}

export function ProfilePage() {
  const colors = useAppColor();
  const router = useRouter();
  const session = useUserSessionStore((state) => state.session);
  const logout = useUserSessionStore((state) => state.logout);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [helpVisible, setHelpVisible] = useState(false);

  const appConfig = getAppConfig();

  function confirmLogout() {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          await logout();
          router.replace(AppRoutes.login);
        },
      },
    ]);
  }

  async function launch(url: string, errorMessage: string) {
    try {
      await Linking.openURL(url);
    } catch {
      showSnackBar(errorMessage, { type: 'error' });
    }
  }

  return (
    <ScrollView
      style={{ backgroundColor: colors.backgroundPrimary }}
      contentContainerStyle={styles.content}
    >
      <AppCard style={styles.headerCard}>
        <View style={[styles.avatar, { backgroundColor: colors.primaryColor + '1A' }]}>
          <Ionicons name="person" size={60} color={colors.primaryColor} />
        </View>
        <Text
          testID="profile_username"
          style={[AppTextStyle.headlineSmall, { color: colors.textPrimary }]}
        >
          {session?.username ?? 'Guest User'}
        </Text>
        <Text
          testID="profile_email"
          style={[AppTextStyle.bodyMedium, { color: colors.textSecondary }]}
        >
          {session?.email ?? 'guest@example.com'}
        </Text>
      </AppCard>

      <SectionHeader label="Account" testID="profile_account_header" />

      <FeatureCard
        testID="profile_edit_profile"
        icon="person-outline"
        title="Edit Profile"
        subtitle="Update your personal information"
        onPress={() => router.push(AppRoutes.editProfile)}
      />
      <FeatureCard
        testID="profile_notifications"
        icon="notifications-outline"
        title="Notifications"
        subtitle={notificationsEnabled ? 'Enabled' : 'Disabled'}
        trailing={
          <Switch
            testID="profile_notifications_switch"
            value={notificationsEnabled}
            // TODO: save the notification preference.
            onValueChange={setNotificationsEnabled}
            trackColor={{ true: colors.primaryColor }}
          />
        }
      />

      <SectionHeader label="Preferences" />

      <FeatureCard
        testID="profile_settings"
        icon="settings-outline"
        title="Settings"
        subtitle="App preferences and configuration"
        onPress={() => router.push(AppRoutes.settings)}
      />
      <FeatureCard
        testID="profile_help_support"
        icon="help-circle-outline"
        title="Help & Support"
        subtitle="Get help and contact support"
        onPress={() => setHelpVisible(true)}
      />
      <FeatureCard
        testID="profile_logout"
        icon="log-out-outline"
        title="Logout"
        destructive
        onPress={confirmLogout}
      />

      <Text
        testID="profile_version"
        style={[AppTextStyle.bodySmall, styles.version, { color: colors.textSecondary }]}
      >
        {buildVersionString(
          appConfig.environment,
          Application.nativeApplicationVersion,
          Application.nativeBuildVersion,
        )}
      </Text>

      <Modal
        visible={helpVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setHelpVisible(false)}
      >
        <Pressable
          style={styles.backdrop}
          onPress={() => setHelpVisible(false)}
          accessibilityLabel="Close help"
        />
        <View
          style={[styles.sheet, { backgroundColor: colors.cardBackground }]}
          testID="help_support_sheet"
        >
          <View style={styles.sheetHeader}>
            <View style={[styles.iconBox, { backgroundColor: colors.primaryColor + '1A' }]}>
              <Ionicons name="headset-outline" size={28} color={colors.primaryColor} />
            </View>
            <View style={styles.sheetTexts}>
              <Text style={[AppTextStyle.titleLarge, { color: colors.textPrimary }]}>
                Help & Support
              </Text>
              <Text style={[AppTextStyle.bodySmall, { color: colors.textSecondary }]}>
                We are here to help you
              </Text>
            </View>
          </View>

          <FeatureCard
            icon="call-outline"
            title="Phone Call"
            subtitle="+1 (555) 123-4567"
            onPress={() => launch('tel:+15551234567', 'Could not launch phone app')}
          />
          <FeatureCard
            icon="chatbubble-ellipses-outline"
            title="WhatsApp"
            subtitle="Chat with us on WhatsApp"
            onPress={() => launch('https://wa.me/15551234567', 'Could not launch WhatsApp')}
          />
          <FeatureCard
            icon="mail-outline"
            title="Email"
            subtitle="support@example.com"
            onPress={() => launch('mailto:support@example.com', 'Could not launch email app')}
          />
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, gap: 12 },
  headerCard: { alignItems: 'center', padding: 20, gap: 4, marginBottom: 12 },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  version: { textAlign: 'center', marginVertical: 16 },
  backdrop: { flex: 1, backgroundColor: '#00000066' },
  sheet: { padding: 24, gap: 12, borderTopLeftRadius: 20, borderTopRightRadius: 20 },
  sheetHeader: { flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 8 },
  sheetTexts: { flex: 1 },
  iconBox: { padding: 12, borderRadius: 12 },
});
