/**
 * MaIzApp Demo - Pantalla: Cola de diagnósticos
 *
 * app/queue/index.tsx
 *
 * Muestra las tarjetas estáticas de la cola (envíos pendientes de Wi-Fi)
 * definidas en src/data/mockQueueData.ts, respetando el diseño de Figma.
 */

import { StatusBar } from 'expo-status-bar';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/Button';
import { LeafStatusCard } from '@/components/LeafStatusCard';
import { MOCK_QUEUE_DATA } from '@/data/mockQueueData';
import { tokens } from '@/theme/tokens';

export default function QueueScreen() {
  const router = useRouter();

  const renderItem = ({ item }: { item: typeof MOCK_QUEUE_DATA[0] }) => (
    <LeafStatusCard entry={item} />
  );

  const keyExtractor = (item: typeof MOCK_QUEUE_DATA[0]) => item.id;

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />

      <View style={styles.header}>
        <Text style={styles.title}>Cola de diagnósticos</Text>
        <Text style={styles.subtitle}>
          Envíos pendientes de sincronización Wi-Fi
        </Text>
      </View>

      <FlatList
        data={MOCK_QUEUE_DATA}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.footer}>
        <Button
          title="Volver al menú"
          variant="outline"
          onPress={() => router.replace('/')}
          style={styles.backButton}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: tokens.colors.background,
  },
  header: {
    paddingHorizontal: tokens.spacing[6],
    paddingTop: tokens.spacing[8],
    paddingBottom: tokens.spacing[6],
  },
  title: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size['2xl'],
    fontWeight: tokens.typography.weight.bold,
    color: tokens.colors.textPrimary,
  },
  subtitle: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.sm,
    color: tokens.colors.textSecondary,
    marginTop: tokens.spacing[1],
  },
  listContent: {
    paddingHorizontal: tokens.spacing[4],
    gap: tokens.spacing[4],
    paddingBottom: tokens.spacing[10],
  },
  footer: {
    paddingHorizontal: tokens.spacing[6],
    paddingBottom: tokens.spacing[6],
  },
  backButton: {
    width: '100%',
  },
});