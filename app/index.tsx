/**
 * MaIzApp Demo - Pantalla: Menú Principal
 *
 * app/index.tsx
 *
 * Menú principal con barra superior (menú, logo, avatar) y tres accesos:
 * - Diagnosticar Cultivo (va directo al reporte del Figma)
 * - Historial de diagnósticos
 * - Cola de diagnósticos
 */

import { StatusBar } from 'expo-status-bar';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { tokens } from '@/theme/tokens';

export default function IndexScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      <View style={styles.background}>
        {/* Barra superior */}
        <View style={styles.topBar}>
          <Pressable style={styles.iconButton}>
            <Ionicons name="menu" size={24} color={tokens.colors.textPrimary} />
          </Pressable>

          <View style={styles.logoContainer}>
            <Image
              source={require('../assets/logo.png')}
              style={styles.logoImage}
              resizeMode="contain"
            />
            <Text style={styles.logoLabel}>MaIzApp</Text>
          </View>

          <View style={styles.avatar}>
            <Ionicons name="person" size={18} color={tokens.colors.textInverse} />
            <View style={styles.avatarBadge}>
              <Ionicons name="leaf" size={8} color={tokens.colors.textInverse} />
            </View>
          </View>
        </View>

        <View style={styles.content}>
          <Text style={styles.appTitle}>¿Qué haremos hoy?</Text>

          <View style={styles.buttons}>
            <Pressable
              style={({ pressed }) => [
                styles.menuButton,
                styles.primaryButton,
                pressed && styles.pressed,
              ]}
              onPress={() => router.push('/diagnose/figma-demo')}
            >
              <Ionicons name="leaf" size={22} color={tokens.colors.textInverse} />
              <Text style={styles.primaryButtonText}>Diagnosticar Cultivo</Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.menuButton,
                styles.secondaryButton,
                pressed && styles.pressed,
              ]}
              onPress={() => router.push('/history')}
            >
              <Ionicons name="time-outline" size={22} color={tokens.colors.primary} />
              <Text style={styles.secondaryButtonText}>Historial de diagnósticos</Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.menuButton,
                styles.secondaryButton,
                pressed && styles.pressed,
              ]}
              onPress={() => router.push('/queue')}
            >
              <Ionicons name="download-outline" size={22} color={tokens.colors.primary} />
              <Text style={styles.secondaryButtonText}>Cola de diagnósticos</Text>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>1</Text>
              </View>
            </Pressable>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>MVP · Gusano cogollero (Veracruz)</Text>
            <Text style={styles.demoText}>Versión Demo - Solo Navegación</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: tokens.colors.background,
  },
  background: {
    flex: 1,
    backgroundColor: tokens.colors.background,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: tokens.spacing[5],
    paddingTop: tokens.spacing[10],
    paddingBottom: tokens.spacing[4],
  },
  iconButton: {
    padding: tokens.spacing[1],
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: tokens.spacing[2],
  },
  logoImage: {
    width: 32,
    height: 32,
  },
  logoLabel: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.base,
    fontWeight: tokens.typography.weight.bold,
    color: tokens.colors.primary,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: tokens.radii.full,
    backgroundColor: tokens.colors.neutral[400],
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarBadge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 16,
    height: 16,
    borderRadius: tokens.radii.full,
    backgroundColor: tokens.colors.semantic.healthy,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: tokens.colors.textInverse,
  },
  content: {
    flex: 1,
    paddingHorizontal: tokens.spacing[6],
    paddingTop: tokens.spacing[6],
    justifyContent: 'flex-start',
    width: '100%',
  },
  appTitle: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.xl,
    fontWeight: tokens.typography.weight.semiBold,
    color: tokens.colors.textPrimary,
    textAlign: 'center',
    marginBottom: tokens.spacing[8],
  },
  buttons: {
    gap: tokens.spacing[3],
    width: '100%',
  },
  menuButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: tokens.spacing[3],
    paddingVertical: tokens.spacing[4],
    paddingHorizontal: tokens.spacing[4],
    borderRadius: tokens.radii.md,
    width: '100%',
  },
  primaryButton: {
    backgroundColor: tokens.colors.primary,
    ...tokens.shadows.md,
  },
  primaryButtonText: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.base,
    fontWeight: tokens.typography.weight.semiBold,
    color: tokens.colors.textInverse,
    flex: 1,
  },
  secondaryButton: {
    borderWidth: 1.5,
    borderColor: tokens.colors.primary,
    backgroundColor: tokens.colors.surfaceElevated,
  },
  secondaryButtonText: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.base,
    fontWeight: tokens.typography.weight.semiBold,
    color: tokens.colors.primary,
    flex: 1,
  },
  badge: {
    minWidth: 20,
    height: 20,
    borderRadius: tokens.radii.full,
    backgroundColor: tokens.colors.semantic.infected,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.xs,
    fontWeight: tokens.typography.weight.bold,
    color: tokens.colors.textInverse,
  },
  pressed: {
    opacity: 0.85,
  },
  footer: {
    alignItems: 'center',
    marginTop: 'auto',
    marginBottom: tokens.spacing[4],
  },
  footerText: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.sm,
    color: tokens.colors.textMuted,
  },
  demoText: {
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.size.xs,
    color: tokens.colors.textMuted,
    marginTop: tokens.spacing[1],
  },
});
