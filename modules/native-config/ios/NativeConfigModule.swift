import ExpoModulesCore

/// Receives build-time configuration from JavaScript (see `src/core/native/nativeBridge.ts`).
/// This is the Expo module version of the MethodChannel handler in the Flutter template.
public final class NativeConfigModule: Module {
  public func definition() -> ModuleDefinition {
    Name("NativeConfig")

    // Passes the Google Maps API key to the native layer.
    AsyncFunction("initGoogleMaps") { (apiKey: String) -> String in
      let trimmed = apiKey.trimmingCharacters(in: .whitespacesAndNewlines)
      guard !trimmed.isEmpty else {
        throw EmptyApiKeyException()
      }

      // Keep the key in memory only. Never log it.
      NativeConfigStore.shared.googleMapsApiKey = trimmed

      // TODO: when you add the Google Maps SDK, initialize it here, for example:
      //   GMSServices.provideAPIKey(trimmed)
      return "stored"
    }
  }
}

/// In-memory holder for native configuration values.
final class NativeConfigStore: @unchecked Sendable {
  static let shared = NativeConfigStore()
  private let lock = NSLock()
  private var _googleMapsApiKey: String?

  var googleMapsApiKey: String? {
    get { lock.withLock { _googleMapsApiKey } }
    set { lock.withLock { _googleMapsApiKey = newValue } }
  }
}

internal final class EmptyApiKeyException: Exception {
  override var reason: String {
    "The API key must not be empty"
  }
}
