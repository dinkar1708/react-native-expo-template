import { useState } from 'react';

import { NativeBridge } from '@/core/native/nativeBridge';
import { getAppConfig } from '@/feature/shared/app_flavour/appConfig';
import { PrimaryButton } from '@/feature/shared/widgets/PrimaryButton';

import { SampleHeading, SampleLayout, SampleText } from '../SampleLayout';

export function NativeModuleExample() {
  const [result, setResult] = useState('Not called yet.');

  async function call() {
    setResult('Calling the native module...');
    try {
      const available = NativeBridge.isAvailable();
      if (!available) {
        setResult(
          'The NativeConfig module is not in this build (for example Expo Go). Use a development build.',
        );
        return;
      }
      await NativeBridge.initializeGoogleMaps(getAppConfig().googleMapsApiKey);
      setResult('Native call finished. The key was passed to native code and is not shown here.');
    } catch (error) {
      setResult(`Native call failed: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  return (
    <SampleLayout intro="Calling native code from JavaScript through a local Expo module. This is the counterpart of the Flutter MethodChannel NativeBridge. The module is optional, so the app still runs when it is missing.">
      <SampleHeading>How it works</SampleHeading>
      <SampleText>
        1. modules/native-config has the Swift and Kotlin code.{'\n'}
        2. src/core/native/nativeBridge.ts looks the module up with requireOptionalNativeModule.
        {'\n'}
        3. The app calls NativeBridge, never the module directly.
      </SampleText>
      <PrimaryButton title="Call native module" onPress={call} testID="native_module_call" />
      <SampleText testID="native_module_result">{result}</SampleText>
    </SampleLayout>
  );
}
