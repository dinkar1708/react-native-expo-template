import axios from 'axios';
import { useState } from 'react';

import { ApiErrorHandler } from '@/data/remote/api/error/apiErrorHandler';
import { PrimaryButton } from '@/feature/shared/widgets/PrimaryButton';

import { SampleHeading, SampleLayout, SampleText } from '../SampleLayout';

interface Scenario {
  title: string;
  /** A URL that fails in a known way. `.invalid` never resolves (RFC 2606). */
  url: string;
  timeout: number;
}

const SCENARIOS: Scenario[] = [
  { title: 'No connection / unknown host', url: 'https://host.invalid/', timeout: 5000 },
  { title: 'Timeout (1 ms)', url: 'https://example.com/', timeout: 1 },
  { title: '404 Not Found', url: 'https://example.com/this-page-does-not-exist', timeout: 8000 },
];

export function NetworkErrorExample() {
  const [result, setResult] = useState('Tap a button to trigger an error.');

  async function run(scenario: Scenario) {
    setResult('Loading...');
    try {
      await axios.get(scenario.url, { timeout: scenario.timeout });
      setResult('Unexpected success');
    } catch (error) {
      // One place turns any axios error into a friendly ApiError.
      const apiError = ApiErrorHandler.handleError(error);
      setResult(`${apiError.type}: ${apiError.message}`);
    }
  }

  return (
    <SampleLayout intro="Network calls fail in different ways. The template converts every failure into one ApiError type, so screens only show a message and a retry button.">
      <SampleHeading>Trigger an error</SampleHeading>
      {SCENARIOS.map((scenario) => (
        <PrimaryButton key={scenario.title} title={scenario.title} onPress={() => run(scenario)} />
      ))}
      <SampleHeading>Result</SampleHeading>
      <SampleText testID="network_error_result">{result}</SampleText>
    </SampleLayout>
  );
}
