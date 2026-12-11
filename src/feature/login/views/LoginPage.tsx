import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useLogin } from '@/feature/login/providers/useLogin';
import { AppRoutes } from '@/feature/shared/navigation/appRoutes';
import { useUserSessionStore, type LoginMethod } from '@/feature/shared/providers/userSessionStore';
import { useAppColor } from '@/feature/shared/utils/styles/appColor';
import { AppTextStyle } from '@/feature/shared/utils/styles/appTextStyle';
import { showSnackBar } from '@/feature/shared/utils/uiUtils';
import { CommonTextField } from '@/feature/shared/widgets/CommonTextField';
import { PrimaryButton } from '@/feature/shared/widgets/PrimaryButton';

// A valid GitHub user, so the repository list works out of the box.
const DEFAULT_USERNAME = 'dinkar1708';

function emailFor(username: string, domain: string): string {
  return `${username.toLowerCase().replace(/ /g, '')}@${domain}`;
}

export function LoginPage() {
  const colors = useAppColor();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const login = useLogin();
  const sessionLogin = useUserSessionStore((state) => state.login);

  const [userName, setUserName] = useState(DEFAULT_USERNAME);
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const goHome = () => router.replace(AppRoutes.homeWithTabs);

  async function handleLogin() {
    if (userName.trim().length === 0) {
      showSnackBar('Please enter a username', { type: 'error' });
      return;
    }
    setErrorMessage(null);

    try {
      // Loading, success and error are tracked by the mutation.
      const response = await login.mutateAsync({ userName, password });
      await sessionLogin({
        username: response.userName,
        email: emailFor(response.userName, 'example.com'),
        loginMethod: 'email',
        token: response.token,
        refreshToken: response.refreshToken,
      });
      showSnackBar(`Welcome ${response.userName}!`, { type: 'success' });
      goHome();
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      setErrorMessage(message);
      showSnackBar(`Login failed: ${message}`, { type: 'error' });
    }
  }

  // The social and guest flows are demos. Replace them with real providers.
  async function handleSocialLogin(method: Exclude<LoginMethod, 'email'>, domain: string) {
    // TODO: Google: add expo-auth-session / Google Sign-In and exchange the token with your backend.
    // TODO: Apple: add expo-apple-authentication and the Sign in with Apple capability.
    // TODO: Guest: track guest sessions and analytics.
    const username = userName.length > 0 ? userName : DEFAULT_USERNAME;
    await sessionLogin({ username, email: emailFor(username, domain), loginMethod: method });
    showSnackBar(`Welcome ${username}!`, { type: 'success' });
    goHome();
  }

  async function handleContactSupport() {
    const url = 'mailto:support@example.com?subject=Login%20Support%20Request';
    if (await Linking.canOpenURL(url)) {
      await Linking.openURL(url);
    } else {
      showSnackBar('Could not launch email app', { type: 'error' });
    }
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.backgroundPrimary }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + 32, paddingBottom: insets.bottom + 24 },
        ]}
      >
        <View style={styles.header}>
          <View style={[styles.logo, { backgroundColor: colors.primaryColor + '1A' }]}>
            <Ionicons name="lock-closed-outline" size={40} color={colors.primaryColor} />
          </View>
          <Text style={[AppTextStyle.headlineSmall, { color: colors.textPrimary }]}>
            Welcome Back!
          </Text>
          <Text style={[AppTextStyle.bodyMedium, { color: colors.textSecondary }]}>
            Sign in to continue
          </Text>
        </View>

        <View style={[styles.notice, { backgroundColor: colors.accentColor + '1A' }]}>
          <Ionicons name="information-circle-outline" size={20} color={colors.accentColor} />
          <Text style={[AppTextStyle.bodySmall, styles.noticeText, { color: colors.textPrimary }]}>
            Demo login. Any username works. The username is used to load GitHub repositories.
          </Text>
        </View>

        {errorMessage ? (
          <View
            style={[styles.notice, { backgroundColor: colors.errorColor + '1A' }]}
            testID="login_error"
          >
            <Ionicons name="alert-circle-outline" size={20} color={colors.errorColor} />
            <Text style={[AppTextStyle.bodySmall, styles.noticeText, { color: colors.errorColor }]}>
              {errorMessage}
            </Text>
            <Pressable
              accessibilityLabel="Dismiss error"
              onPress={() => setErrorMessage(null)}
              hitSlop={8}
            >
              <Ionicons name="close" size={20} color={colors.errorColor} />
            </Pressable>
          </View>
        ) : null}

        <View style={styles.form}>
          <CommonTextField
            testID="login_username"
            label="Username"
            placeholder="Enter username"
            prefixIcon="person-outline"
            value={userName}
            onChangeText={setUserName}
            autoCapitalize="none"
            autoCorrect={false}
          />
          <CommonTextField
            testID="login_password"
            label="Password"
            placeholder="Enter password"
            prefixIcon="lock-closed-outline"
            passwordToggle
            value={password}
            onChangeText={setPassword}
            autoCapitalize="none"
            onSubmitEditing={handleLogin}
          />
          <PrimaryButton
            testID="login_submit"
            title="Sign In"
            loading={login.isPending}
            onPress={handleLogin}
          />
        </View>

        <View style={styles.divider}>
          <View style={[styles.line, { backgroundColor: colors.divider }]} />
          <Text style={[AppTextStyle.bodySmall, { color: colors.textSecondary }]}>OR</Text>
          <View style={[styles.line, { backgroundColor: colors.divider }]} />
        </View>

        <View style={styles.form}>
          <PrimaryButton
            testID="login_google"
            variant="outlined"
            icon="logo-google"
            title="Continue with Google"
            onPress={() => handleSocialLogin('google', 'gmail.com')}
          />
          <PrimaryButton
            testID="login_apple"
            variant="outlined"
            icon="logo-apple"
            title="Continue with Apple"
            onPress={() => handleSocialLogin('apple', 'icloud.com')}
          />
          <PrimaryButton
            testID="login_guest"
            variant="outlined"
            icon="person-outline"
            title="Continue as Guest"
            onPress={() => handleSocialLogin('guest', 'example.com')}
          />
        </View>

        <View style={styles.footer}>
          <Pressable
            accessibilityRole="button"
            onPress={() => showSnackBar('Password reset is not implemented')}
          >
            <Text style={[AppTextStyle.labelLarge, { color: colors.primaryColor }]}>
              Forgot Password?
            </Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={handleContactSupport}
            style={styles.support}
          >
            <Ionicons name="mail-outline" size={18} color={colors.textSecondary} />
            <Text style={[AppTextStyle.labelLarge, { color: colors.textSecondary }]}>
              Contact Support
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 24, gap: 20 },
  header: { alignItems: 'center', gap: 8, marginBottom: 8 },
  logo: { padding: 20, borderRadius: 999, marginBottom: 8 },
  notice: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12, borderRadius: 12 },
  noticeText: { flex: 1 },
  form: { gap: 14 },
  divider: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  line: { flex: 1, height: StyleSheet.hairlineWidth },
  footer: { alignItems: 'center', gap: 12 },
  support: { flexDirection: 'row', alignItems: 'center', gap: 6 },
});
