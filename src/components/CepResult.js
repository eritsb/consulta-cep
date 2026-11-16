import { StyleSheet, Text, View } from 'react-native';
import { colors, radius } from '../theme';

function Detail({ label, value }) {
  return (
    <View style={styles.detail}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue} numberOfLines={2}>
        {value || '—'}
      </Text>
    </View>
  );
}

export default function CepResult({ data }) {
  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.cep}>{data.cep}</Text>
        <View style={styles.ufBadge}>
          <Text style={styles.ufText}>{data.uf}</Text>
        </View>
      </View>

      <Text style={styles.street}>{data.logradouro || 'CEP sem logradouro'}</Text>
      <Text style={styles.city}>
        {data.bairro ? `${data.bairro} · ` : ''}
        {data.localidade}
        {data.uf ? ` - ${data.uf}` : ''}
      </Text>

      <View style={styles.divider} />

      <View style={styles.grid}>
        <Detail label="Complemento" value={data.complemento} />
        <Detail label="DDD" value={data.ddd} />
        <Detail label="Estado" value={data.estado} />
        <Detail label="Região" value={data.regiao} />
        <Detail label="Código IBGE" value={data.ibge} />
        <Detail label="Unidade" value={data.unidade} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: 20,
    gap: 6,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  cep: {
    color: colors.textMuted,
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  ufBadge: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  ufText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  street: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '800',
    lineHeight: 28,
  },
  city: {
    color: colors.textMuted,
    fontSize: 15,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 12,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 14,
  },
  detail: {
    width: '50%',
    paddingRight: 12,
  },
  detailLabel: {
    color: colors.textMuted,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    marginBottom: 3,
  },
  detailValue: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '600',
  },
});
