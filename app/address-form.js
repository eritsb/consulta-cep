import { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { Appbar, Button, Text, TextInput } from 'react-native-paper';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { createAddress, getAddress, updateAddress } from '../src/api/addresses';
import { fetchCep, formatCep, onlyDigits } from '../src/api/cep';
import { colors, spacing } from '../src/theme';

const empty = {
  apelido: '', cep: '', logradouro: '', bairro: '',
  localidade: '', uf: '', complemento: '', observacao: '',
};

export default function AddressFormScreen() {
  const params = useLocalSearchParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const editing = !!id;
  const pick = (key) => (Array.isArray(params[key]) ? params[key][0] : params[key]) || '';
  const [form, setForm] = useState({
    ...empty,
    cep: pick('cep'),
    logradouro: pick('logradouro'),
    bairro: pick('bairro'),
    localidade: pick('localidade'),
    uf: pick('uf'),
    complemento: pick('complemento'),
  });
  const [loading, setLoading] = useState(false);
  const [loadingCep, setLoadingCep] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!editing) return;
    setLoading(true);
    getAddress(id)
      .then((data) => setForm({ ...empty, ...data }))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [editing, id]);

  const set = (key) => (value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleCepLookup = async () => {
    const digits = onlyDigits(form.cep);
    if (digits.length !== 8) return setError('Digite um CEP com 8 dígitos.');
    setLoadingCep(true);
    setError('');
    try {
      const data = await fetchCep(digits);
      setForm((prev) => ({
        ...prev,
        cep: data.cep || formatCep(digits),
        logradouro: data.logradouro || prev.logradouro,
        bairro: data.bairro || prev.bairro,
        localidade: data.localidade || prev.localidade,
        uf: data.uf || prev.uf,
        complemento: data.complemento || prev.complemento,
      }));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingCep(false);
    }
  };

  const handleSave = async () => {
    setLoading(true);
    setError('');
    try {
      if (editing) await updateAddress(id, form);
      else await createAddress(form);
      router.back();
    } catch (err) {
      setError(err.message || 'Não foi possível salvar.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.screen} edges={['bottom']}>
      <Appbar.Header style={styles.appbar}>
        <Appbar.Content title={editing ? 'Editar endereço' : 'Novo endereço'} titleStyle={styles.title} />
        <Button mode="text" onPress={() => router.back()} textColor={colors.primary}>Voltar</Button>
      </Appbar.Header>

      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          {error ? <Text style={styles.error}>{error}</Text> : null}

          <TextInput label="Apelido *" value={form.apelido} onChangeText={set('apelido')} style={styles.input} />
          <View style={styles.cepRow}>
            <TextInput label="CEP *" value={form.cep} onChangeText={(v) => set('cep')(formatCep(v))} keyboardType="number-pad" maxLength={9} style={[styles.input, styles.cepInput]} />
            <Button mode="outlined" onPress={handleCepLookup} loading={loadingCep} disabled={loadingCep} style={styles.cepBtn}>Buscar</Button>
          </View>
          <TextInput label="Logradouro" value={form.logradouro} onChangeText={set('logradouro')} style={styles.input} />
          <TextInput label="Bairro" value={form.bairro} onChangeText={set('bairro')} style={styles.input} />
          <TextInput label="Cidade *" value={form.localidade} onChangeText={set('localidade')} style={styles.input} />
          <TextInput label="UF *" value={form.uf} onChangeText={(v) => set('uf')(v.toUpperCase().slice(0, 2))} maxLength={2} autoCapitalize="characters" style={styles.input} />
          <TextInput label="Complemento" value={form.complemento} onChangeText={set('complemento')} style={styles.input} />
          <TextInput label="Observação" value={form.observacao} onChangeText={set('observacao')} style={styles.input} multiline />

          <Button mode="contained" onPress={handleSave} loading={loading} disabled={loading} style={styles.saveBtn}>
            {editing ? 'Salvar alterações' : 'Cadastrar endereço'}
          </Button>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  appbar: { backgroundColor: colors.background },
  title: { color: colors.text, fontWeight: '800' },
  content: { padding: spacing.lg, gap: spacing.sm, paddingBottom: spacing.xl },
  input: { backgroundColor: colors.surface },
  cepRow: { flexDirection: 'row', gap: spacing.sm, alignItems: 'center' },
  cepInput: { flex: 1 },
  cepBtn: { borderRadius: 12 },
  saveBtn: { marginTop: spacing.md, borderRadius: 12 },
  error: { color: colors.danger, marginBottom: spacing.xs },
});
