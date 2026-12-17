/**
 * MaIzApp Demo - Componente LeafStatusCard
 *
 * Tarjeta de estado de diagnóstico para la cola de diagnósticos (envíos
 * pendientes de Wi-Fi). Muestra el porcentaje de afección, nivel de amenaza
 * y método de control.
 */

import { Image } from 'expo-image';
import {
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import { tokens } from '@/theme/tokens';
import type { DiagnosisHistoryEntry } from '@/data/mockQueueData';

export interface LeafStatusCardProps {
  entry: DiagnosisHistoryEntry;
  onPress?: () => void;
}

const threatLevelColors: Record<
  DiagnosisHistoryEntry['threatLevel'],
  { bg: string; text: string; dot: string }
> = {
  'Sin amenazas': {
    bg: tokens.colors.brand[50],
    text: tokens.colors.brand[700],
    dot: tokens.colors.semantic.healthy,
  },
  'Amenaza Media': {
    bg: '#FEF3C7',
    text: '#92400E',
    dot: tokens.colors.warning,
  },
  'Amenaza Alta': {
    bg: tokens.colors.brand[50],
    text: tokens.colors.brand[700],
    dot: tokens.colors.semantic.infected,
  },
};

export function LeafStatusCard({
  entry,
  onPress,
}: LeafStatusCardProps) {
  const { affectionPercentage, threatLevel, imageUri } = entry;
  const style = threatLevelColors[threatLevel];

  return (
    <View style={[styles.container, onPress ? styles.pressable : {}]}>
      <View style={styles.row}>
        {imageUri ? (
          <View style={styles.imageWrapper}>
            <Image
              source={imageUri}
              style={styles.thumbnail}
              resizeMode="cover"
            />
          </View>
        ) : (
          <View style={styles.thumbnailPlaceholder} />
        )}

        <View style={styles.meta}>
          <Text style={[styles.idLabel, { color: tokens.colors.textMuted }]}>
            ID {entry.id}
          </Text>
          <Text style={[styles.idValue, { color: tokens.colors.textPrimary }]}>
            {new Date(entry.createdAt).toLocaleDateString('es-ES', {
              day: '2-digit',
              month: '2-digit',
              year: 'numeric',
            })}
          </Text>
        </View>

        <View
          style={[
            styles.statusBadge,
            { backgroundColor: style.bg },
          ]}
        >
          <View style={[styles.dot, { backgroundColor: style.dot }]} />
          <Text style={[styles.threatText, { color: style.text }]}>
            {threatLevel}
          </Text>
        </View>
      </View>

      <View style={styles.percentageRow}>
        <Text style={[styles.percentageLabel, { color: tokens.colors.textMuted }]}>
          Afección
        </Text>
        <Text
          style={[
            styles.percentageValue,
            {
              color:
                affectionPercentage >= 60
                  ? tokens.colors.semantic.infected
                  : tokens.colors.semantic.healthy,
            },
          ]}
        >
          {affectionPercentage}%
        </Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.countsRow}>
        <CountItem
          label="Totales"
          value={entry.totalLeaves}
          color={tokens.colors.textSecondary}
        />
        <CountItem
          label="Infectadas"
          value={entry.infectedLeaves}
          color={tokens.colors.semantic.infected}
        />
        <CountItem
          label="Sanas"
          value={entry.healthyLeaves}
          color={tokens.colors.semantic.healthy}
        />
      </View>
    </View>
  );
}

function CountItem({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <View style={styles.countItem}>
      <Text style={[styles.countValue, { color }]}>{value}</Text>
      <Text style={[styles.countLabel, { color: tokens.colors.textMuted }]}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: tokens.colors.surfaceElevated,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    borderRadius: tokens.radii.lg,
    padding: tokens.spacing[4],
  },
  imageWrapper: {
    width: 72,
    height: 72,
    borderRadius: tokens.radii.md,
    overflow: 'hidden',
    backgroundColor: tokens.colors.neutral[100],
    marginRight: tokens.spacing[4],
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  thumbnailPlaceholder: {
    width: 72,
    height: 72,
    borderRadius: tokens.radii.md,
    backgroundColor: tokens.colors.neutral[100],
    marginRight: tokens.spacing[4],
  },
  pressable: {
    ...tokens.shadows.sm,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: tokens.spacing[3],
  },
  meta: {
    flex: 1,
    marginRight: tokens.spacing[3],
  },
  idLabel: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.xs,
    color: tokens.colors.textMuted,
    marginBottom: tokens.spacing[1],
  },
  idValue: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.sm,
    fontWeight: tokens.typography.weight.medium,
    color: tokens.colors.textPrimary,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: tokens.spacing[3],
    paddingVertical: tokens.spacing[2],
    borderRadius: tokens.radii.full,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: tokens.radii.full,
    marginRight: tokens.spacing[2],
  },
  threatText: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.sm,
    fontWeight: tokens.typography.weight.semiBold,
  },
  percentageRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: tokens.spacing[3],
  },
  percentageLabel: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.sm,
    color: tokens.colors.textMuted,
  },
  percentageValue: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size['2xl'],
    fontWeight: tokens.typography.weight.bold,
  },
  divider: {
    height: 1,
    backgroundColor: tokens.colors.border,
    marginVertical: tokens.spacing[3],
  },
  countsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  countItem: {
    alignItems: 'center',
  },
  countValue: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.lg,
    fontWeight: tokens.typography.weight.bold,
  },
  countLabel: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.xs,
    color: tokens.colors.textMuted,
    marginTop: tokens.spacing[1],
  },
});