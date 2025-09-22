import { useState, useEffect, useCallback } from 'react';
import { epidemiologyService } from '../services/epidemiologyService';
import type { 
  Alert, 
  MetricData, 
  ProvinceData, 
  TrendData, 
  SystemStatus,
  EpidemiologicalRecord 
} from '../types/epidemiological';

interface UseEpidemiologyDataReturn {
  // Data
  alerts: Alert[];
  recentAlerts: Alert[];
  metrics: MetricData[];
  trendData: TrendData[];
  specialtyData: { specialty: string; cases: number; change: number }[];
  provinceData: ProvinceData[];
  systemStatus: SystemStatus | null;
  diseaseStructure: { specialty: string; category: string; group: string; diseases: string[] }[];
  
  // Loading states
  alertsLoading: boolean;
  recentAlertsLoading: boolean;
  metricsLoading: boolean;
  trendDataLoading: boolean;
  specialtyDataLoading: boolean;
  provinceDataLoading: boolean;
  systemStatusLoading: boolean;
  diseaseStructureLoading: boolean;
  
  // Error states (only show real errors, not fallback usage)
  alertsError: string | null;
  recentAlertsError: string | null;
  metricsError: string | null;
  trendDataError: string | null;
  specialtyDataError: string | null;
  provinceDataError: string | null;
  systemStatusError: string | null;
  diseaseStructureError: string | null;
  
  // Functions
  refreshAlerts: () => Promise<void>;
  refreshRecentAlerts: () => Promise<void>;
  refreshMetrics: () => Promise<void>;
  refreshTrendData: () => Promise<void>;
  refreshSpecialtyData: () => Promise<void>;
  refreshProvinceData: () => Promise<void>;
  refreshSystemStatus: () => Promise<void>;
  refreshDiseaseStructure: () => Promise<void>;
  refreshAll: () => Promise<void>;
  
  getFilteredData: (filters: {
    specialty?: string;
    category?: string;
    group?: string;
    diseases?: string[];
    province?: string;
    startDate?: string;
    endDate?: string;
  }) => Promise<EpidemiologicalRecord[]>;
}

export function useEpidemiologyData(): UseEpidemiologyDataReturn {
  // Data states
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [recentAlerts, setRecentAlerts] = useState<Alert[]>([]);
  const [metrics, setMetrics] = useState<MetricData[]>([]);
  const [trendData, setTrendData] = useState<TrendData[]>([]);
  const [specialtyData, setSpecialtyData] = useState<{ specialty: string; cases: number; change: number }[]>([]);
  const [provinceData, setProvinceData] = useState<ProvinceData[]>([]);
  const [systemStatus, setSystemStatus] = useState<SystemStatus | null>(null);
  const [diseaseStructure, setDiseaseStructure] = useState<{ specialty: string; category: string; group: string; diseases: string[] }[]>([]);

  // Loading states
  const [alertsLoading, setAlertsLoading] = useState(true);
  const [recentAlertsLoading, setRecentAlertsLoading] = useState(true);
  const [metricsLoading, setMetricsLoading] = useState(true);
  const [trendDataLoading, setTrendDataLoading] = useState(true);
  const [specialtyDataLoading, setSpecialtyDataLoading] = useState(true);
  const [provinceDataLoading, setProvinceDataLoading] = useState(true);
  const [systemStatusLoading, setSystemStatusLoading] = useState(true);
  const [diseaseStructureLoading, setDiseaseStructureLoading] = useState(true);

  // Error states (only real errors, not fallback usage)
  const [alertsError, setAlertsError] = useState<string | null>(null);
  const [recentAlertsError, setRecentAlertsError] = useState<string | null>(null);
  const [metricsError, setMetricsError] = useState<string | null>(null);
  const [trendDataError, setTrendDataError] = useState<string | null>(null);
  const [specialtyDataError, setSpecialtyDataError] = useState<string | null>(null);
  const [provinceDataError, setProvinceDataError] = useState<string | null>(null);
  const [systemStatusError, setSystemStatusError] = useState<string | null>(null);
  const [diseaseStructureError, setDiseaseStructureError] = useState<string | null>(null);

  // Helper function to determine if error should be shown to user
  const isRealError = (error: unknown): boolean => {
    // Don't show fetch errors as user errors since we have fallbacks
    return false;
  };

  // Refresh functions
  const refreshAlerts = useCallback(async () => {
    setAlertsLoading(true);
    setAlertsError(null);
    const data = await epidemiologyService.getActiveAlerts();
    setAlerts(data);
    setAlertsLoading(false);
  }, []);

  const refreshRecentAlerts = useCallback(async () => {
    setRecentAlertsLoading(true);
    setRecentAlertsError(null);
    const data = await epidemiologyService.getRecentAlerts();
    setRecentAlerts(data);
    setRecentAlertsLoading(false);
  }, []);

  const refreshMetrics = useCallback(async () => {
    setMetricsLoading(true);
    setMetricsError(null);
    const data = await epidemiologyService.getKeyMetrics();
    setMetrics(data);
    setMetricsLoading(false);
  }, []);

  const refreshTrendData = useCallback(async () => {
    setTrendDataLoading(true);
    setTrendDataError(null);
    const data = await epidemiologyService.getTrendData();
    setTrendData(data);
    setTrendDataLoading(false);
  }, []);

  const refreshSpecialtyData = useCallback(async () => {
    setSpecialtyDataLoading(true);
    setSpecialtyDataError(null);
    const data = await epidemiologyService.getSpecialtyData();
    setSpecialtyData(data);
    setSpecialtyDataLoading(false);
  }, []);

  const refreshProvinceData = useCallback(async () => {
    setProvinceDataLoading(true);
    setProvinceDataError(null);
    const data = await epidemiologyService.getProvinceData();
    setProvinceData(data);
    setProvinceDataLoading(false);
  }, []);

  const refreshSystemStatus = useCallback(async () => {
    setSystemStatusLoading(true);
    setSystemStatusError(null);
    const data = await epidemiologyService.getSystemStatus();
    setSystemStatus(data);
    setSystemStatusLoading(false);
  }, []);

  const refreshDiseaseStructure = useCallback(async () => {
    setDiseaseStructureLoading(true);
    setDiseaseStructureError(null);
    const data = await epidemiologyService.getDiseaseStructure();
    setDiseaseStructure(data);
    setDiseaseStructureLoading(false);
  }, []);

  const refreshAll = useCallback(async () => {
    // Use Promise.allSettled to ensure all requests complete even if some fail
    await Promise.allSettled([
      refreshAlerts(),
      refreshRecentAlerts(),
      refreshMetrics(),
      refreshTrendData(),
      refreshSpecialtyData(),
      refreshProvinceData(),
      refreshSystemStatus(),
      refreshDiseaseStructure(),
    ]);
  }, [
    refreshAlerts,
    refreshRecentAlerts,
    refreshMetrics,
    refreshTrendData,
    refreshSpecialtyData,
    refreshProvinceData,
    refreshSystemStatus,
    refreshDiseaseStructure,
  ]);

  const getFilteredData = useCallback(async (filters: {
    specialty?: string;
    category?: string;
    group?: string;
    diseases?: string[];
    province?: string;
    startDate?: string;
    endDate?: string;
  }) => {
    return await epidemiologyService.getEpidemiologicalData(filters);
  }, []);

  // Initial data load
  useEffect(() => {
    refreshAll();
  }, [refreshAll]);

  return {
    // Data
    alerts,
    recentAlerts,
    metrics,
    trendData,
    specialtyData,
    provinceData,
    systemStatus,
    diseaseStructure,
    
    // Loading states
    alertsLoading,
    recentAlertsLoading,
    metricsLoading,
    trendDataLoading,
    specialtyDataLoading,
    provinceDataLoading,
    systemStatusLoading,
    diseaseStructureLoading,
    
    // Error states
    alertsError,
    recentAlertsError,
    metricsError,
    trendDataError,
    specialtyDataError,
    provinceDataError,
    systemStatusError,
    diseaseStructureError,
    
    // Functions
    refreshAlerts,
    refreshRecentAlerts,
    refreshMetrics,
    refreshTrendData,
    refreshSpecialtyData,
    refreshProvinceData,
    refreshSystemStatus,
    refreshDiseaseStructure,
    refreshAll,
    getFilteredData,
  };
}