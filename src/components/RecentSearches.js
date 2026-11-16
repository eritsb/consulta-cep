import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, radius } from '../theme';

export default function RecentSearches({ items, onSelect }) {
  if (items.length === 0) return null;

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>Buscas recentes</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.list}>
        {items.map((item) => (
          <Pressable
            key={item.cep}
            onPress={() => onSelect(item.cep)}
            accessibilityRole="button"
            style={({ pressed }) => [styles.chip, pressed && styles.chipPressed]}
          >
            <Text style={styles.chipTitle}>{item.cep}</Text>
            <Text style={styles.chipSubtitle}>
              {item.localidade}
              {item.uf ? ` - ${item.uf}` : ''}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 10,
  },
  label: {
    color: colors.textMuted,
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  list: {
    gap: 10,
    paddingRight: 8,
  },
  chip: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 2,
  },
  chipPressed: {
    borderColor: colors.primary,
  },
  chipTitle: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  chipSubtitle: {
    color: colors.textMuted,
    fontSize: 12,
  },
});
