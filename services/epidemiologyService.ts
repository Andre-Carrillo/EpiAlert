import { supabase } from '../utils/supabase/client';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import type { 
  EpidemiologicalRecord, 
  Alert, 
  MetricData, 
  ProvinceData, 
  TrendData, 
  SystemStatus 
} from '../types/epidemiological';

const API_BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-c5ae8de3`;

// Mock data for fallback when backend is not available
const mockAlerts: Alert[] = [
  {
    id: '1',
    title: 'Aumento Estacional de Influenza',
    description: 'Incremento significativo en casos de influenza en múltiples provincias de San Martín. Hospitalizaciones aumentaron 35% respecto al mes anterior.',
    severity: 'high',
    specialty: 'Enfermedades Infecciosas',
    category: 'Infecciones Respiratorias',
    group: 'Respiratorias Virales',
    province: 'Tarapoto',
    timestamp: new Date('2024-12-14T10:30:00').toISOString(),
    source: 'Vigilancia de Enfermedades Infecciosas',
    status: 'active',
    created_at: new Date('2024-12-14T10:30:00').toISOString()
  },
  {
    id: '2',
    title: 'Incremento en Complicaciones Diabéticas',
    description: 'Aumento de casos de cetoacidosis diabética reportados. Podría estar vinculado a cambios dietéticos navideños y adherencia a medicamentos.',
    severity: 'medium',
    specialty: 'Enfermedades Crónicas',
    category: 'Trastornos Metabólicos',
    group: 'Diabetes',
    province: 'Moyobamba',
    timestamp: new Date('2024-12-13T16:45:00').toISOString(),
    source: 'Departamento de Endocrinología',
    status: 'active',
    created_at: new Date('2024-12-13T16:45:00').toISOString()
  }
];

const mockMetrics: MetricData[] = [
  {
    id: '1',
    metric_name: "Total Casos Mensuales",
    metric_value: 17400,
    change_percentage: 5.8,
    period: "monthly",
    created_at: new Date().toISOString()
  },
  {
    id: '2',
    metric_name: "Grupos de Enfermedades Activos",
    metric_value: 24,
    change_percentage: -2.1,
    period: "monthly",
    created_at: new Date().toISOString()
  },
  {
    id: '3',
    metric_name: "Especialidades de Alto Riesgo",
    metric_value: 3,
    change_percentage: 15.4,
    period: "monthly",
    created_at: new Date().toISOString()
  },
  {
    id: '4',
    metric_name: "Meses Desde Última Alerta Crítica",
    metric_value: 2,
    period: "monthly",
    created_at: new Date().toISOString()
  }
];

const mockSpecialtyData = [
  { specialty: 'Enfermedades Infecciosas', cases: 4580, change: 12.5 },
  { specialty: 'Enfermedades Crónicas', cases: 8920, change: -3.2 },
  { specialty: 'Salud Ambiental', cases: 2340, change: 8.7 },
  { specialty: 'Salud Ocupacional', cases: 1560, change: -1.4 }
];

const mockProvinceData: ProvinceData[] = [
  {
    id: '1',
    name: 'Tarapoto',
    population: 125000,
    total_cases: 3247,
    incidence_rate: 25.98,
    top_specialty: 'Enfermedades Infecciosas',
    top_disease: 'Influenza',
    trend: 'up',
    risk_level: 'high',
    infectious_diseases: 1890,
    chronic_diseases: 980,
    environmental_health: 267,
    occupational_health: 110,
    updated_at: new Date().toISOString()
  },
  {
    id: '2',
    name: 'Moyobamba',
    population: 89000,
    total_cases: 2145,
    incidence_rate: 24.10,
    top_specialty: 'Enfermedades Crónicas',
    top_disease: 'Diabetes',
    trend: 'stable',
    risk_level: 'medium',
    infectious_diseases: 567,
    chronic_diseases: 1234,
    environmental_health: 234,
    occupational_health: 110,
    updated_at: new Date().toISOString()
  }
];

const mockTrendData: TrendData[] = [
  { id: '1', month: '2024-01', disease: 'influenza', cases: 1250, specialty: 'Enfermedades Infecciosas', created_at: new Date().toISOString() },
  { id: '2', month: '2024-02', disease: 'influenza', cases: 1180, specialty: 'Enfermedades Infecciosas', created_at: new Date().toISOString() },
  { id: '3', month: '2024-03', disease: 'influenza', cases: 980, specialty: 'Enfermedades Infecciosas', created_at: new Date().toISOString() },
];

const mockSystemStatus: SystemStatus = {
  status: 'operational',
  last_update: new Date().toISOString(),
  total_alerts: 2,
  critical_alerts: 0
};

const mockDiseaseStructure = [
  {
    specialty: "Enfermedades Infecciosas",
    category: "Infecciones Respiratorias",
    group: "Respiratorias Virales",
    diseases: ["Influenza A", "Influenza B", "COVID-19", "VRS", "Resfriado Común"]
  },
  {
    specialty: "Enfermedades Infecciosas",
    category: "Infecciones Respiratorias", 
    group: "Respiratorias Bacterianas",
    diseases: ["Neumonía", "Tuberculosis", "Tos Ferina", "Faringitis Estreptocócica"]
  },
  {
    specialty: "Enfermedades Crónicas",
    category: "Cardiovascular",
    group: "Enfermedades Cardíacas",
    diseases: ["Enfermedad Coronaria", "Insuficiencia Cardíaca", "Hipertensión", "Accidente Cerebrovascular"]
  },
  {
    specialty: "Salud Ambiental",
    category: "Relacionado con Calidad del Aire",
    group: "Condiciones Respiratorias",
    diseases: ["Asma", "EPOC", "Cáncer de Pulmón", "Neumoconiosis"]
  }
];

class EpidemiologyService {
  private async fetchFromServer(endpoint: string, options: RequestInit = {}) {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`,
          'Content-Type': 'application/json',
          ...options.headers,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return response.json();
    } catch (error) {
      console.log(`Backend not available for ${endpoint}, using mock data`);
      throw error;
    }
  }

  // Obtener alertas activas
  async getActiveAlerts(): Promise<Alert[]> {
    try {
      return await this.fetchFromServer('/alerts/active');
    } catch (error) {
      console.log('Using mock active alerts');
      return mockAlerts.filter(alert => alert.status === 'active');
    }
  }

  // Obtener alertas recientes
  async getRecentAlerts(limit: number = 10): Promise<Alert[]> {
    try {
      return await this.fetchFromServer(`/alerts/recent?limit=${limit}`);
    } catch (error) {
      console.log('Using mock recent alerts');
      return mockAlerts.slice(0, limit);
    }
  }

  // Obtener métricas clave
  async getKeyMetrics(): Promise<MetricData[]> {
    try {
      return await this.fetchFromServer('/metrics/key');
    } catch (error) {
      console.log('Using mock metrics');
      return mockMetrics;
    }
  }

  // Obtener datos de tendencias
  async getTrendData(months: number = 12): Promise<TrendData[]> {
    try {
      return await this.fetchFromServer(`/trends?months=${months}`);
    } catch (error) {
      console.log('Using mock trend data');
      return mockTrendData;
    }
  }

  // Obtener datos por especialidad
  async getSpecialtyData(): Promise<{ specialty: string; cases: number; change: number }[]> {
    try {
      return await this.fetchFromServer('/data/specialty');
    } catch (error) {
      console.log('Using mock specialty data');
      return mockSpecialtyData;
    }
  }

  // Obtener datos geográficos
  async getProvinceData(): Promise<ProvinceData[]> {
    try {
      return await this.fetchFromServer('/data/geographic');
    } catch (error) {
      console.log('Using mock province data');
      return mockProvinceData;
    }
  }

  // Obtener registros epidemiológicos con filtros
  async getEpidemiologicalData(filters: {
    specialty?: string;
    category?: string;
    group?: string;
    diseases?: string[];
    province?: string;
    startDate?: string;
    endDate?: string;
  } = {}): Promise<EpidemiologicalRecord[]> {
    try {
      const queryParams = new URLSearchParams();
      
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          if (Array.isArray(value)) {
            queryParams.append(key, value.join(','));
          } else {
            queryParams.append(key, value.toString());
          }
        }
      });

      const query = queryParams.toString();
      return await this.fetchFromServer(`/data/epidemiological${query ? `?${query}` : ''}`);
    } catch (error) {
      console.log('Using mock epidemiological data');
      return []; // Return empty array for mock epidemiological data
    }
  }

  // Obtener estado del sistema
  async getSystemStatus(): Promise<SystemStatus> {
    try {
      return await this.fetchFromServer('/system/status');
    } catch (error) {
      console.log('Using mock system status');
      return mockSystemStatus;
    }
  }

  // Crear nueva alerta
  async createAlert(alert: Omit<Alert, 'id' | 'created_at'>): Promise<Alert> {
    try {
      return await this.fetchFromServer('/alerts', {
        method: 'POST',
        body: JSON.stringify(alert),
      });
    } catch (error) {
      console.log('Cannot create alert - backend not available');
      throw new Error('Backend no disponible para crear alertas');
    }
  }

  // Actualizar estado de alerta
  async updateAlertStatus(alertId: string, status: Alert['status']): Promise<Alert> {
    try {
      return await this.fetchFromServer(`/alerts/${alertId}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
    } catch (error) {
      console.log('Cannot update alert status - backend not available');
      throw new Error('Backend no disponible para actualizar alertas');
    }
  }

  // Obtener estructura de enfermedades
  async getDiseaseStructure(): Promise<{
    specialty: string;
    category: string;
    group: string;
    diseases: string[];
  }[]> {
    try {
      return await this.fetchFromServer('/data/disease-structure');
    } catch (error) {
      console.log('Using mock disease structure');
      return mockDiseaseStructure;
    }
  }
}

export const epidemiologyService = new EpidemiologyService();