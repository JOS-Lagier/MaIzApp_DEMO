/**
 * MaIzApp Demo - Pantalla: Capturar hoja
 *
 * app/diagnose/capture.tsx
 *
 * Pantalla simulada de cámara/galería. Al seleccionar una opción,
 * elige una imagen aleatoria de demo y navega a la pantalla de procesamiento.
 */

import { StatusBar } from 'expo-status-bar';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/Button';
import { tokens } from '@/theme/tokens';
import { pickRandomDemoImage } from '@/hooks/useDemoDiagnosis';

export default function CaptureScreen() {
  const router = useRouter();

  const handleSelectImage = () => {
    const imageUri = pickRandomDemoImage();
    router.push(`/diagnose/processing?imageUri=${encodeURIComponent(imageUri)}`);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />

      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Capturar hoja de maíz</Text>
          <Text style={styles.subtitle}>
            Toma una foto o elige una imagen de la galería
          </Text>
        </View>

        <View style={styles.options}>
          <TouchableOpacity
            style={[styles.optionButton, styles.cameraButton]}
            onPress={handleSelectImage}
          >
            <Text style={styles.optionTitle}>Cámara</Text>
            <Text style={styles.optionSubtitle}>
              Simula captura de foto
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.optionButton, styles.galleryButton]}
            onPress={handleSelectImage}
          >
            <Text style={styles.optionTitle}>Galería</Text>
            <Text style={styles.optionSubtitle}>
              Simula selección de imagen
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.spacer} />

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
  content: {
    flex: 1,
    paddingHorizontal: tokens.spacing[6],
    paddingTop: tokens.spacing[10],
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
    marginBottom: tokens.spacing[8],
  },
  title: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size['2xl'],
    fontWeight: tokens.typography.weight.bold,
    color: tokens.colors.textPrimary,
  },
  subtitle: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.base,
    color: tokens.colors.textSecondary,
    marginTop: tokens.spacing[2],
    textAlign: 'center',
  },
  options: {
    gap: tokens.spacing[4],
  },
  optionButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: tokens.spacing[8],
    borderWidth: 1.5,
    borderColor: tokens.colors.border,
    borderRadius: tokens.radii.lg,
    backgroundColor: tokens.colors.surfaceElevated,
  },
  cameraButton: {
    borderColor: tokens.colors.primary,
    backgroundColor: tokens.colors.brand[50],
  },
  galleryButton: {
    borderColor: tokens.colors.neutral[300],
  },
  optionTitle: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.lg,
    fontWeight: tokens.typography.weight.semiBold,
    color: tokens.colors.textPrimary,
  },
  optionSubtitle: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.sm,
    color: tokens.colors.textSecondary,
    marginTop: tokens.spacing[1],
  },
  spacer: {
    flex: 1,
  },
  backButton: {
    width: '100%',
  },
});