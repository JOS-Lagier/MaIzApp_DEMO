/**
 * MaIzApp Demo - Pantalla: Reporte de Diagnóstico
 *
 * app/diagnose/[id].tsx
 *
 * Muestra el diagnóstico:
 * - Header con botón de retroceso y título "Reporte de Diagnóstico"
 * - Arriba: imagen entrante y imagen con máscaras lado a lado
 * - Leyenda + gráfico de pastel (PieChart)
 * - Botón: Generar PDF (expo-print + expo-sharing)
 * - Abajo: los 4 puntos del diagnóstico
 */

import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  Pressable,
  Alert,
  Image as RNImage,
} from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { PieChart } from 'react-native-gifted-charts';
import { printToFileAsync } from 'expo-print';
import { shareAsync } from 'expo-sharing';
import { getDiagnosisById } from '@/data/mockQueueData';
import type { DiagnosisHistoryEntry } from '@/data/mockQueueData';
import { tokens } from '@/theme/tokens';

function getImageUri(source: string | number): string {
  if (typeof source === 'string') {
    return source;
  }
  const resolved = RNImage.resolveAssetSource(source);
  return resolved?.uri ?? '';
}

export default function DiagnosisResultScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const diagnosisId = typeof id === 'string' ? id : '';
  const [diagnosis, setDiagnosis] = useState<DiagnosisHistoryEntry | null>(null);
  const [loading, setLoading] = useState(true);
  const [generatingPdf, setGeneratingPdf] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadDiagnosis() {
      if (!diagnosisId) {
        setLoading(false);
        return;
      }

      const record = getDiagnosisById(diagnosisId);

      if (cancelled) {
        return;
      }

      setDiagnosis(record ?? null);
      setLoading(false);
    }

    loadDiagnosis();

    return () => {
      cancelled = true;
    };
  }, [diagnosisId]);

  const generatePdf = async () => {
    if (!diagnosis) return;

    setGeneratingPdf(true);

    try {
      const html = generatePdfHtml(diagnosis);
      const { uri } = await printToFileAsync({ html });
      await shareAsync(uri);
    } catch (error) {
      console.error('[MaIzApp Demo] Error generating PDF:', error);
      Alert.alert('Error', 'No se pudo generar el PDF');
    } finally {
      setGeneratingPdf(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <StatusBar style="dark" />
        <View style={styles.loading}>
          <ActivityIndicator size="large" color={tokens.colors.primary} />
          <Text style={styles.loadingText}>Cargando reporte…</Text>
        </View>
      </View>
    );
  }

  if (!diagnosis) {
    return (
      <View style={styles.container}>
        <StatusBar style="dark" />
        <View style={styles.empty}>
          <Text style={styles.emptyText}>Diagnóstico no encontrado</Text>
        </View>
      </View>
    );
  }

  const total = diagnosis.totalLeaves || 1;
  const healthyPercent = Math.round((diagnosis.healthyLeaves / total) * 100);
  const infectedPercent = 100 - healthyPercent;

  const healthyLabel = diagnosis.healthyLabel ?? 'Sanas';
  const infectedLabel = diagnosis.infectedLabel ?? 'Infectadas';

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color={tokens.colors.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>Reporte de Diagnóstico</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Comparación de imágenes lado a lado */}
        <View style={styles.comparisonContainer}>
          <View style={styles.imagePanel}>
            <Text style={styles.panelTitle}>Imagen Original</Text>
            <Image
              source={diagnosis.imageUri}
              style={styles.comparisonImage}
              resizeMode="cover"
            />
          </View>
          <View style={styles.imagePanel}>
            <Text style={styles.panelTitle}>Con Máscaras</Text>
            <Image
              source={diagnosis.maskedImageUri}
              style={styles.comparisonImage}
              resizeMode="cover"
            />
          </View>
        </View>

        {/* Leyenda + Gráfico de pastel */}
        <View style={styles.chartRow}>
          <View style={styles.legend}>
            <View style={styles.legendItem}>
              <View
                style={[styles.legendDot, { backgroundColor: tokens.colors.semantic.healthy }]}
              />
              <Text style={styles.legendText}>
                {healthyLabel} ({healthyPercent}%)
              </Text>
            </View>
            <View style={styles.legendItem}>
              <View
                style={[styles.legendDot, { backgroundColor: tokens.colors.semantic.infected }]}
              />
              <Text style={styles.legendText}>
                {infectedLabel} ({infectedPercent}%)
              </Text>
            </View>
          </View>

          <PieChart
            data={[
              { value: diagnosis.healthyLeaves, color: tokens.colors.semantic.healthy },
              { value: diagnosis.infectedLeaves, color: tokens.colors.semantic.infected },
            ]}
            radius={50}
            showText
            showValuesAsLabels
            textSize={10}
            fontWeight="bold"
            textColor="#111827"
          />
        </View>

        {/* Botón Generar PDF */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.pdfButton}
            onPress={generatePdf}
            disabled={generatingPdf}
          >
            <Ionicons name="document-text-outline" size={20} color={tokens.colors.textInverse} />
            <Text style={styles.pdfButtonText}>
              {generatingPdf ? 'Generando PDF...' : 'Generar PDF del Reporte'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Los 4 puntos del diagnóstico */}
        <View style={styles.reportContainer}>
          <View style={styles.reportSection}>
            <Text style={styles.sectionTitle}>1. Afecciones encontradas</Text>
            {diagnosis.afeccionesEncontradas?.map((item, i) => (
              <Text key={i} style={styles.reportItem}>
                • {item}
              </Text>
            ))}
          </View>

          <View style={styles.reportSection}>
            <Text style={styles.sectionTitle}>2. Descripción</Text>
            <Text style={styles.reportText}>
              {diagnosis.descripcion || 'Sin descripción disponible'}
            </Text>
          </View>

          <View style={styles.reportSection}>
            <Text style={styles.sectionTitle}>3. Solución Específica</Text>
            <Text style={styles.reportText}>
              {diagnosis.solucionEspecifica || 'Sin solución específica disponible'}
            </Text>
          </View>

          <View style={styles.reportSection}>
            <Text style={styles.sectionTitle}>4. Recomendaciones Futuras</Text>
            {diagnosis.recomendacionesFuturas?.map((item, i) => (
              <Text key={i} style={styles.reportItem}>
                • {item}
              </Text>
            ))}
          </View>
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </View>
  );
}

function generatePdfHtml(diagnosis: DiagnosisHistoryEntry): string {
  const date = new Date(diagnosis.createdAt).toLocaleDateString('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
  const time = new Date(diagnosis.createdAt).toLocaleTimeString('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const threatColor =
    {
      'Sin amenazas': '#22C55E',
      'Amenaza Media': '#F59E0B',
      'Amenaza Alta': '#EF4444',
    }[diagnosis.threatLevel] || '#000000';

  const imageUri = getImageUri(diagnosis.imageUri);
  const maskedUri = getImageUri(diagnosis.maskedImageUri);

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      margin: 0;
      padding: 24px;
      background-color: #FAF9F0;
      color: #111827;
      line-height: 1.6;
    }
    .container {
      max-width: 800px;
      margin: 0 auto;
      background: white;
      padding: 32px;
      border-radius: 16px;
      box-shadow: 0 4px 16px rgba(0,0,0,0.1);
    }
    .header {
      text-align: center;
      margin-bottom: 32px;
      padding-bottom: 24px;
      border-bottom: 2px solid #E5E7EB;
    }
    .logo { font-size: 32px; margin-bottom: 8px; }
    .title { font-size: 28px; font-weight: 700; color: #15803D; margin: 0; }
    .subtitle { font-size: 16px; color: #4B5563; margin: 8px 0 0; }
    .meta {
      display: flex;
      justify-content: space-between;
      margin-bottom: 24px;
      padding: 16px;
      background: #F0FDF4;
      border-radius: 12px;
    }
    .meta-item { text-align: center; }
    .meta-value { font-size: 24px; font-weight: 700; color: #15803D; }
    .meta-label { font-size: 12px; color: #6B7280; text-transform: uppercase; }
    .threat-badge {
      display: inline-block;
      padding: 8px 16px;
      border-radius: 9999px;
      font-weight: 600;
      font-size: 14px;
      color: white;
    }
    .section { margin-bottom: 24px; }
    .section-title {
      font-size: 18px;
      font-weight: 700;
      color: #15803D;
      margin-bottom: 12px;
      padding-bottom: 8px;
      border-bottom: 1px solid #E5E7EB;
    }
    .section-content { font-size: 14px; color: #374151; white-space: pre-wrap; }
    .list-item { margin: 8px 0; padding-left: 16px; position: relative; }
    .list-item::before {
      content: '•';
      position: absolute;
      left: 0;
      color: #15803D;
      font-weight: bold;
    }
    .footer {
      margin-top: 32px;
      padding-top: 24px;
      border-top: 2px solid #E5E7EB;
      text-align: center;
      font-size: 12px;
      color: #9CA3AF;
    }
    .images-comparison { display: flex; gap: 16px; margin-bottom: 24px; }
    .image-panel { flex: 1; }
    .image-panel img {
      width: 100%;
      height: 200px;
      object-fit: cover;
      border-radius: 12px;
      border: 1px solid #E5E7EB;
    }
    .image-panel-title { font-weight: 600; margin-bottom: 8px; font-size: 14px; color: #374151; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="logo">🌽</div>
      <h1 class="title">MaIzApp - Reporte de Diagnóstico</h1>
      <p class="subtitle">Gusano cogollero (Veracruz) · ${date} ${time}</p>
    </div>

    <div class="meta">
      <div class="meta-item">
        <div class="meta-value">${diagnosis.totalLeaves}</div>
        <div class="meta-label">Total Hojas</div>
      </div>
      <div class="meta-item">
        <div class="meta-value" style="color: #EF4444;">${diagnosis.infectedLeaves}</div>
        <div class="meta-label">Infectadas</div>
      </div>
      <div class="meta-item">
        <div class="meta-value" style="color: #22C55E;">${diagnosis.healthyLeaves}</div>
        <div class="meta-label">Sanas</div>
      </div>
      <div class="meta-item">
        <div class="meta-value">${diagnosis.affectionPercentage}%</div>
        <div class="meta-label">Afección</div>
      </div>
    </div>

    <div style="text-align: center; margin-bottom: 24px;">
      <span class="threat-badge" style="background-color: ${threatColor};">
        ${diagnosis.threatLevel}
      </span>
    </div>

    ${
      imageUri
        ? `
    <div class="images-comparison">
      <div class="image-panel">
        <div class="image-panel-title">Imagen Original</div>
        <img src="${imageUri}" alt="Imagen Original" />
      </div>
      ${
        maskedUri
          ? `
      <div class="image-panel">
        <div class="image-panel-title">Con Máscaras</div>
        <img src="${maskedUri}" alt="Con Máscaras" />
      </div>`
          : ''
      }
    </div>`
        : ''
    }

    <div class="section">
      <div class="section-title">1. Afecciones encontradas</div>
      <div class="section-content">
        ${
          diagnosis.afeccionesEncontradas
            ?.map((item) => `<div class="list-item">${item}</div>`)
            .join('') || 'Sin datos'
        }
      </div>
    </div>

    <div class="section">
      <div class="section-title">2. Descripción</div>
      <div class="section-content">${diagnosis.descripcion || 'Sin descripción disponible'}</div>
    </div>

    <div class="section">
      <div class="section-title">3. Solución Específica</div>
      <div class="section-content">${diagnosis.solucionEspecifica || 'Sin solución específica disponible'}</div>
    </div>

    <div class="section">
      <div class="section-title">4. Recomendaciones Futuras</div>
      <div class="section-content">
        ${
          diagnosis.recomendacionesFuturas
            ?.map((item) => `<div class="list-item">${item}</div>`)
            .join('') || 'Sin recomendaciones'
        }
      </div>
    </div>

    <div class="footer">
      Generado por MaIzApp Demo · MVP Gusano cogollero (Veracruz)
    </div>
  </div>
</body>
</html>
  `;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: tokens.colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: tokens.spacing[4],
    paddingTop: tokens.spacing[10],
    paddingBottom: tokens.spacing[3],
    backgroundColor: tokens.colors.background,
  },
  backButton: {
    padding: tokens.spacing[1],
  },
  headerTitle: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.lg,
    fontWeight: tokens.typography.weight.bold,
    color: tokens.colors.textPrimary,
  },
  headerSpacer: {
    width: 32,
  },
  scrollContent: {
    paddingBottom: tokens.spacing[6],
  },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    marginTop: tokens.spacing[3],
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.base,
    color: tokens.colors.textSecondary,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: tokens.spacing[6],
  },
  emptyText: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.lg,
    color: tokens.colors.textMuted,
  },
  comparisonContainer: {
    flexDirection: 'row',
    paddingHorizontal: tokens.spacing[4],
    paddingTop: tokens.spacing[2],
    gap: tokens.spacing[3],
  },
  imagePanel: {
    flex: 1,
    alignItems: 'center',
  },
  panelTitle: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.sm,
    fontWeight: tokens.typography.weight.semiBold,
    color: tokens.colors.textPrimary,
    marginBottom: tokens.spacing[1],
  },
  comparisonImage: {
    width: '100%',
    height: 160,
    borderRadius: tokens.radii.lg,
    borderWidth: 1,
    borderColor: tokens.colors.border,
  },
  chartRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: tokens.spacing[6],
    marginVertical: tokens.spacing[4],
  },
  legend: {
    flex: 1,
    gap: tokens.spacing[2],
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: tokens.spacing[2],
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: tokens.radii.full,
  },
  legendText: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.sm,
    color: tokens.colors.textPrimary,
  },
  buttonContainer: {
    paddingHorizontal: tokens.spacing[6],
    marginBottom: tokens.spacing[4],
  },
  pdfButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: tokens.spacing[2],
    backgroundColor: tokens.colors.primary,
    paddingVertical: tokens.spacing[3],
    borderRadius: tokens.radii.md,
    ...tokens.shadows.md,
  },
  pdfButtonText: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.base,
    fontWeight: tokens.typography.weight.semiBold,
    color: tokens.colors.textInverse,
  },
  reportContainer: {
    paddingHorizontal: tokens.spacing[6],
  },
  reportSection: {
    marginBottom: tokens.spacing[4],
  },
  sectionTitle: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.base,
    fontWeight: tokens.typography.weight.bold,
    color: tokens.colors.primary,
    marginBottom: tokens.spacing[1],
    borderBottomWidth: 1,
    borderBottomColor: tokens.colors.border,
    paddingBottom: tokens.spacing[1],
  },
  reportItem: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.sm,
    color: tokens.colors.textPrimary,
    marginBottom: tokens.spacing[1],
  },
  reportText: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.sm,
    color: tokens.colors.textPrimary,
    lineHeight: tokens.typography.lineHeight.normal,
  },
  bottomSpacer: {
    height: tokens.spacing[4],
  },
});
