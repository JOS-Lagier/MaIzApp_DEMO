/**
 * MaIzApp Demo - Pantalla: Procesando
 *
 * app/diagnose/processing.tsx
 *
 * Pantalla de carga animada simulando la inferencia local (ONNX)
 * sobre la hoja capturada. Muestra la imagen original con expo-image.
 * Tras completar el "diagnóstico", navega a la pantalla de resultados.
 */

import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  Easing,
  View,
  Text,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useDemoDiagnosis } from '@/hooks/useDemoDiagnosis';
import { Button } from '@/components/Button';
import { tokens } from '@/theme/tokens';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function ProcessingScreen() {
  const router = useRouter();
  const { imageUri: rawImageUri } = useLocalSearchParams();
  const imageUri = typeof rawImageUri === 'string' ? rawImageUri : undefined;
  const { isProcessing, localDiagnosis, runDiagnosis, clearDiagnosis } = useDemoDiagnosis();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const pulseAnim = useRef(new Animated.Value(0)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const hasStartedRef = useRef(false);

  useEffect(() => {
    if (hasStartedRef.current) {
      return;
    }

    if (!imageUri) {
      return;
    }

    hasStartedRef.current = true;

    // Animación de pulso para el anillo de carga
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1200,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0,
          duration: 1200,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    ).start();

    // Rotación infinita del ícono de carga
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 1000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start();

    void runDiagnosis(imageUri)
      .then((diagnosis) => {
        if (!diagnosis) {
          setErrorMessage('No se pudo completar el diagnóstico de la hoja.');
        }
      })
      .catch((error: unknown) => {
        console.warn('[MaIzApp Demo] Diagnóstico fallido:', error);
        setErrorMessage(
          error instanceof Error
            ? error.message
            : 'Error inesperado durante el diagnóstico.',
        );
      });

    return () => {
      pulseAnim.stopAnimation();
      rotateAnim.stopAnimation();
    };
  }, [imageUri, pulseAnim, rotateAnim, runDiagnosis]);

  // Navegar a resultados cuando el diagnóstico esté listo
  useEffect(() => {
    if (localDiagnosis) {
      void router.push(`/diagnose/${localDiagnosis.id}`);
    }
  }, [localDiagnosis, router]);

  const pulseScale = pulseAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.8, 1.2],
  });

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />

      <View style={styles.content}>
        {imageUri ? (
          <View style={styles.imageCard}>
            <Text style={styles.imageLabel}>Imagen capturada</Text>
            <Image
              source={{ uri: imageUri }}
              style={styles.previewImage}
              resizeMode="cover"
            />
          </View>
        ) : null}

        <View style={styles.loader}>
          <Animated.View
            style={[
              styles.loaderRing,
              { transform: [{ scale: pulseScale }] },
            ]}
          >
            <Animated.View
              style={[
                styles.loaderIcon,
                { transform: [{ rotate }] },
              ]}
            >
              <Text style={styles.loaderIconText}>⟳</Text>
            </Animated.View>
          </Animated.View>
          {isProcessing ? (
            <ActivityIndicator
              style={styles.loaderIndicator}
              size="small"
              color={tokens.colors.primary}
            />
          ) : null}
        </View>

        {errorMessage ? (
          <View style={styles.errorCard}>
            <Text style={styles.errorTitle}>
              No se pudo completar el diagnóstico
            </Text>
            <Text style={styles.errorMessage}>{errorMessage}</Text>
            <Button
              title="Volver a capturar"
              variant="primary"
              onPress={() => {
                clearDiagnosis();
                router.replace('/diagnose/capture');
              }}
              style={styles.errorButton}
            />
          </View>
        ) : (
          <>
            <Text style={styles.message}>Procesando hoja de maíz…</Text>
            <Text style={styles.messageSub}>
              Simulación de inferencia local (Demo)
            </Text>
          </>
        )}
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
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageCard: {
    width: SCREEN_WIDTH - tokens.spacing[6] * 2,
    height: 220,
    backgroundColor: tokens.colors.surface,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    borderRadius: tokens.radii.lg,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: tokens.spacing[6],
    ...tokens.shadows.sm,
  },
  imageLabel: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.sm,
    color: tokens.colors.textMuted,
    marginBottom: tokens.spacing[2],
  },
  previewImage: {
    width: '100%',
    height: '100%',
  },
  loader: {
    alignItems: 'center',
    marginBottom: tokens.spacing[6],
  },
  loaderRing: {
    width: 70,
    height: 70,
    borderRadius: tokens.radii.full,
    borderWidth: 4,
    borderColor: tokens.colors.brand[100],
    borderTopColor: tokens.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loaderIcon: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loaderIconText: {
    fontSize: tokens.typography.size['3xl'],
    color: tokens.colors.primary,
  },
  loaderIndicator: {
    position: 'absolute',
  },
  message: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.lg,
    fontWeight: tokens.typography.weight.semiBold,
    color: tokens.colors.textPrimary,
  },
  messageSub: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.sm,
    color: tokens.colors.textSecondary,
    marginTop: tokens.spacing[2],
    textAlign: 'center',
  },
  errorCard: {
    width: SCREEN_WIDTH - tokens.spacing[6] * 2,
    backgroundColor: tokens.colors.surface,
    borderWidth: 1,
    borderColor: tokens.colors.semantic.infected,
    borderRadius: tokens.radii.lg,
    padding: tokens.spacing[5],
    alignItems: 'center',
    gap: tokens.spacing[3],
  },
  errorTitle: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.lg,
    fontWeight: tokens.typography.weight.semiBold,
    color: tokens.colors.textPrimary,
    textAlign: 'center',
  },
  errorMessage: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.sm,
    color: tokens.colors.textSecondary,
    textAlign: 'center',
  },
  errorButton: {
    alignSelf: 'stretch',
  },
});