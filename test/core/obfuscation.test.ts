import { parseAppVariant, parseEnv } from '@/core/config/env';
import {
  deobfuscate,
  deobfuscateRecord,
  obfuscate,
  obfuscateRecord,
} from '@/core/config/obfuscation';

const KEY = '0a1b2c3d4e5f60718293a4b5c6d7e8f9';

describe('obfuscation', () => {
  it('round-trips plain text', () => {
    const text = 'https://api.example.com/v1?key=abc123';
    expect(deobfuscate(obfuscate(text, KEY), KEY)).toBe(text);
  });

  it('round-trips unicode text', () => {
    const text = 'こんにちは — café ✓';
    expect(deobfuscate(obfuscate(text, KEY), KEY)).toBe(text);
  });

  it('does not leave the plain text in the output', () => {
    const text = 'super-secret-value';
    expect(obfuscate(text, KEY)).not.toContain(text);
  });

  it('gives different output for a different key', () => {
    expect(obfuscate('value', KEY)).not.toBe(obfuscate('value', 'ffffffffffffffff'));
  });

  it('rejects an empty key', () => {
    expect(() => obfuscate('value', '')).toThrow('non-empty hex string');
  });

  it('round-trips a record', () => {
    const record = { API_BASE_URL: 'https://api.example.com', API_KEY: 'k' };
    expect(deobfuscateRecord(obfuscateRecord(record, KEY))).toEqual(record);
  });
});

describe('parseEnv', () => {
  it('decodes the values that app.config.ts stored in extra', () => {
    const extra = {
      env: obfuscateRecord(
        {
          API_BASE_URL: 'https://api.example.com',
          API_KEY: 'key',
          ENVIRONMENT: 'dev',
          GOOGLE_MAPS_API_KEY: 'maps',
        },
        KEY,
      ),
    };
    expect(parseEnv(extra)).toEqual({
      apiBaseUrl: 'https://api.example.com',
      apiKey: 'key',
      environment: 'dev',
      googleMapsApiKey: 'maps',
    });
  });

  it('throws a helpful error when the env is missing', () => {
    expect(() => parseEnv({})).toThrow('Environment values are missing');
    expect(() => parseEnv(undefined)).toThrow('Environment values are missing');
  });
});

describe('parseAppVariant', () => {
  it('reads dev, mock and prod, and defaults to dev', () => {
    expect(parseAppVariant({ appVariant: 'prod' })).toBe('prod');
    expect(parseAppVariant({ appVariant: 'mock' })).toBe('mock');
    expect(parseAppVariant({ appVariant: 'other' })).toBe('dev');
    expect(parseAppVariant(undefined)).toBe('dev');
  });
});
