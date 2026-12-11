/**
 * A tiny dependency container. It plays the role Riverpod provider overrides play in the Flutter
 * template: the app registers default implementations, and each entry point (dev, mock, prod) can
 * override any of them before the first screen is shown.
 */

export interface Token<T> {
  readonly name: string;
  /** Phantom field: carries the type, never set at runtime. */
  readonly __type?: T;
}

export function createToken<T>(name: string): Token<T> {
  return { name };
}

export class Container {
  private defaults = new Map<Token<unknown>, () => unknown>();
  private overrides = new Map<Token<unknown>, () => unknown>();
  private instances = new Map<Token<unknown>, unknown>();

  /** Registers the default implementation for a token. */
  register<T>(token: Token<T>, factory: () => T): void {
    this.defaults.set(token, factory);
    this.instances.delete(token);
  }

  /** Replaces the implementation for a token (used by mock and test entry points). */
  override<T>(token: Token<T>, factory: () => T): void {
    this.overrides.set(token, factory);
    this.instances.delete(token);
  }

  /** Returns the shared instance for a token, creating it on first use. */
  resolve<T>(token: Token<T>): T {
    if (this.instances.has(token)) {
      return this.instances.get(token) as T;
    }
    const factory = this.overrides.get(token) ?? this.defaults.get(token);
    if (!factory) {
      throw new Error(`No provider registered for "${token.name}"`);
    }
    const instance = factory() as T;
    this.instances.set(token, instance);
    return instance;
  }

  /** Clears every registration. Used by tests and by `sharedMain`. */
  reset(): void {
    this.defaults.clear();
    this.overrides.clear();
    this.instances.clear();
  }
}

/** The app-wide container. */
export const container = new Container();
