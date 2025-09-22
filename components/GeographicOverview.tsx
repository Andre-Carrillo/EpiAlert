import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Skeleton } from "./ui/skeleton";
import { MapPin, Users, TrendingUp, Stethoscope, Activity } from "lucide-react";
import { useEpidemiologyData } from "../hooks/useEpidemiologyData";

// Default data as fallback
const defaultRegionData = [
  {
    id: '1',
    name: 'Tarapoto',
    population: 125000,
    total_cases: 3247,
    incidence_rate: 25.98,
    top_specialty: 'Enfermedades Infecciosas',
    top_disease: 'Influenza',
    trend: 'up' as const,
    risk_level: 'high' as const,
    infectious_diseases: 1890,
    chronic_diseases: 980,
    environmental_health: 267,
    occupational_health: 110
  },
  {
    id: '2',
    name: 'Moyobamba',
    population: 89000,
    total_cases: 2145,
    incidence_rate: 24.10,
    top_specialty: 'Enfermedades Crónicas',
    top_disease: 'Diabetes',
    trend: 'stable' as const,
    risk_level: 'medium' as const,
    infectious_diseases: 567,
    chronic_diseases: 1234,
    environmental_health: 234,
    occupational_health: 110
  },
  {
    id: '3',
    name: 'Rioja',
    population: 156000,
    total_cases: 2789,
    incidence_rate: 17.88,
    top_specialty: 'Salud Ambiental',
    top_disease: 'Asma',
    trend: 'down' as const,
    risk_level: 'low' as const,
    infectious_diseases: 678,
    chronic_diseases: 1345,
    environmental_health: 567,
    occupational_health: 199
  },
  {
    id: '4',
    name: 'Bellavista',
    population: 78000,
    total_cases: 1567,
    incidence_rate: 20.09,
    top_specialty: 'Salud Ocupacional',
    top_disease: 'Lesiones de Espalda',
    trend: 'up' as const,
    risk_level: 'medium' as const,
    infectious_diseases: 345,
    chronic_diseases: 567,
    environmental_health: 189,
    occupational_health: 466
  },
  {
    id: '5',
    name: 'Tocache',
    population: 134000,
    total_cases: 2934,
    incidence_rate: 21.90,
    top_specialty: 'Enfermedades Crónicas',
    top_disease: 'Enfermedades Cardíacas',
    trend: 'stable' as const,
    risk_level: 'medium' as const,
    infectious_diseases: 723,
    chronic_diseases: 1456,
    environmental_health: 445,
    occupational_health: 310
  }
];

function getRiskColor(level: string) {
  switch (level) {
    case 'critical':
      return 'destructive';
    case 'high':
      return 'destructive';
    case 'medium':
      return 'secondary';
    case 'low':
    default:
      return 'outline';
  }
}

function getRiskText(level: string) {
  switch (level) {
    case 'critical':
      return 'CRÍTICO';
    case 'high':
      return 'ALTO';
    case 'medium':
      return 'MEDIO';
    case 'low':
      return 'BAJO';
    default:
      return 'NORMAL';
  }
}

function getTrendColor(trend: string) {
  switch (trend) {
    case 'up':
      return 'text-red-500';
    case 'down':
      return 'text-green-500';
    case 'stable':
    default:
      return 'text-muted-foreground';
  }
}

function getTrendText(trend: string) {
  switch (trend) {
    case 'up':
      return 'subiendo';
    case 'down':
      return 'bajando';
    case 'stable':
    default:
      return 'estable';
  }
}

function RegionSkeleton() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Skeleton className="size-4" />
          <Skeleton className="h-5 w-20" />
          <Skeleton className="h-5 w-12" />
        </div>
        <Skeleton className="h-4 w-16" />
      </div>
      <div className="grid grid-cols-4 gap-4">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>
      <Skeleton className="h-16 w-full" />
      <Skeleton className="h-4 w-full" />
    </div>
  );
}

export function GeographicOverview() {
  const { provinceData, provinceDataLoading } = useEpidemiologyData();

  const displayRegionData = provinceData.length > 0 ? provinceData : defaultRegionData;
  const maxIncidenceRate = Math.max(...displayRegionData.map(r => r.incidence_rate));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Vista Geográfica</CardTitle>
        <CardDescription>
          Distribución de enfermedades por provincia de San Martín y especialidad médica
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {provinceDataLoading ? (
            Array.from({ length: 3 }).map((_, index) => (
              <RegionSkeleton key={index} />
            ))
          ) : (
            displayRegionData.map((region) => (
              <div key={region.id} className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MapPin className="size-4 text-muted-foreground" />
                    <h4 className="font-medium">{region.name}</h4>
                    <Badge variant={getRiskColor(region.risk_level) as any}>
                      {getRiskText(region.risk_level)}
                    </Badge>
                  </div>
                  <div className={`flex items-center gap-1 text-sm ${getTrendColor(region.trend)}`}>
                    <TrendingUp className="size-3" />
                    {getTrendText(region.trend)}
                  </div>
                </div>
                
                <div className="grid grid-cols-4 gap-4 text-sm">
                  <div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Users className="size-3" />
                      Población
                    </div>
                    <div className="font-medium">
                      {region.population.toLocaleString('es-PE')}
                    </div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Total Casos</div>
                    <div className="font-medium">{region.total_cases.toLocaleString('es-PE')}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Principal Especialidad</div>
                    <div className="font-medium text-xs">{region.top_specialty}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Principal Enfermedad</div>
                    <div className="font-medium text-xs">{region.top_disease}</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-sm font-medium">Desglose por Especialidad</div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Infecciosas:</span>
                      <span className="font-medium">{region.infectious_diseases}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Crónicas:</span>
                      <span className="font-medium">{region.chronic_diseases}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Ambientales:</span>
                      <span className="font-medium">{region.environmental_health}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Ocupacionales:</span>
                      <span className="font-medium">{region.occupational_health}</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Tasa de Incidencia (por 1000)</span>
                    <span>{region.incidence_rate.toFixed(2)}</span>
                  </div>
                  <Progress 
                    value={(region.incidence_rate / maxIncidenceRate) * 100} 
                    className="h-2"
                  />
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}