/**
 * MaIzApp Demo - Layout raíz (Expo Router)
 *
 * Configura el navegador de pilas (Stack) para las rutas de la app.
 * Versión simplificada sin SQLite ni DiagnosisProvider.
 */

import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'default',
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Menú Principal' }} />
      <Stack.Screen
        name="queue"
        options={{ title: 'Cola de diagnósticos' }}
      />
      <Stack.Screen
        name="history"
        options={{ title: 'Historial de diagnósticos' }}
      />
      <Stack.Screen
        name="diagnose/capture"
        options={{ title: 'Capturar hoja' }}
      />
      <Stack.Screen
        name="diagnose/processing"
        options={{ title: 'Procesando...', headerShown: false }}
      />
      <Stack.Screen
        name="diagnose/[id]"
        options={{ title: 'Reporte de diagnóstico', headerShown: false }}
      />
    </Stack>
  );
}