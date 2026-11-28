import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { ActivityIndicator, Appbar, Button, Card, Text } from 'react-native-paper';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { fetchCep, formatCep, onlyDigits } from '../src/api/cep';
import CepResult from '../src/components/CepResult';
import RecentSearches from '../src/components/RecentSearches';
import SearchForm from '../src/components/SearchForm';
import { addHistoryEntry, loadHistory } from '../src/storage/history';
import { colors, spacing } from '../src/theme';

const EXAMPLE_CEP = '01001-000';
const REQUEST_TIMEOUT = 10000;

function EmptyState({ onExample }) {
  return (
    <Card mode="contained" style={styles.emptyCard}>
      <Card.Content style={styles.emptyContent}>
        <Text variant="titleMedium" style={styles.emptyTitle}>
          Pronto para consultar
        </Text>
        <Text variant="bodyMedium" style={styles.emptyText}>
          Digite um CEP acima para ver logradouro, bairro, cidade e outros detalhes.
        </Text>
        <Button
          mode="outlined"
          onPress={onExample}
          style={styles.exampleButton}
          textColor={colors.primary}
        >
          Testar com {EXAMPLE_CEP}
        </Button>
      </Card.Content>
    </Card>
  );
}

export default function HomeScreen() {
  const params = useLocalSearchParams();
  const cepParam = Array.isArray(params.cep) ? params.cep[0] : params.cep;

  const [cep, setCep] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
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

  useFocusEffect(
    useCallback(() => {
      let active = true;

      loadHistory().then((items) => {
        if (active) setHistory(items);
      });

      return () => {
        active = false;
      };
    }, []),
  );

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

      const updatedHistory = await addHistoryEntry({
        cep: data.cep,
        logradouro: data.logradouro,
        localidade: data.localidade,
        uf: data.uf,
      });

      if (mountedRef.current) setHistory(updatedHistory);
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

  useEffect(() => {
    const digits = onlyDigits(cepParam);
    if (digits.length !== 8) return;

    setCep(formatCep(digits));
    handleSearch(digits);
    router.setParams({ cep: '' });
  }, [cepParam, handleSearch]);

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
    <SafeAreaView style={styles.screen} edges={['bottom']}>
      <Appbar.Header style={styles.appbar} elevated={false}>
        <Appbar.Content title="Consulta CEP" titleStyle={styles.appbarTitle} />
        <Button mode="text" onPress={() => router.push('/addresses')} textColor={colors.primary}>
          Endereços
        </Button>
        <Button mode="text" onPress={() => router.push('/history')} textColor={colors.primary}>
          Histórico
        </Button>
      </Appbar.Header>

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.hero}>
            <View style={styles.badge}>
              <Text variant="labelSmall" style={styles.badgeText}>
                ViaCEP
              </Text>
            </View>
            <Text variant="bodyLarge" style={styles.subtitle}>
              Encontre o endereço de qualquer CEP do Brasil em segundos.
            </Text>
          </View>

          <SearchForm
            value={cep}
            onChangeText={handleChangeCep}
            onSubmit={handleSearch}
            loading={loading}
          />

          <RecentSearches
            items={history.slice(0, 5)}
            onSelect={handleSelectRecent}
            onSeeAll={() => router.push('/history')}
          />

          {loading ? (
            <Card mode="contained" style={styles.loadingCard}>
              <Card.Content style={styles.loadingContent}>
                <ActivityIndicator color={colors.primary} size="large" />
                <Text variant="bodyMedium" style={styles.loadingText}>
                  Consultando a ViaCEP...
                </Text>
              </Card.Content>
            </Card>
          ) : null}

          {!loading && error ? (
            <View style={styles.errorBox}>
              <Text variant="bodyMedium" style={styles.errorText}>
                {error}
              </Text>
            </View>
          ) : null}

          {!loading && result ? (
            <>
              <CepResult data={result} />
              <Button
                mode="contained-tonal"
                onPress={() =>
                  router.push({
                    pathname: '/address-form',
                    params: {
                      cep: result.cep || '',
                      logradouro: result.logradouro || '',
                      bairro: result.bairro || '',
                      localidade: result.localidade || '',
                      uf: result.uf || '',
                      complemento: result.complemento || '',
                    },
                  })
                }
              >
                Salvar endereço
              </Button>
            </>
          ) : null}

          {!loading && !result && !error ? (
            <EmptyState onExample={() => handleSelectRecent(EXAMPLE_CEP)} />
          ) : null}

          <Text variant="bodySmall" style={styles.footer}>
            Dados fornecidos pela API pública ViaCEP.
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  appbar: {
    backgroundColor: colors.background,
  },
  appbarTitle: {
    color: colors.text,
    fontWeight: '800',
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xl + spacing.md,
    gap: spacing.lg,
  },
  hero: {
    gap: spacing.sm,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.surfaceAlt,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  badgeText: {
    color: colors.primary,
    fontWeight: '800',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  subtitle: {
    color: colors.textMuted,
    lineHeight: 24,
  },
  loadingCard: {
    backgroundColor: colors.surface,
    borderRadius: 24,
  },
  loadingContent: {
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.xl,
  },
  loadingText: {
    color: colors.textMuted,
  },
  errorBox: {
    backgroundColor: colors.dangerSurface,
    borderWidth: 1,
    borderColor: colors.danger,
    borderRadius: 16,
    padding: spacing.md,
  },
  errorText: {
    color: colors.danger,
    fontWeight: '600',
    lineHeight: 20,
  },
  emptyCard: {
    backgroundColor: colors.surface,
    borderRadius: 24,
  },
  emptyContent: {
    gap: spacing.sm,
    padding: spacing.md,
  },
  emptyTitle: {
    color: colors.text,
    fontWeight: '700',
  },
  emptyText: {
    color: colors.textMuted,
    lineHeight: 21,
  },
  exampleButton: {
    alignSelf: 'flex-start',
    marginTop: spacing.xs,
    borderRadius: 999,
  },
  footer: {
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
});
