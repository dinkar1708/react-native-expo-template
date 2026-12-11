/**
 * Config plugin that adds the Android UI Automator tests (sources in ui-tests/android) to the
 * generated project. `expo prebuild` regenerates android/, so the tests are added here instead of
 * being edited by hand. It only runs for the dev and mock variants (see app.config.ts), so the
 * release build never gets the test code.
 */
const fs = require('fs');
const path = require('path');
const { withAppBuildGradle, withDangerousMod } = require('@expo/config-plugins');

const SOURCE_DIR = path.join(__dirname, '..', 'ui-tests', 'android');
const TEST_SOURCE_SEGMENTS = ['com', 'example', 'rnexpotemplate', 'uitest'];

const TEST_DEPENDENCIES = [
  'androidx.test.ext:junit:1.2.1',
  'androidx.test:runner:1.6.2',
  'androidx.test:rules:1.6.1',
  'androidx.test.uiautomator:uiautomator:2.3.0',
];

function addTestConfigToGradle(contents) {
  let gradle = contents;

  if (!gradle.includes('testInstrumentationRunner')) {
    gradle = gradle.replace(
      /^(\s*)defaultConfig \{\n/m,
      (match, indent) =>
        `${match}${indent}    testInstrumentationRunner "androidx.test.runner.AndroidJUnitRunner"\n`,
    );
  }

  if (!gradle.includes('androidx.test.uiautomator')) {
    const lines = TEST_DEPENDENCIES.map((dep) => `    androidTestImplementation "${dep}"\n`).join(
      '',
    );
    gradle = gradle.replace(/^dependencies \{\n/m, (match) => `${match}${lines}`);
  }

  return gradle;
}

function copyTestSources(platformProjectRoot) {
  const destination = path.join(
    platformProjectRoot,
    'app',
    'src',
    'androidTest',
    'java',
    ...TEST_SOURCE_SEGMENTS,
  );
  fs.mkdirSync(destination, { recursive: true });

  for (const file of fs.readdirSync(SOURCE_DIR)) {
    if (file.endsWith('.kt')) {
      fs.copyFileSync(path.join(SOURCE_DIR, file), path.join(destination, file));
    }
  }
}

module.exports = function withAndroidUiTests(config) {
  config = withAppBuildGradle(config, (modConfig) => {
    modConfig.modResults.contents = addTestConfigToGradle(modConfig.modResults.contents);
    return modConfig;
  });

  config = withDangerousMod(config, [
    'android',
    (modConfig) => {
      copyTestSources(modConfig.modRequest.platformProjectRoot);
      return modConfig;
    },
  ]);

  return config;
};
