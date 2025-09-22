export interface EpidemiologicalRecord {
  id: string;
  date: string;
  province: string;
  specialty: string;
  category: string;
  group: string;
  disease: string;
  cases: number;
  population: number;
  incidence_rate: number;
  created_at: string;
  updated_at: string;
}

export interface Alert {
  id: string;
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  specialty: string;
  category: string;
  group: string;
  province: string;
  timestamp: string;
  source: string;
  status: 'active' | 'resolved' | 'monitoring';
  created_at: string;
}

export interface MetricData {
  id: string;
  metric_name: string;
  metric_value: number;
  change_percentage?: number;
  period: string;
  province?: string;
  specialty?: string;
  created_at: string;
}

export interface ProvinceData {
  id: string;
  name: string;
  population: number;
  total_cases: number;
  incidence_rate: number;
  top_specialty: string;
  top_disease: string;
  trend: 'up' | 'down' | 'stable';
  risk_level: 'low' | 'medium' | 'high' | 'critical';
  infectious_diseases: number;
  chronic_diseases: number;
  environmental_health: number;
  occupational_health: number;
  updated_at: string;
}

export interface TrendData {
  id: string;
  month: string;
  disease: string;
  cases: number;
  province?: string;
  specialty: string;
  created_at: string;
}

export interface SystemStatus {
  status: 'operational' | 'warning' | 'critical';
  last_update: string;
  total_alerts: number;
  critical_alerts: number;
}