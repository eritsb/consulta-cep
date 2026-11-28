import { StyleSheet, View } from 'react-native';
import { Card, Chip, Divider, Text } from 'react-native-paper';
import { colors, spacing } from '../theme';

function Detail({ label, value }) {
  return (
    <View style={styles.detail}>
      <Text variant="labelSmall" style={styles.detailLabel}>
        {label}
      </Text>
      <Text variant="bodyMedium" style={styles.detailValue} numberOfLines={2}>
        {value || '—'}
      </Text>
    </View>
  );
}

export default function CepResult({ data }) {
  return (
    <Card mode="contained" style={styles.card}>
      <Card.Content style={styles.content}>
        <View style={styles.headerRow}>
          <Text variant="labelLarge" style={styles.cep}>
            {data.cep}
          </Text>
          <Chip compact style={styles.ufChip} textStyle={styles.ufText}>
            {data.uf}
          </Chip>
        </View>

        <Text variant="headlineSmall" style={styles.street}>
          {data.logradouro || 'CEP sem logradouro'}
        </Text>
        <Text variant="bodyMedium" style={styles.city}>
          {data.bairro ? `${data.bairro} · ` : ''}
          {data.localidade}
          {data.uf ? ` - ${data.uf}` : ''}
        </Text>

        <Divider style={styles.divider} />

        <View style={styles.grid}>
          <Detail label="Complemento" value={data.complemento} />
          <Detail label="DDD" value={data.ddd} />
          <Detail label="Estado" value={data.estado} />
          <Detail label="Região" value={data.regiao} />
          <Detail label="Código IBGE" value={data.ibge} />
          <Detail label="Unidade" value={data.unidade} />
        </View>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 24,
  },
  content: {
    gap: spacing.xs,
    padding: spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  cep: {
    color: colors.textMuted,
    letterSpacing: 1.2,
  },
  ufChip: {
    backgroundColor: colors.surfaceAlt,
  },
  ufText: {
    color: colors.primary,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  street: {
    color: colors.text,
    fontWeight: '800',
  },
  city: {
    color: colors.textMuted,
  },
  divider: {
    marginVertical: spacing.md,
    backgroundColor: colors.border,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: spacing.md,
  },
  detail: {
    width: '50%',
    paddingRight: spacing.sm,
  },
  detailLabel: {
    color: colors.textMuted,
    letterSpacing: 0.6,
    marginBottom: 2,
    textTransform: 'uppercase',
  },
  detailValue: {
    color: colors.text,
    fontWeight: '600',
  },
});
