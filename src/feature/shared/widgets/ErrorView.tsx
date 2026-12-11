import { Ionicons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { ApiError } from '@/data/remote/api/error/apiError';
import { ApiErrorHandler } from '@/data/remote/api/error/apiErrorHandler';
import { useAppColor } from '@/feature/shared/utils/styles/appColor';
import { AppTextStyle } from '@/feature/shared/utils/styles/appTextStyle';

import { PrimaryButton } from './PrimaryButton';

type IconName = ComponentProps<typeof Ionicons>['name'];

interface ErrorInfo {
  icon: IconName;
  title: string;
  message: string;
}

function errorInfoFor(error: unknown): ErrorInfo {
  const apiError = error instanceof ApiError ? error : ApiErrorHandler.handleError(error);
  const message = apiError.userMessage;
  switch (apiError.type) {
    case 'network':
      return { icon: 'wifi-outline', title: 'No Connection', message };
    case 'timeout':
      return { icon: 'time-outline', title: 'Request Timeout', message };
    case 'server':
      return { icon: 'server-outline', title: 'Server Error', message };
    case 'unauthorized':
      return { icon: 'lock-closed-outline', title: 'Session Expired', message };
    case 'forbidden':
      return { icon: 'hand-left-outline', title: 'Access Denied', message };
    case 'notFound':
      return { icon: 'search-outline', title: 'Not Found', message };
    default:
      return { icon: 'alert-circle-outline', title: 'Something Went Wrong', message };
  }
}

interface ErrorViewProps {
  error: unknown;
  onRetry?: () => void;
}

/** Shows an error in a user-friendly way, with an optional retry button. */
export function ErrorView({ error, onRetry }: ErrorViewProps) {
  const colors = useAppColor();
  const info = errorInfoFor(error);

  return (
    <View style={styles.container} testID="error_view">
      <View style={[styles.iconCircle, { backgroundColor: colors.errorColor + '1A' }]}>
        <Ionicons name={info.icon} size={48} color={colors.errorColor} />
      </View>
      <Text style={[AppTextStyle.titleLarge, styles.centered, { color: colors.textPrimary }]}>
        {info.title}
      </Text>
      <Text style={[AppTextStyle.bodyMedium, styles.centered, { color: colors.textSecondary }]}>
        {info.message}
      </Text>
      {onRetry ? (
        <View style={styles.retry}>
          <PrimaryButton
            title="Try Again"
            icon="refresh"
            onPress={onRetry}
            testID="error_view_retry"
          />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 12 },
  iconCircle: { padding: 16, borderRadius: 999, marginBottom: 12 },
  centered: { textAlign: 'center' },
  retry: { marginTop: 12, alignSelf: 'stretch' },
});
