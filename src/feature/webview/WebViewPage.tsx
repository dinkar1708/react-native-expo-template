import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { useRef, useState, type ComponentType, type Ref } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { WebView } from 'react-native-webview';
import type { WebViewSharedProps } from 'react-native-webview/lib/WebViewTypes';

import { useAppColor } from '@/feature/shared/utils/styles/appColor';
import { ErrorView } from '@/feature/shared/widgets/ErrorView';
import { SharedAppBar } from '@/feature/shared/widgets/SharedAppBar';

import { isAllowedWebUrl } from './isAllowedWebUrl';

interface WebViewHandle {
  reload(): void;
}

type TypedWebViewProps = WebViewSharedProps & {
  ref?: Ref<WebViewHandle>;
  /** Android only. */
  setSupportMultipleWindows?: boolean;
};

// The combined iOS + Android + Windows props type of react-native-webview collapses to `never`
// with strict TypeScript. This one cast gives it the shared props instead.
const TypedWebView = WebView as unknown as ComponentType<TypedWebViewProps>;

export function WebViewPage() {
  const { title, url } = useLocalSearchParams<{ title?: string; url?: string }>();
  const colors = useAppColor();
  const webViewRef = useRef<WebViewHandle>(null);
  const [progress, setProgress] = useState(0);
  const [failed, setFailed] = useState(false);

  const allowed = isAllowedWebUrl(url);

  return (
    <View style={[styles.container, { backgroundColor: colors.backgroundPrimary }]}>
      <SharedAppBar
        title={title ?? 'Web'}
        right={() => (
          <Pressable
            testID="webview_refresh"
            accessibilityRole="button"
            accessibilityLabel="Reload page"
            hitSlop={8}
            onPress={() => {
              setFailed(false);
              webViewRef.current?.reload();
            }}
          >
            <Ionicons name="refresh" size={24} color={colors.textPrimary} />
          </Pressable>
        )}
      />

      {progress > 0 && progress < 1 ? (
        <View
          style={[
            styles.progress,
            { width: `${progress * 100}%`, backgroundColor: colors.primaryColor },
          ]}
        />
      ) : null}

      {!allowed ? (
        <ErrorView error={new Error('This link cannot be opened.')} />
      ) : failed ? (
        <ErrorView
          error={new Error('The page could not be loaded.')}
          onRetry={() => {
            setFailed(false);
            webViewRef.current?.reload();
          }}
        />
      ) : (
        <TypedWebView
          ref={webViewRef}
          testID="webview"
          source={{ uri: url }}
          style={styles.webView}
          onLoadProgress={({ nativeEvent }) => setProgress(nativeEvent.progress)}
          onError={() => setFailed(true)}
          onHttpError={() => setFailed(true)}
          // Stay on http(s) pages while browsing inside the WebView.
          originWhitelist={['https://*', 'http://*']}
          setSupportMultipleWindows={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  webView: { flex: 1 },
  progress: { height: 3 },
});
