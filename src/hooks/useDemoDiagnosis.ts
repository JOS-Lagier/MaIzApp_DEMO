/**
 * MaIzApp Demo - Hook para simular el flujo de diagnóstico
 *
 * Simula el procesamiento sin modelos de IA reales.
 */

import { useState, useCallback } from 'react';
import { router } from 'expo-router';
import { MOCK_QUEUE_DATA, type DiagnosisHistoryEntry } from '@/data/mockQueueData';

export function useDemoDiagnosis() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [localDiagnosis, setLocalDiagnosis] = useState<DiagnosisHistoryEntry | null>(null);

  const runDiagnosis = useCallback(async (imageUri: string): Promise<DiagnosisHistoryEntry | null> => {
    setIsProcessing(true);
    
    // Simulate processing delay (2-3 seconds)
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    // Pick a random mock diagnosis result
    const randomIndex = Math.floor(Math.random() * MOCK_QUEUE_DATA.length);
    const diagnosis = MOCK_QUEUE_DATA[randomIndex];
    
    // Create a new entry with the selected image
    const newDiagnosis: DiagnosisHistoryEntry = {
      ...diagnosis,
      id: `demo-${Date.now()}`,
      createdAt: new Date().toISOString(),
      imageUri,
      maskedImageUri: diagnosis.maskedImageUri, // Use the pre-made masked image from mock data
    };
    
    setLocalDiagnosis(newDiagnosis);
    setIsProcessing(false);
    
    return newDiagnosis;
  }, []);

  const clearDiagnosis = useCallback(() => {
    setLocalDiagnosis(null);
  }, []);

  return {
    isProcessing,
    localDiagnosis,
    runDiagnosis,
    clearDiagnosis,
  };
}

// Demo image URIs for the capture screen
export const DEMO_IMAGES = [
  'https://images.unsplash.com/photo-1617167289662-81cb97e50661?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1590478820389-6919eafc3006?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1625245762479-a0217b53632e?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1611124875545-81b788ca8f1f?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1574322418347-224b1a62d4a9?q=80&w=800&auto=format&fit=crop',
];

export function pickRandomDemoImage(): string {
  return DEMO_IMAGES[Math.floor(Math.random() * DEMO_IMAGES.length)];
}