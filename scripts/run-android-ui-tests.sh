#!/usr/bin/env bash
# Runs the Android UI Automator journeys (sources in ui-tests/android) on one device or emulator,
# then pulls the screenshots into OUT.
#   scripts/run-android-ui-tests.sh          build the mock debug app, run the journeys
# Env: ANDROID_SERIAL (required when more than one device or emulator is connected),
#      OUT (screenshot folder, default ui-test-output/android-<time>).
# Needs the Metro server, which this script starts if it is not already running on port 8081.
set -euo pipefail
cd "$(dirname "$0")/.."

APP_ID=com.example.rnexpotemplate.dev
TEST_RUNNER="$APP_ID.test/androidx.test.runner.AndroidJUnitRunner"
OUT=${OUT:-ui-test-output/android-$(date +%Y%m%d-%H%M%S)}

# The UI tests are added by plugins/withUiTests.js. Regenerate android/ when they are missing.
if [[ ! -d android/app/src/androidTest ]]; then
  echo "Generating android/ with the UI tests (expo prebuild)"
  APP_VARIANT=mock npx expo prebuild --platform android --clean --no-install
fi
# Copy the latest test sources on every run, so edits in ui-tests/android are always built.
TEST_DIR=android/app/src/androidTest/java/com/example/rnexpotemplate/uitest
mkdir -p "$TEST_DIR"
cp ui-tests/android/*.kt "$TEST_DIR/"

# One target only: ANDROID_SERIAL, or the only connected device or emulator.
if [[ -z "${ANDROID_SERIAL:-}" ]]; then
  SERIALS=$(adb devices | awk 'NR > 1 && $2 == "device" { print $1 }')
  [[ $(echo "$SERIALS" | grep -c .) -eq 1 ]] || { echo "Set ANDROID_SERIAL (connected: ${SERIALS:-none})"; exit 1; }
  ANDROID_SERIAL=$SERIALS
fi
export ANDROID_SERIAL
echo "Device: $ANDROID_SERIAL"

if ! curl -s localhost:8081/status | grep -q running; then
  echo "Starting Metro"
  CI=1 APP_VARIANT=mock npx expo start --port 8081 > /tmp/rn-expo-template-metro.log 2>&1 &
  METRO_PID=$!
  trap 'kill $METRO_PID 2>/dev/null' EXIT
  for _ in $(seq 1 120); do
    curl -s localhost:8081/status | grep -q running && break
    kill -0 "$METRO_PID" 2>/dev/null || break
    sleep 1
  done
  curl -s localhost:8081/status | grep -q running || { echo "Metro did not start, see /tmp/rn-expo-template-metro.log"; exit 1; }
fi
# The app on the device reads the bundle from this machine's port 8081.
adb reverse tcp:8081 tcp:8081

ABI=$(adb shell getprop ro.product.cpu.abi | tr -d '\r')
(cd android && ./gradlew -q -PreactNativeArchitectures="$ABI" \
  :app:assembleDebug :app:assembleDebugAndroidTest)
adb install -r android/app/build/outputs/apk/debug/app-debug.apk > /dev/null
adb install -r android/app/build/outputs/apk/androidTest/debug/app-debug-androidTest.apk > /dev/null
adb shell rm -rf "/sdcard/Android/data/$APP_ID/files/ui-test"
# Start the run with no saved session. The tests sign out between themselves.
adb shell pm clear "$APP_ID" > /dev/null

mkdir -p "$OUT"
adb shell am instrument -w -r "$TEST_RUNNER" > "$OUT/instrument.txt"
cat "$OUT/instrument.txt"

adb pull "/sdcard/Android/data/$APP_ID/files/ui-test" "$OUT/screenshots" > /dev/null 2>&1 || true

if grep -q "^OK (" "$OUT/instrument.txt"; then
  echo "UI journeys passed. Screenshots: $OUT"
else
  echo "UI journeys failed. Details: $OUT/instrument.txt  Screenshots: $OUT"
  exit 1
fi
