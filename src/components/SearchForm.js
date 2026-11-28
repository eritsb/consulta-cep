import { StyleSheet, View } from 'react-native';
import { Button, TextInput } from 'react-native-paper';
import { colors, spacing } from '../theme';

export default function SearchForm({ value, onChangeText, onSubmit, loading }) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.row}>
        <TextInput
          mode="outlined"
          label="Digite o CEP"
          value={value}
          onChangeText={onChangeText}
          onSubmitEditing={() => onSubmit(value)}
          placeholder="00000-000"
          keyboardType="number-pad"
          inputMode="numeric"
          autoCapitalize="none"
          autoCorrect={false}
          maxLength={9}
          returnKeyType="search"
          style={styles.input}
          outlineStyle={styles.inputOutline}
          activeOutlineColor={colors.primary}
          accessibilityLabel="Campo de CEP"
        />
        <Button
          mode="contained"
          onPress={() => onSubmit(value)}
          loading={loading}
          disabled={loading}
          style={styles.button}
          contentStyle={styles.buttonContent}
          labelStyle={styles.buttonLabel}
        >
          Buscar
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  input: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  inputOutline: {
    borderRadius: 16,
  },
  button: {
    borderRadius: 16,
  },
  buttonContent: {
    height: 56,
    paddingHorizontal: spacing.md,
  },
  buttonLabel: {
    fontSize: 15,
    fontWeight: '700',
  },
});
