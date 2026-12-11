import { useRouter } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';

import { Validators } from '@/core/utils/validators';
import { useUserSessionStore } from '@/feature/shared/providers/userSessionStore';
import { useAppColor } from '@/feature/shared/utils/styles/appColor';
import { showSnackBar } from '@/feature/shared/utils/uiUtils';
import { CommonTextField } from '@/feature/shared/widgets/CommonTextField';
import { PrimaryButton } from '@/feature/shared/widgets/PrimaryButton';
import { SharedAppBar } from '@/feature/shared/widgets/SharedAppBar';

interface FormErrors {
  name?: string | null;
  email?: string | null;
  phone?: string | null;
}

export function EditProfilePage() {
  const colors = useAppColor();
  const router = useRouter();
  const session = useUserSessionStore((state) => state.session);
  const updateProfile = useUserSessionStore((state) => state.updateProfile);

  const [name, setName] = useState(session?.username ?? 'Guest User');
  const [email, setEmail] = useState(session?.email ?? 'guest@example.com');
  const [phone, setPhone] = useState('');
  const [bio, setBio] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});

  function validate(): boolean {
    const next: FormErrors = {
      name: Validators.validateRequired(name, 'Name'),
      email: Validators.validateEmail(email),
      // Phone is optional, but must be valid when entered.
      phone: phone.length > 0 ? Validators.validatePhoneNumber(phone) : null,
    };
    setErrors(next);
    return Object.values(next).every((error) => error == null);
  }

  async function saveProfile() {
    if (!validate()) return;
    // TODO: save the name, phone and bio to your backend. The email is kept in the local session.
    await updateProfile({ email });
    showSnackBar('Profile updated successfully', { type: 'success' });
    router.back();
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.backgroundPrimary }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <SharedAppBar title="Edit Profile" />
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content}>
        <CommonTextField
          testID="edit_profile_name"
          label="Full Name"
          placeholder="Enter your full name"
          prefixIcon="person-outline"
          value={name}
          onChangeText={setName}
          errorText={errors.name}
        />
        <CommonTextField
          testID="edit_profile_email"
          label="Email"
          placeholder="Enter your email"
          prefixIcon="mail-outline"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
          errorText={errors.email}
        />
        <CommonTextField
          testID="edit_profile_phone"
          label="Phone"
          placeholder="Enter your phone number"
          prefixIcon="call-outline"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
          errorText={errors.phone}
        />
        <CommonTextField
          testID="edit_profile_bio"
          label="Bio"
          placeholder="Tell us about yourself"
          prefixIcon="information-circle-outline"
          multiline
          value={bio}
          onChangeText={setBio}
        />
        <View style={styles.button}>
          <PrimaryButton
            testID="edit_profile_save"
            icon="save-outline"
            title="Save Changes"
            onPress={saveProfile}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, gap: 16 },
  button: { marginTop: 8 },
});
