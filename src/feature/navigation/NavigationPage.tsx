import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

import { useAppColor } from '@/feature/shared/utils/styles/appColor';

/**
 * Nested navigation example: a tab navigator inside a pushed screen.
 * It is the Expo Router version of the nested router in the Flutter template.
 */
export function NavigationPage() {
  const colors = useAppColor();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.primaryColor,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: { backgroundColor: colors.backgroundPrimary, borderTopColor: colors.divider },
        // The title is shown by the stack header of the parent screen.
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="child1"
        options={{
          title: 'Child 1',
          tabBarButtonTestID: 'navigation_tab_child1',
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name="layers-outline"
              size={size}
              color={focused ? colors.primaryColor : colors.textSecondary}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="child2"
        options={{
          title: 'Child 2',
          tabBarButtonTestID: 'navigation_tab_child2',
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name="copy-outline"
              size={size}
              color={focused ? colors.primaryColor : colors.textSecondary}
            />
          ),
        }}
      />
    </Tabs>
  );
}
