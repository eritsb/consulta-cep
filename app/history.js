import { useCallback, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import {
  ActivityIndicator,
  Appbar,
  Button,
  Dialog,
  List,
  Portal,
  Text,
} from 'react-native-paper';
import { router, useFocusEffect } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { clearHistory, loadHistory } from '../src/storage/history';
import { colors, spacing } from '../src/theme';

function formatDate(iso) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';

  const pad = (value) => String(value).padStart(2, '0');
  return `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}`;
}

function EmptyHistory() {
  return (
    <View style={styles.empty}>
      <Text variant="titleMedium" style={styles.emptyTitle}>
        Nenhuma consulta salva
      </Text>
      <Text variant="bodyMedium" style={styles.emptyText}>
        As consultas que você fizer aparecerão aqui, mesmo depois de fechar o app.
      </Text>
      <Button
        mode="contained"
        onPress={() => router.back()}
        style={styles.emptyButton}
        contentStyle={styles.emptyButtonContent}
      >
        Fazer uma consulta
      </Button>
    </View>
  );
}

export default function HistoryScreen() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [confirmVisible, setConfirmVisible] = useState(false);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      setLoading(true);

      loadHistory().then((data) => {
        if (!active) return;
        setItems(data);
        setLoading(false);
      });

      return () => {
        active = false;
      };
    }, []),
  );

  const handleOpen = (cep) => {
    router.navigate({ pathname: '/', params: { cep } });
  };

  const handleClear = async () => {
    await clearHistory();
    setItems([]);
    setConfirmVisible(false);
  };

  return (
    <SafeAreaView style={styles.screen} edges={['bottom']}>
      <Appbar.Header style={styles.appbar} elevated={false}>
        <Appbar.Content title="Histórico" titleStyle={styles.appbarTitle} />
        <Button mode="text" onPress={() => router.back()} textColor={colors.primary}>
          Voltar
        </Button>
      </Appbar.Header>

      {loading ? (
        <View style={styles.loading}>
          <ActivityIndicator color={colors.primary} size="large" />
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => item.cep}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            items.length > 0 ? (
              <Text variant="labelLarge" style={styles.count}>
                {items.length} {items.length === 1 ? 'consulta salva' : 'consultas salvas'}
              </Text>
            ) : null
          }
          ListEmptyComponent={<EmptyHistory />}
          ListFooterComponent={
            items.length > 0 ? (
              <View style={styles.footer}>
                <Text variant="bodySmall" style={styles.hint}>
                  Toque em uma consulta para buscar novamente.
                </Text>
                <Button
                  mode="outlined"
                  onPress={() => setConfirmVisible(true)}
                  textColor={colors.danger}
                  style={styles.clearButton}
                >
                  Limpar histórico
                </Button>
              </View>
            ) : null
          }
          renderItem={({ item }) => (
            <List.Item
              title={item.cep}
              titleStyle={styles.itemTitle}
              description={`${item.logradouro ? `${item.logradouro} · ` : ''}${item.localidade}${
                item.uf ? ` - ${item.uf}` : ''
              }`}
              descriptionStyle={styles.itemDescription}
              descriptionNumberOfLines={2}
              onPress={() => handleOpen(item.cep)}
              right={() => <Text style={styles.itemDate}>{formatDate(item.savedAt)}</Text>}
              style={styles.item}
            />
          )}
        />
      )}

      <Portal>
        <Dialog visible={confirmVisible} onDismiss={() => setConfirmVisible(false)}>
          <Dialog.Title>Limpar histórico</Dialog.Title>
          <Dialog.Content>
            <Text variant="bodyMedium">Tem certeza que deseja remover todas as consultas salvas?</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setConfirmVisible(false)}>Cancelar</Button>
            <Button textColor={colors.danger} onPress={handleClear}>
              Limpar
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  appbar: {
    backgroundColor: colors.background,
  },
  appbarTitle: {
    color: colors.text,
    fontWeight: '800',
  },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    padding: spacing.lg,
    paddingBottom: spacing.xl,
    gap: spacing.sm,
  },
  count: {
    color: colors.textMuted,
    marginBottom: spacing.xs,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  item: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    paddingVertical: spacing.sm,
  },
  itemTitle: {
    color: colors.text,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  itemDescription: {
    color: colors.textMuted,
  },
  itemDate: {
    color: colors.textMuted,
    fontSize: 12,
    alignSelf: 'center',
    paddingRight: spacing.md,
  },
  footer: {
    gap: spacing.sm,
    marginTop: spacing.md,
    alignItems: 'center',
  },
  hint: {
    color: colors.textMuted,
    textAlign: 'center',
  },
  clearButton: {
    borderRadius: 999,
    borderColor: colors.danger,
    marginTop: spacing.xs,
  },
  empty: {
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.md,
  },
  emptyTitle: {
    color: colors.text,
    fontWeight: '700',
  },
  emptyText: {
    color: colors.textMuted,
    textAlign: 'center',
    lineHeight: 21,
  },
  emptyButton: {
    marginTop: spacing.sm,
    borderRadius: 999,
  },
  emptyButtonContent: {
    paddingHorizontal: spacing.sm,
  },
});
