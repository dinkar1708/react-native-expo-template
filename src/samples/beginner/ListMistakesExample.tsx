import { FlatList, ScrollView, StyleSheet, View } from 'react-native';

import { useAppColor } from '@/feature/shared/utils/styles/appColor';

import { SampleHeading, SampleLayout, SampleText } from '../SampleLayout';

const ITEMS = Array.from({ length: 1000 }, (_, index) => ({
  id: String(index),
  label: `Item ${index}`,
}));

function Item({ label }: { label: string }) {
  const colors = useAppColor();
  return (
    <View style={[styles.item, { borderBottomColor: colors.divider }]}>
      <SampleText>{label}</SampleText>
    </View>
  );
}

export function ListMistakesExample() {
  const colors = useAppColor();

  return (
    <SampleLayout
      intro="Two common list mistakes. ScrollView builds every child at once, which is slow for long lists. FlatList builds only the rows near the screen. Also never put a FlatList inside a ScrollView that scrolls the same way."
      scroll={false}
    >
      <SampleHeading>Wrong: ScrollView + map (1000 views at once)</SampleHeading>
      <View style={[styles.box, { borderColor: colors.divider }]}>
        <ScrollView nestedScrollEnabled>
          {ITEMS.slice(0, 200).map((item) => (
            <Item key={item.id} label={item.label} />
          ))}
        </ScrollView>
      </View>

      <SampleHeading>Right: FlatList (renders what is visible)</SampleHeading>
      <View style={[styles.box, { borderColor: colors.divider }]}>
        <FlatList
          data={ITEMS}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <Item label={item.label} />}
          initialNumToRender={10}
          windowSize={5}
        />
      </View>
    </SampleLayout>
  );
}

const styles = StyleSheet.create({
  box: { height: 180, borderWidth: 1, borderRadius: 8, overflow: 'hidden' },
  item: { padding: 12, borderBottomWidth: StyleSheet.hairlineWidth },
});
