import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, Chip, Text } from 'react-native-paper';
import { colors, spacing } from '../theme';

export default function RecentSearches({ items, onSelect, onSeeAll }) {
  if (items.length === 0) return null;

  return (
    <View style={styles.wrapper}>
      <View style={styles.header}>
        <Text variant="labelLarge" style={styles.label}>
          Buscas recentes
        </Text>
        <Button compact mode="text" onPress={onSeeAll} textColor={colors.primary}>
          Ver todas
        </Button>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
      >
        {items.map((item) => (
          <Chip
            key={item.cep}
            mode="outlined"
            onPress={() => onSelect(item.cep)}
            style={styles.chip}
            textStyle={styles.chipText}
          >
            {item.cep} · {item.localidade}
          </Chip>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.xs,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
    color: colors.textMuted,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  list: {
    gap: spacing.sm,
    paddingRight: spacing.md,
  },
  chip: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
  },
  chipText: {
    color: colors.text,
    fontSize: 13,
  },
});
