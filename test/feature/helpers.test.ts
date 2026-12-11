import { buildVersionString } from '@/feature/home/ProfilePage';
import { isAllowedWebUrl } from '@/feature/webview/isAllowedWebUrl';

describe('buildVersionString', () => {
  it('shows the build number only in dev', () => {
    expect(buildVersionString('dev', '1.2.3', '45')).toBe('Version 1.2.3 (45)');
    expect(buildVersionString('prod', '1.2.3', '45')).toBe('Version 1.2.3');
  });

  it('handles a missing version', () => {
    expect(buildVersionString('prod', null, null)).toBe('Loading version...');
  });
});

describe('isAllowedWebUrl', () => {
  it.each(['https://example.com', 'http://example.com/path?x=1'])('allows %s', (url) => {
    expect(isAllowedWebUrl(url)).toBe(true);
  });

  it.each([undefined, '', 'not a url', 'javascript:alert(1)', 'file:///etc/passwd', 'intent://x'])(
    'rejects %p',
    (url) => {
      expect(isAllowedWebUrl(url)).toBe(false);
    },
  );
});
