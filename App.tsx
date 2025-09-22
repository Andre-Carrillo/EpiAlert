import { useState, useEffect } from "react";
import { AlertBanner } from "./components/AlertBanner";
import { SystemHeader } from "./components/SystemHeader";
import { MetricsCards } from "./components/MetricsCards";
import { TrendChart } from "./components/TrendChart";
import { AlertFeed } from "./components/AlertFeed";
import { GeographicOverview } from "./components/GeographicOverview";
import { DiseaseFilter } from "./components/DiseaseFilter";
import { Dashboard } from "./components/Dashboard";
import { DatabaseInitializer } from "./components/DatabaseInitializer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Alert, AlertTitle, AlertDescription } from "./components/ui/alert";
import { Button } from "./components/ui/button";
import { Settings } from "lucide-react";
import { useEpidemiologyData } from "./hooks/useEpidemiologyData";

type CurrentPage = 'overview' | 'dashboard' | 'database-setup';

export default function App() {
  const [currentPage, setCurrentPage] = useState<CurrentPage>('overview');
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [showDatabaseSetup, setShowDatabaseSetup] = useState(false);
  
  // Use epidemiology data hook
  const {
    alerts,
    systemStatus,
    diseaseStructure,
    refreshAll,
    systemStatusLoading,
    systemStatusError,
    diseaseStructureLoading,
    diseaseStructureError
  } = useEpidemiologyData();
  
  // Disease filter state
  const [selectedSpecialty, setSelectedSpecialty] = useState<string | undefined>();
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>();
  const [selectedGroup, setSelectedGroup] = useState<string | undefined>();
  const [selectedDiseases, setSelectedDiseases] = useState<string[]>([]);

  const handleRefresh = async () => {
    setLastUpdate(new Date());
    try {
      await refreshAll();
    } catch (error) {
      console.error('Error al actualizar datos:', error);
    }
  };

  const handleDashboardClick = () => {
    setCurrentPage('dashboard');
  };

  const handleBackToOverview = () => {
    setCurrentPage('overview');
  };

  const handleDatabaseSetup = () => {
    setShowDatabaseSetup(!showDatabaseSetup);
  };

  const handleDatabaseInitialized = async () => {
    // Refresh all data after database initialization
    await handleRefresh();
    setShowDatabaseSetup(false);
  };

  const handleSpecialtyChange = (specialty: string | undefined) => {
    setSelectedSpecialty(specialty);
    setSelectedCategory(undefined);
    setSelectedGroup(undefined);
    setSelectedDiseases([]);
  };

  const handleCategoryChange = (category: string | undefined) => {
    setSelectedCategory(category);
    setSelectedGroup(undefined);
    setSelectedDiseases([]);
  };

  const handleGroupChange = (group: string | undefined) => {
    setSelectedGroup(group);
    setSelectedDiseases([]);
  };

  const handleDiseaseToggle = (disease: string) => {
    setSelectedDiseases(prev => 
      prev.includes(disease)
        ? prev.filter(d => d !== disease)
        : [...prev, disease]
    );
  };

  const handleClearFilters = () => {
    setSelectedSpecialty(undefined);
    setSelectedCategory(undefined);
    setSelectedGroup(undefined);
    setSelectedDiseases([]);
  };

  // Get system status from data
  const systemStatusValue = systemStatus?.status || 'operational';

  // Render Dashboard page
  if (currentPage === 'dashboard') {
    return <Dashboard onBack={handleBackToOverview} />;
  }

  // Get current alert from alerts data
  const currentAlert = alerts.length > 0 ? {
    level: alerts[0].severity as 'low' | 'medium' | 'high' | 'critical',
    title: alerts[0].title,
    description: alerts[0].description,
    region: alerts[0].province ? `${alerts[0].province}, San Martín, Perú` : 'Departamento de San Martín, Perú',
    timestamp: new Date(alerts[0].timestamp)
  } : {
    level: 'high' as const,
    title: 'Alerta de Vigilancia Multi-Enfermedad - Detección de Patrones Estacionales',
    description: 'Los sistemas de vigilancia han detectado aumentos estacionales esperados en múltiples categorías de enfermedades en San Martín. Los protocolos de monitoreo mejorados están activos para enfermedades infecciosas y complicaciones de enfermedades crónicas.',
    region: 'Departamento de San Martín, Perú',
    timestamp: new Date('2024-12-14T10:30:00')
  };

  return (
    <div className="min-h-screen bg-background">
      <SystemHeader 
        systemStatus={systemStatusValue}
        lastUpdate={lastUpdate}
        onRefresh={handleRefresh}
        onDashboardClick={handleDashboardClick}
        onDatabaseSetup={handleDatabaseSetup}
      />
      
      <div className="container mx-auto p-6 space-y-6">
        {/* Database Setup Panel */}
        {showDatabaseSetup && (
          <DatabaseInitializer onInitialized={handleDatabaseInitialized} />
        )}

        {/* System Status Error */}
        {systemStatusError && (
          <Alert variant="destructive">
            <AlertTitle>Error del Sistema</AlertTitle>
            <AlertDescription>
              No se pudo cargar el estado del sistema: {systemStatusError}
            </AlertDescription>
          </Alert>
        )}

        {/* Current Alert Banner */}
        <AlertBanner {...currentAlert} />

        {/* Disease Filters */}
        {diseaseStructureError ? (
          <Alert variant="destructive">
            <AlertTitle>Error en Filtros</AlertTitle>
            <AlertDescription>
              No se pudo cargar la estructura de enfermedades: {diseaseStructureError}
            </AlertDescription>
          </Alert>
        ) : (
          <DiseaseFilter
            diseaseStructure={diseaseStructure}
            selectedSpecialty={selectedSpecialty}
            selectedCategory={selectedCategory}
            selectedGroup={selectedGroup}
            selectedDiseases={selectedDiseases}
            onSpecialtyChange={handleSpecialtyChange}
            onCategoryChange={handleCategoryChange}
            onGroupChange={handleGroupChange}
            onDiseaseToggle={handleDiseaseToggle}
            onClearFilters={handleClearFilters}
            loading={diseaseStructureLoading}
          />
        )}

        {/* Key Metrics */}
        <MetricsCards />

        {/* Main Dashboard */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Resumen</TabsTrigger>
            <TabsTrigger value="trends">Tendencias</TabsTrigger>
            <TabsTrigger value="alerts">Alertas</TabsTrigger>
            <TabsTrigger value="geographic">Geográfico</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <TrendChart />
            <div className="grid gap-6 lg:grid-cols-2">
              <AlertFeed />
              <GeographicOverview />
            </div>
          </TabsContent>

          <TabsContent value="trends" className="space-y-6">
            <TrendChart />
          </TabsContent>

          <TabsContent value="alerts" className="space-y-6">
            <AlertFeed />
          </TabsContent>

          <TabsContent value="geographic" className="space-y-6">
            <GeographicOverview />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}