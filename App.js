import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { fetchCep, formatCep, onlyDigits } from './src/api/cep';
import CepResult from './src/components/CepResult';
import RecentSearches from './src/components/RecentSearches';
import SearchForm from './src/components/SearchForm';
import { colors, radius } from './src/theme';

const EXAMPLE_CEP = '01001-000';
const REQUEST_TIMEOUT = 10000;

function EmptyState({ onExample }) {
  return (
    <View style={styles.emptyCard}>
      <Text style={styles.emptyTitle}>Pronto para consultar</Text>
      <Text style={styles.emptyText}>
        Digite um CEP acima para ver logradouro, bairro, cidade e outros detalhes.
      </Text>
      <Pressable
        onPress={onExample}
        accessibilityRole="button"
        style={({ pressed }) => [styles.exampleButton, pressed && styles.exampleButtonPressed]}
      >
        <Text style={styles.exampleText}>Testar com {EXAMPLE_CEP}</Text>
      </Pressable>
    </View>
  );
}

export default function App() {
  const [cep, setCep] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [recent, setRecent] = useState([]);
  const controllerRef = useRef(null);
  const timeoutRef = useRef(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    return () => {
      mountedRef.current = false;
      controllerRef.current?.abort();
      clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleSearch = useCallback(async (rawCep) => {
    const digits = onlyDigits(rawCep);

    controllerRef.current?.abort();
    controllerRef.current = null;
    clearTimeout(timeoutRef.current);

    if (digits.length !== 8) {
      setLoading(false);
      setError('Digite um CEP com 8 dígitos.');
      setResult(null);
      return;
    }

    Keyboard.dismiss();

    const controller = new AbortController();
    controllerRef.current = controller;
    timeoutRef.current = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const data = await fetchCep(digits, { signal: controller.signal });
      if (!mountedRef.current || controllerRef.current !== controller) return;

      setResult(data);
      setCep(data.cep ?? formatCep(digits));
      setRecent((prev) =>
        [
          { cep: data.cep, localidade: data.localidade, uf: data.uf },
          ...prev.filter((item) => item.cep !== data.cep),
        ].slice(0, 5),
      );
    } catch (err) {
      if (!mountedRef.current || controllerRef.current !== controller) return;

      if (err?.name === 'AbortError') {
        setError('A consulta demorou mais que o esperado. Verifique sua conexão e tente de novo.');
      } else {
        setError(err?.message ?? 'Algo deu errado. Tente novamente.');
      }
    } finally {
      if (controllerRef.current === controller) {
        clearTimeout(timeoutRef.current);
        if (mountedRef.current) setLoading(false);
      }
    }
  }, []);

  const handleChangeCep = useCallback((text) => {
    setCep(formatCep(text));
    setError('');
  }, []);

  const handleSelectRecent = useCallback(
    (selectedCep) => {
      setCep(selectedCep);
      handleSearch(selectedCep);
    },
    [handleSearch],
  );

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <StatusBar style="light" />
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.header}>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>ViaCEP</Text>
              </View>
              <Text style={styles.title}>Consulta CEP</Text>
              <Text style={styles.subtitle}>
                Encontre o endereço de qualquer CEP do Brasil em segundos.
              </Text>
            </View>

            <SearchForm
              value={cep}
              onChangeText={handleChangeCep}
              onSubmit={handleSearch}
              loading={loading}
            />

            <RecentSearches items={recent} onSelect={handleSelectRecent} />

            {loading ? (
              <View style={styles.loadingBox}>
                <ActivityIndicator color={colors.primary} size="large" />
                <Text style={styles.loadingText}>Consultando a ViaCEP...</Text>
              </View>
            ) : null}

            {!loading && error ? (
              <View style={styles.errorBox}>
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            {!loading && result ? <CepResult data={result} /> : null}

            {!loading && !result && !error ? (
              <EmptyState onExample={() => handleSelectRecent(EXAMPLE_CEP)} />
            ) : null}

            <Text style={styles.footer}>Dados fornecidos pela API pública ViaCEP.</Text>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 32,
    gap: 22,
  },
  header: {
    gap: 8,
    marginTop: 8,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  badgeText: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  title: {
    color: colors.text,
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 15,
    lineHeight: 22,
  },
  loadingBox: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    paddingVertical: 40,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
  },
  loadingText: {
    color: colors.textMuted,
    fontSize: 14,
  },
  errorBox: {
    backgroundColor: colors.dangerSurface,
    borderWidth: 1,
    borderColor: colors.danger,
    borderRadius: radius.md,
    padding: 16,
  },
  errorText: {
    color: colors.danger,
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 20,
  },
  emptyCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: 20,
    gap: 8,
  },
  emptyTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
  },
  emptyText: {
    color: colors.textMuted,
    fontSize: 14,
    lineHeight: 21,
  },
  exampleButton: {
    alignSelf: 'flex-start',
    marginTop: 6,
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.pill,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  exampleButtonPressed: {
    borderColor: colors.primary,
  },
  exampleText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '700',
  },
  footer: {
    color: colors.textMuted,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 4,
  },
});
