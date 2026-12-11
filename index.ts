// Order matters: the flavor entry point registers the app config and providers first,
// then Expo Router starts and renders the routes in src/app.
import './src/main/entry';
import 'expo-router/entry';
