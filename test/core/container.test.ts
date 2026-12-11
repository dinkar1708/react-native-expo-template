import { Container, createToken } from '@/core/di/container';

describe('Container', () => {
  const greeting = createToken<string>('greeting');

  it('resolves the registered default', () => {
    const container = new Container();
    container.register(greeting, () => 'hello');
    expect(container.resolve(greeting)).toBe('hello');
  });

  it('creates the instance once', () => {
    const container = new Container();
    const factory = jest.fn(() => ({}));
    const token = createToken<object>('object');
    container.register(token, factory);
    expect(container.resolve(token)).toBe(container.resolve(token));
    expect(factory).toHaveBeenCalledTimes(1);
  });

  it('prefers an override over the default', () => {
    const container = new Container();
    container.register(greeting, () => 'hello');
    container.override(greeting, () => 'mock');
    expect(container.resolve(greeting)).toBe('mock');
  });

  it('an override replaces an instance that was already created', () => {
    const container = new Container();
    container.register(greeting, () => 'hello');
    expect(container.resolve(greeting)).toBe('hello');
    container.override(greeting, () => 'mock');
    expect(container.resolve(greeting)).toBe('mock');
  });

  it('throws a clear error for an unknown token', () => {
    expect(() => new Container().resolve(greeting)).toThrow(
      'No provider registered for "greeting"',
    );
  });

  it('reset clears everything', () => {
    const container = new Container();
    container.register(greeting, () => 'hello');
    container.reset();
    expect(() => container.resolve(greeting)).toThrow();
  });
});
