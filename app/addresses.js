import { useCallback, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { ActivityIndicator, Appbar, Button, Card, FAB, IconButton, Text } from 'react-native-paper';
import { router, useFocusEffect } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { deleteAddress, listAddresses } from '../src/api/addresses';
import { colors, spacing } from '../src/theme';

export default function AddressesScreen() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await listAddresses();
      setItems(data);
    } catch (err) {
      setError(err.message || 'Não foi possível carregar os endereços.');
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  const handleDelete = async (id) => {
    try {
      await deleteAddress(id);
      setItems((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.message || 'Não foi possível excluir.');
    }
  };

  return (
    <SafeAreaView style={styles.screen} edges={['bottom']}>
      <Appbar.Header style={styles.appbar}>
        <Appbar.Content title="Endereços salvos" titleStyle={styles.title} />
        <Button mode="text" onPress={() => router.back()} textColor={colors.primary}>
          Voltar
        </Button>
      </Appbar.Header>

      {loading ? (
        <View style={styles.center}><ActivityIndicator color={colors.primary} size="large" /></View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => item._id}
          contentContainerStyle={styles.list}
          ListHeaderComponent={error ? <Text style={styles.error}>{error}</Text> : null}
          ListEmptyComponent={
            <View style={styles.center}>
              <Text style={styles.emptyTitle}>Nenhum endereço salvo</Text>
              <Text style={styles.emptyText}>Cadastre um endereço usando a busca de CEP.</Text>
            </View>
          }
          renderItem={({ item }) => (
            <Card style={styles.card} mode="contained">
              <Card.Content style={styles.cardContent}>
                <View style={styles.cardBody}>
                  <Text variant="titleMedium" style={styles.cardTitle}>{item.apelido}</Text>
                  <Text style={styles.cardText}>{item.cep} · {item.logradouro || 'Sem logradouro'}</Text>
                  <Text style={styles.cardText}>{item.localidade} - {item.uf}</Text>
                  {item.observacao ? <Text style={styles.obs}>{item.observacao}</Text> : null}
                </View>
                <View style={styles.actions}>
                  <IconButton icon="pencil" iconColor={colors.primary} onPress={() => router.push({ pathname: '/address-form', params: { id: item._id } })} />
                  <IconButton icon="delete" iconColor={colors.danger} onPress={() => handleDelete(item._id)} />
                </View>
              </Card.Content>
            </Card>
          )}
        />
      )}

      <FAB icon="plus" style={styles.fab} color="#fff" onPress={() => router.push('/address-form')} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  appbar: { backgroundColor: colors.background },
  title: { color: colors.text, fontWeight: '800' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.lg, gap: spacing.sm },
  list: { padding: spacing.lg, gap: spacing.md, paddingBottom: 96 },
  card: { backgroundColor: colors.surface, borderRadius: 16 },
  cardContent: { flexDirection: 'row', gap: spacing.sm },
  cardBody: { flex: 1, gap: 2 },
  cardTitle: { color: colors.text, fontWeight: '700' },
  cardText: { color: colors.textMuted },
  obs: { color: colors.textMuted, marginTop: 4, fontStyle: 'italic' },
  actions: { justifyContent: 'center' },
  error: { color: colors.danger, marginBottom: spacing.sm },
  emptyTitle: { color: colors.text, fontWeight: '700' },
  emptyText: { color: colors.textMuted, textAlign: 'center' },
  fab: { position: 'absolute', right: spacing.lg, bottom: spacing.xl, backgroundColor: colors.primary },
});
