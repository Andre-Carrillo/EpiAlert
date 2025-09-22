import { epidemiologyService } from '../services/epidemiologyService';
import { projectId, publicAnonKey } from '../utils/supabase/info';

const API_BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-c5ae8de3`;

async function initializeSampleData() {
  try {
    console.log('Inicializando datos de muestra para San Martín...');
    
    const response = await fetch(`${API_BASE_URL}/init-sample-data`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const result = await response.json();
    console.log('Resultado:', result);
    
    // También podemos inicializar datos adicionales aquí
    await initializeAdditionalData();
    
    console.log('✅ Datos de muestra inicializados correctamente');
  } catch (error) {
    console.error('❌ Error al inicializar datos de muestra:', error);
  }
}

async function initializeAdditionalData() {
  // Puedes agregar aquí la lógica para crear datos adicionales
  // Por ejemplo, alertas de muestra, datos geográficos, etc.
  console.log('Inicializando datos adicionales...');
}

// Función para ser llamada desde el componente de desarrollo
export { initializeSampleData };