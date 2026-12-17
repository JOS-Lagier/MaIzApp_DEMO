/**
 * MaIzApp Demo - Datos estáticos de la cola e historial
 *
 * Simula envíos pendientes de Wi-Fi (cola offline) y diagnósticos
 * guardados localmente. Usa imágenes locales de dataset_val para
 * que las tarjetas del historial no queden vacías.
 */

export type ThreatLevel = 'Sin amenazas' | 'Amenaza Media' | 'Amenaza Alta';
export type ControlMethod = 'ecological' | 'chemical';

export interface DiagnosisHistoryEntry {
  id: string;
  createdAt: string;
  imageUri: string | number;
  totalLeaves: number;
  infectedLeaves: number;
  healthyLeaves: number;
  affectionPercentage: number;
  threatLevel: ThreatLevel;
  controlMethod: ControlMethod;
  maskedImageUri: string | number;
  // Demo-specific fields for the diagnosis result screen
  afeccionesEncontradas?: string[];
  descripcion?: string;
  solucionEspecifica?: string;
  recomendacionesFuturas?: string[];
  healthyLabel?: string;
  infectedLabel?: string;
}

export const MOCK_QUEUE_DATA: DiagnosisHistoryEntry[] = [
  {
    id: 'queue-001',
    createdAt: '2026-12-05T08:30:00Z',
    imageUri: require('../../assets/dataset/20250817_130419.jpg'),
    maskedImageUri: require('../../assets/dataset/masked_20250817_130419.jpg'),
    totalLeaves: 12,
    infectedLeaves: 5,
    healthyLeaves: 7,
    affectionPercentage: 42,
    threatLevel: 'Amenaza Alta',
    controlMethod: 'ecological',
    afeccionesEncontradas: [
      'Total de hojas analizadas: 12',
      'Hojas infectadas (gusano cogollero): 5',
      'Hojas sanas: 7',
      'Porcentaje de afección: 42%',
      'Nivel de amenaza: Amenaza Alta',
    ],
    descripcion:
      'La afección es menor al 60%. Aplica control físico y botánico con recetas paso a paso para reducir la población del gusano cogollero sin dañar el cultivo.',
    solucionEspecifica:
      'Mezcla de Ceniza y Cal (Control Físico): Tamizar la ceniza y la cal para eliminar grumos. Mezclar ambos ingredientes en seco hasta homogeneizar. Aplicación: Colocar una pizca de 5 a 10 g directamente en el cogollo. Repetir la aplicación cada 8 días o después de una lluvia fuerte.; Extracto de Aceite de Neem (Control Botánico): Mezclar el aceite de neem con el jabón biodegradable para emulsionar. Diluir la mezcla en 1 litro de agua y agitar hasta integrar. Aplicación: Realizar aspersión dirigida al cogollo al amanecer o al atardecer. Evitar aplicar entre las 11:00 AM y las 4:00 PM.',
    recomendacionesFuturas: [
      'Revisar los cogollos cada 8 días para detectar nuevas larvas.',
      'Retirar y destruir manualmente las larvas y hojas más dañadas.',
      'Mantener el cultivo libre de malezas que sirvan de refugio a la plaga.',
    ],
  },
  {
    id: 'queue-002',
    createdAt: '2026-12-04T14:15:00Z',
    imageUri: require('../../assets/dataset/20250817_130421.jpg'),
    maskedImageUri: require('../../assets/dataset/20250817_130421.jpg'),
    totalLeaves: 9,
    infectedLeaves: 1,
    healthyLeaves: 8,
    affectionPercentage: 11,
    threatLevel: 'Amenaza Media',
    controlMethod: 'ecological',
    afeccionesEncontradas: [
      'Total de hojas analizadas: 9',
      'Hojas infectadas (gusano cogollero): 1',
      'Hojas sanas: 8',
      'Porcentaje de afección: 11%',
      'Nivel de amenaza: Amenaza Media',
    ],
    descripcion:
      'La afección es menor al 60%. Aplica control físico y botánico con recetas paso a paso para reducir la población del gusano cogollero sin dañar el cultivo.',
    solucionEspecifica:
      'Mezcla de Ceniza y Cal (Control Físico): Tamizar la ceniza y la cal para eliminar grumos. Mezclar ambos ingredientes en seco hasta homogeneizar. Aplicación: Colocar una pizca de 5 a 10 g directamente en el cogollo. Repetir la aplicación cada 8 días o después de una lluvia fuerte.; Extracto de Aceite de Neem (Control Botánico): Mezclar el aceite de neem con el jabón biodegradable para emulsionar. Diluir la mezcla en 1 litro de agua y agitar hasta integrar. Aplicación: Realizar aspersión dirigida al cogollo al amanecer o al atardecer. Evitar aplicar entre las 11:00 AM y las 4:00 PM.',
    recomendacionesFuturas: [
      'Revisar los cogollos cada 8 días para detectar nuevas larvas.',
      'Retirar y destruir manualmente las larvas y hojas más dañadas.',
      'Mantener el cultivo libre de malezas que sirvan de refugio a la plaga.',
    ],
  },
  {
    id: 'queue-003',
    createdAt: '2026-12-03T10:00:00Z',
    imageUri: require('../../assets/dataset/20250817_130423.jpg'),
    maskedImageUri: require('../../assets/dataset/20250817_130423.jpg'),
    totalLeaves: 15,
    infectedLeaves: 0,
    healthyLeaves: 15,
    affectionPercentage: 0,
    threatLevel: 'Sin amenazas',
    controlMethod: 'ecological',
    afeccionesEncontradas: [
      'Total de hojas analizadas: 15',
      'Hojas infectadas (gusano cogollero): 0',
      'Hojas sanas: 15',
      'Porcentaje de afección: 0%',
      'Nivel de amenaza: Sin amenazas',
    ],
    descripcion:
      'No se detectaron signos de gusano cogollero en las hojas analizadas. El cultivo se encuentra sano.',
    solucionEspecifica: 'No se requiere tratamiento. Continuar con monitoreo preventivo.',
    recomendacionesFuturas: [
      'Mantener monitoreo semanal del cultivo.',
      'Aplicar prácticas de manejo integrado de plagas preventivas.',
      'Mantener el cultivo libre de malezas.',
    ],
  },
  {
    id: 'queue-004',
    createdAt: '2026-12-02T16:45:00Z',
    imageUri: require('../../assets/dataset/20250817_130425.jpg'),
    maskedImageUri: require('../../assets/dataset/20250817_130425.jpg'),
    totalLeaves: 10,
    infectedLeaves: 7,
    healthyLeaves: 3,
    affectionPercentage: 70,
    threatLevel: 'Amenaza Alta',
    controlMethod: 'chemical',
    afeccionesEncontradas: [
      'Total de hojas analizadas: 10',
      'Hojas infectadas (gusano cogollero): 7',
      'Hojas sanas: 3',
      'Porcentaje de afección: 70%',
      'Nivel de amenaza: Amenaza Alta',
    ],
    descripcion:
      'La afección es igual o mayor al 60%. Usa productos selectivos con la dosificación indicada y refuerza el monitoreo del cultivo.',
    solucionEspecifica:
      'Spinosad (Spintor 12 SC) (Spinosad): 150 a 200 ml por hectárea. Aplicar con adherente en horas frescas y dirigir la boquilla al centro del cogollo.; Chlorantraniliprole (Coragen) (Chlorantraniliprole): 100 a 150 ml por hectárea. Aplicar con adherente en horas frescas y dirigir la boquilla al centro del cogollo.',
    recomendacionesFuturas: [
      'Rotar ingredientes activos para evitar resistencia de la plaga.',
      'Monitorear el cultivo cada 5 días.',
      'Aplicar con adherente en horas frescas.',
      'Apuntar la boquilla al centro del cogollo.',
    ],
  },
  {
    id: 'queue-005',
    createdAt: '2026-12-01T09:20:00Z',
    imageUri: require('../../assets/dataset/20250817_130426.jpg'),
    maskedImageUri: require('../../assets/dataset/20250817_130426.jpg'),
    totalLeaves: 8,
    infectedLeaves: 3,
    healthyLeaves: 5,
    affectionPercentage: 38,
    threatLevel: 'Amenaza Media',
    controlMethod: 'ecological',
    afeccionesEncontradas: [
      'Total de hojas analizadas: 8',
      'Hojas infectadas (gusano cogollero): 3',
      'Hojas sanas: 5',
      'Porcentaje de afección: 38%',
      'Nivel de amenaza: Amenaza Media',
    ],
    descripcion:
      'La afección es menor al 60%. Aplica control físico y botánico con recetas paso a paso para reducir la población del gusano cogollero sin dañar el cultivo.',
    solucionEspecifica:
      'Mezcla de Ceniza y Cal (Control Físico): Tamizar la ceniza y la cal para eliminar grumos. Mezclar ambos ingredientes en seco hasta homogeneizar. Aplicación: Colocar una pizca de 5 a 10 g directamente en el cogollo. Repetir la aplicación cada 8 días o después de una lluvia fuerte.; Extracto de Aceite de Neem (Control Botánico): Mezclar el aceite de neem con el jabón biodegradable para emulsionar. Diluir la mezcla en 1 litro de agua y agitar hasta integrar. Aplicación: Realizar aspersión dirigida al cogollo al amanecer o al atardecer. Evitar aplicar entre las 11:00 AM y las 4:00 PM.',
    recomendacionesFuturas: [
      'Revisar los cogollos cada 8 días para detectar nuevas larvas.',
      'Retirar y destruir manualmente las larvas y hojas más dañadas.',
      'Mantener el cultivo libre de malezas que sirvan de refugio a la plaga.',
    ],
  },
];

/**
 * Diagnóstico demo que replica el diseño del archivo Figma.
 * Se accede directamente desde el botón "Diagnosticar Cultivo".
 */
export const FIGMA_DEMO_DIAGNOSIS: DiagnosisHistoryEntry = {
  id: 'figma-demo',
  createdAt: new Date().toISOString(),
  imageUri: require('../../assets/dataset/20250817_130419.jpg'),
  maskedImageUri: require('../../assets/dataset/masked_20250817_130419.jpg'),
  totalLeaves: 10,
  infectedLeaves: 4,
  healthyLeaves: 6,
  affectionPercentage: 40,
  threatLevel: 'Amenaza Media',
  controlMethod: 'ecological',
  afeccionesEncontradas: [
    'Gusano Cogollero, Hoja',
    'Roya (60%)',
    'Gusano Cogollero (40%)',
  ],
  descripcion:
    'Se detectaron daños por mordeduras en las hojas, pérdida de área foliar y una gran cantidad de excremento.',
  solucionEspecifica:
    'Aplicación de insecticida ecológico a base de Neem, con una dosificación de 3 ml/L de agua. Aplicar cada 7 días.',
  recomendacionesFuturas: [
    'Continuar con el monitoreo del cultivo cada 7 días.',
    'Retirar manualmente las larvas y hojas más dañadas.',
    'Mantener el cultivo libre de malezas que sirvan de refugio a la plaga.',
  ],
  healthyLabel: 'Roya',
  infectedLabel: 'Gusano Cogollero',
};

export function getQueueItemById(id: string): DiagnosisHistoryEntry | undefined {
  return MOCK_QUEUE_DATA.find((item) => item.id === id);
}

export function getDiagnosisById(id: string): DiagnosisHistoryEntry | undefined {
  if (id === FIGMA_DEMO_DIAGNOSIS.id) {
    return FIGMA_DEMO_DIAGNOSIS;
  }
  return MOCK_QUEUE_DATA.find((item) => item.id === id);
}

// El historial usa la misma data que la cola para esta demo
export const MOCK_HISTORY_DATA: DiagnosisHistoryEntry[] = MOCK_QUEUE_DATA;
