/**
 * MaIzApp Demo - Pantalla: Historial de diagnósticos
 *
 * app/history/index.tsx
 *
 * Lista de tarjetas con miniatura de la imagen entrante,
 * fecha, hora y badge de nivel de amenaza. Al tocar cualquier tarjeta,
 * navega a app/diagnose/[id] mostrando el reporte guardado.
 * Versión demo con datos estáticos.
 */

import { StatusBar } from 'expo-status-bar';
import { Image } from 'expo-image';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { MOCK_HISTORY_DATA, type DiagnosisHistoryEntry } from '@/data/mockQueueData';
import { tokens } from '@/theme/tokens';

export default function HistoryScreen() {
  const router = useRouter();

  const renderItem = ({ item }: { item: DiagnosisHistoryEntry }) => (
    <HistoryCard item={item} onPress={() => router.push(`/diagnose/${item.id}`)} />
  );

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />

      <View style={styles.header}>
        <Text style={styles.title}>Historial de diagnósticos</Text>
        <Text style={styles.subtitle}>
          Reportes guardados localmente
        </Text>
      </View>

      <FlatList
        data={MOCK_HISTORY_DATA}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

function HistoryCard({
  item,
  onPress,
}: {
  item: DiagnosisHistoryEntry;
  onPress: () => void;
}) {
  const threatLabelColor: Record<string, string> = {
    'Sin amenazas': tokens.colors.semantic.healthy,
    'Amenaza Media': '#F59E0B',
    'Amenaza Alta': tokens.colors.semantic.infected,
  };

  const date = new Date(item.createdAt);
  const fecha = date.toLocaleDateString('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
  const hora = date.toLocaleTimeString('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image
        source={item.imageUri}
        style={styles.thumbnail}
        resizeMode="cover"
      />
      <View style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardId}>ID {item.id}</Text>
          <View style={styles.badgeContainer}>
            <View
              style={[
                styles.badgeDot,
                { backgroundColor: threatLabelColor[item.threatLevel] },
              ]}
            />
            <Text style={[styles.badgeText, { color: threatLabelColor[item.threatLevel] }]}>
              {item.threatLevel}
            </Text>
          </View>
        </View>
        <View style={styles.cardMeta}>
          <Text style={styles.cardDate}>{fecha}</Text>
          <Text style={styles.cardTime}>{hora}</Text>
        </View>
        <View style={styles.cardStats}>
          <Text style={styles.statValue}>{item.totalLeaves}</Text>
          <Text style={styles.statLabel}>Hojas</Text>
          <Text style={styles.statValue}>{item.infectedLeaves}</Text>
          <Text style={styles.statLabel}>Infectadas</Text>
          <Text style={styles.statValue}>{item.affectionPercentage}%</Text>
          <Text style={styles.statLabel}>Afección</Text>
        </View>
      </View>
    </TouchableOpacity>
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
  card: {
    backgroundColor: tokens.colors.surfaceElevated,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    borderRadius: tokens.radii.lg,
    flexDirection: 'row',
    overflow: 'hidden',
    ...tokens.shadows.sm,
  },
  thumbnail: {
    width: 80,
    height: 80,
    backgroundColor: tokens.colors.neutral[100],
  },
  cardContent: {
    flex: 1,
    padding: tokens.spacing[4],
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: tokens.spacing[2],
  },
  cardId: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.xs,
    color: tokens.colors.textMuted,
  },
  badgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  badgeDot: {
    width: 8,
    height: 8,
    borderRadius: tokens.radii.full,
    marginRight: tokens.spacing[2],
  },
  badgeText: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.xs,
    fontWeight: tokens.typography.weight.semiBold,
  },
  cardMeta: {
    flexDirection: 'row',
    gap: tokens.spacing[4],
    marginBottom: tokens.spacing[3],
  },
  cardDate: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.sm,
    color: tokens.colors.textSecondary,
  },
  cardTime: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.sm,
    color: tokens.colors.textSecondary,
  },
  cardStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statValue: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.lg,
    fontWeight: tokens.typography.weight.bold,
    color: tokens.colors.textPrimary,
  },
  statLabel: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.xs,
    color: tokens.colors.textMuted,
  },
});