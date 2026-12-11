#!/usr/bin/env ruby
# Adds the XCUITest bundle (sources in ui-tests/ios) to the Xcode project that `expo prebuild`
# generates, and makes a shared scheme that runs it. The project is generated, so this runs on
# every UI test run. It rebuilds the target from the current sources each time.
#
#   ruby ui-tests/ios/add_ui_test_target.rb
#
# Needs the `xcodeproj` gem, which CocoaPods already installs.
require 'xcodeproj'

REPO_ROOT = File.expand_path('../..', __dir__)
IOS_DIR = File.join(REPO_ROOT, 'ios')
SOURCES_DIR = File.join(REPO_ROOT, 'ui-tests', 'ios')

project_path = Dir.glob(File.join(IOS_DIR, '*.xcodeproj')).first
abort 'No Xcode project in ios/. Run: npx expo prebuild --platform ios' unless project_path

project = Xcodeproj::Project.open(project_path)
app = project.targets.find { |target| target.product_type == 'com.apple.product-type.application' }
abort 'No application target in the Xcode project' unless app

test_name = "#{app.name}UITests"
bundle_id = app.build_configurations.first.build_settings['PRODUCT_BUNDLE_IDENTIFIER']

# Start from a clean state so the target always matches the sources in ui-tests/ios.
project.targets.select { |target| target.name == test_name }.each(&:remove_from_project)
project.main_group.children.select { |group| group.display_name == test_name }.each(&:remove_from_project)

test_target = project.new_target(:ui_test_bundle, test_name, :ios, app.deployment_target)
test_target.add_dependency(app)
test_target.build_configurations.each do |config|
  config.build_settings['PRODUCT_NAME'] = test_name
  config.build_settings['TEST_TARGET_NAME'] = app.name
  config.build_settings['PRODUCT_BUNDLE_IDENTIFIER'] = "#{bundle_id}.uitests"
  config.build_settings['GENERATE_INFOPLIST_FILE'] = 'YES'
  config.build_settings['SWIFT_VERSION'] = '5.0'
  config.build_settings['CODE_SIGN_STYLE'] = 'Automatic'
end

# Group the Swift files under the test target's name, pointing at ui-tests/ios.
relative_sources = Pathname.new(SOURCES_DIR).relative_path_from(Pathname.new(IOS_DIR)).to_s
group = project.main_group.new_group(test_name, relative_sources)
Dir.glob(File.join(SOURCES_DIR, '*.swift')).sort.each do |file|
  reference = group.new_file(File.basename(file))
  test_target.add_file_references([reference])
end

# A shared scheme, so `xcodebuild -scheme` builds the app and runs the UI tests.
scheme = Xcodeproj::XCScheme.new
scheme.add_build_target(app)
scheme.add_test_target(test_target)
scheme.set_launch_target(app)
scheme.save_as(project_path, app.name, true)

project.save
puts "Added #{test_name} (#{Dir.glob(File.join(SOURCES_DIR, '*.swift')).size} Swift files) and scheme #{app.name}"
