import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, TextInput } from 'react-native';

import { useAppColor } from '@/feature/shared/utils/styles/appColor';
import { PrimaryButton } from '@/feature/shared/widgets/PrimaryButton';

import { SampleLayout, SampleText } from '../SampleLayout';

export function KeyboardHandlingExample() {
  const colors = useAppColor();

  return (
    <KeyboardAvoidingView
      style={styles.fill}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <SampleLayout
        intro="Keep inputs visible when the keyboard opens: wrap the screen in KeyboardAvoidingView (iOS), make the content scrollable, and set keyboardShouldPersistTaps so a button still works with one tap."
        scroll={false}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="interactive"
          contentContainerStyle={styles.form}
        >
          {['First name', 'Last name', 'Email', 'City', 'Country', 'Notes'].map((label) => (
            <TextInput
              key={label}
              placeholder={label}
              placeholderTextColor={colors.gray}
              style={[styles.input, { color: colors.textPrimary, borderColor: colors.divider }]}
            />
          ))}
          <SampleText>The button below works with one tap while the keyboard is open.</SampleText>
          <PrimaryButton title="Submit" onPress={() => console.log('submitted')} />
        </ScrollView>
      </SampleLayout>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  form: { gap: 12, paddingBottom: 48 },
  input: { borderWidth: 1, borderRadius: 8, paddingHorizontal: 12, minHeight: 44 },
});
