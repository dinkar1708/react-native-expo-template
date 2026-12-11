import { Ionicons } from '@expo/vector-icons';
import { forwardRef, useState, type ComponentProps, type ComponentRef } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';

import { useAppColor } from '@/feature/shared/utils/styles/appColor';
import { AppTextStyle } from '@/feature/shared/utils/styles/appTextStyle';

type IconName = ComponentProps<typeof Ionicons>['name'];

interface CommonTextFieldProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  prefixIcon?: IconName;
  /** Adds a show/hide button. Use together with `secureTextEntry`. */
  passwordToggle?: boolean;
  /** Validation message shown under the field. */
  errorText?: string | null;
}

/** A labeled text input with an optional leading icon, password toggle and error text. */
export const CommonTextField = forwardRef<ComponentRef<typeof TextInput>, CommonTextFieldProps>(
  function CommonTextField(
    { label, prefixIcon, passwordToggle, errorText, secureTextEntry, multiline, ...inputProps },
    ref,
  ) {
    const colors = useAppColor();
    const [hidden, setHidden] = useState(true);
    const obscure = passwordToggle ? hidden : secureTextEntry;

    return (
      <View style={styles.container}>
        {label ? (
          <Text style={[AppTextStyle.labelLarge, { color: colors.textPrimary }]}>{label}</Text>
        ) : null}
        <View
          style={[
            styles.field,
            {
              backgroundColor: colors.backgroundSecondary,
              borderColor: errorText ? colors.errorColor : colors.divider,
              alignItems: multiline ? 'flex-start' : 'center',
            },
          ]}
        >
          {prefixIcon ? (
            <Ionicons
              name={prefixIcon}
              size={20}
              color={colors.textSecondary}
              style={styles.prefix}
            />
          ) : null}
          <TextInput
            ref={ref}
            placeholderTextColor={colors.gray}
            style={[
              AppTextStyle.bodyMedium,
              styles.input,
              { color: colors.textPrimary, minHeight: multiline ? 88 : 48 },
            ]}
            secureTextEntry={obscure}
            multiline={multiline}
            textAlignVertical={multiline ? 'top' : 'center'}
            {...inputProps}
          />
          {passwordToggle ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={hidden ? 'Show password' : 'Hide password'}
              onPress={() => setHidden((value) => !value)}
              hitSlop={8}
              style={styles.suffix}
            >
              <Ionicons
                name={hidden ? 'eye-off-outline' : 'eye-outline'}
                size={20}
                color={colors.textSecondary}
              />
            </Pressable>
          ) : null}
        </View>
        {errorText ? (
          <Text style={[AppTextStyle.bodySmall, { color: colors.errorColor }]}>{errorText}</Text>
        ) : null}
      </View>
    );
  },
);

const styles = StyleSheet.create({
  container: { gap: 6 },
  field: {
    flexDirection: 'row',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
  },
  prefix: { marginRight: 8, marginTop: 14 },
  input: { flex: 1, paddingVertical: 8 },
  suffix: { marginLeft: 8, padding: 4 },
});
