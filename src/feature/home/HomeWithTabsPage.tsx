import { Ionicons } from '@expo/vector-icons';
import { Redirect, Tabs, useRouter } from 'expo-router';
import { Pressable } from 'react-native';

import { AppRoutes } from '@/feature/shared/navigation/appRoutes';
import { useUserSessionStore } from '@/feature/shared/providers/userSessionStore';
import { useAppColor } from '@/feature/shared/utils/styles/appColor';

function SettingsButton() {
  const colors = useAppColor();
  const router = useRouter();
  return (
    <Pressable
      testID="header_settings"
      accessibilityRole="button"
      accessibilityLabel="Settings"
      onPress={() => router.push(AppRoutes.settings)}
      hitSlop={8}
      style={{ marginRight: 16 }}
    >
      <Ionicons name="settings-outline" size={24} color={colors.textPrimary} />
    </Pressable>
  );
}

/**
 * The bottom tab bar: Home, Explore and Profile.
 * It also guards the signed-in area: without a session, the user is sent to the login screen.
 */
export function HomeWithTabsPage() {
  const colors = useAppColor();
  const status = useUserSessionStore((state) => state.status);
  const session = useUserSessionStore((state) => state.session);

  if (status === 'ready' && !session) {
    return <Redirect href={AppRoutes.login} />;
  }

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.primaryColor,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: { backgroundColor: colors.backgroundPrimary, borderTopColor: colors.divider },
        headerStyle: { backgroundColor: colors.backgroundPrimary },
        headerTintColor: colors.textPrimary,
        headerShadowVisible: false,
        headerRight: () => <SettingsButton />,
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarButtonTestID: 'tab_home',
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name={focused ? 'home' : 'home-outline'}
              size={size}
              color={focused ? colors.primaryColor : colors.textSecondary}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarButtonTestID: 'tab_explore',
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name={focused ? 'compass' : 'compass-outline'}
              size={size}
              color={focused ? colors.primaryColor : colors.textSecondary}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarButtonTestID: 'tab_profile',
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name={focused ? 'person' : 'person-outline'}
              size={size}
              color={focused ? colors.primaryColor : colors.textSecondary}
            />
          ),
        }}
      />
    </Tabs>
  );
}
