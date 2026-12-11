import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { useAppColor } from '@/feature/shared/utils/styles/appColor';
import { PrimaryButton } from '@/feature/shared/widgets/PrimaryButton';

import { SampleHeading, SampleLayout, SampleText } from '../SampleLayout';

const NAMES = ['Ada', 'Grace', 'Linus'];

function Row({ name }: { name: string }) {
  const colors = useAppColor();
  // The typed text lives in the row. It moves with the row only when the key is stable.
  return (
    <View style={styles.row}>
      <SampleText>{name}</SampleText>
      <TextInput
        placeholder="type here"
        placeholderTextColor={colors.gray}
        style={[styles.input, { color: colors.textPrimary, borderColor: colors.divider }]}
      />
    </View>
  );
}

export function KeysExample() {
  const [names, setNames] = useState(NAMES);

  return (
    <SampleLayout intro="Keys tell React which item is which. Type in the boxes, then reverse the list. With the index as key the typed text stays in place. With a stable key it moves with its row.">
      <PrimaryButton
        title="Reverse list"
        onPress={() => setNames((value) => [...value].reverse())}
      />

      <SampleHeading>Wrong: key = index</SampleHeading>
      {names.map((name, index) => (
        <Row key={index} name={name} />
      ))}

      <SampleHeading>Right: key = stable id</SampleHeading>
      {names.map((name) => (
        <Row key={name} name={name} />
      ))}
    </SampleLayout>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  input: { flex: 1, borderWidth: 1, borderRadius: 8, paddingHorizontal: 12, minHeight: 40 },
});
