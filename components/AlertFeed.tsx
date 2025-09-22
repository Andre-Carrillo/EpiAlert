import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";
import { Skeleton } from "./ui/skeleton";
import { AlertTriangle, AlertCircle, Info, Clock, Stethoscope } from "lucide-react";
import { useEpidemiologyData } from "../hooks/useEpidemiologyData";
import type { Alert as AlertType } from "../types/epidemiological";

// Mock data as fallback
const mockAlerts: AlertType[] = [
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
  },
  {
    id: '3',
    title: 'Impacto de Calidad del Aire en Salud Respiratoria',
    description: 'Mala calidad del aire por emisiones industriales correlacionada con incremento de exacerbaciones de asma en área urbana de Tarapoto.',
    severity: 'medium',
    specialty: 'Salud Ambiental',
    category: 'Relacionado con Calidad del Aire',
    group: 'Condiciones Respiratorias',
    province: 'Tarapoto',
    timestamp: new Date('2024-12-13T11:20:00').toISOString(),
    source: 'División de Salud Ambiental',
    status: 'active',
    created_at: new Date('2024-12-13T11:20:00').toISOString()
  },
  {
    id: '4',
    title: 'Tendencia de Lesiones de Espalda Laboral',
    description: 'Sector manufacturero muestra aumento del 20% en reclamos por lesiones de espalda. Se recomienda revisión de protocolos de seguridad.',
    severity: 'low',
    specialty: 'Salud Ocupacional',
    category: 'Lesiones Laborales',
    group: 'Lesiones Físicas',
    province: 'Bellavista',
    timestamp: new Date('2024-12-12T14:15:00').toISOString(),
    source: 'Oficina de Seguridad Ocupacional',
    status: 'active',
    created_at: new Date('2024-12-12T14:15:00').toISOString()
  },
  {
    id: '5',
    title: 'Brote de Enfermedad Transmitida por Alimentos',
    description: 'Brote de Salmonella vinculado a cadena de restaurantes local en Moyobamba. Departamento de salud investigando protocolos de seguridad alimentaria.',
    severity: 'high',
    specialty: 'Enfermedades Infecciosas',
    category: 'Infecciones Gastrointestinales',
    group: 'Enfermedades Transmitidas por Alimentos',
    province: 'Moyobamba',
    timestamp: new Date('2024-12-12T09:30:00').toISOString(),
    source: 'División de Seguridad Alimentaria',
    status: 'active',
    created_at: new Date('2024-12-12T09:30:00').toISOString()
  },
  {
    id: '6',
    title: 'Alerta de Prevención de Enfermedades Cardíacas',
    description: 'Meses de invierno muestran incremento típico en eventos cardiovasculares. Campaña de salud pública iniciada.',
    severity: 'low',
    specialty: 'Enfermedades Crónicas',
    category: 'Cardiovascular',
    group: 'Enfermedades Cardíacas',
    province: 'Tocache',
    timestamp: new Date('2024-12-11T13:45:00').toISOString(),
    source: 'Departamento de Cardiología',
    status: 'active',
    created_at: new Date('2024-12-11T13:45:00').toISOString()
  }
];

function getSeverityIcon(severity: string) {
  switch (severity) {
    case 'critical':
    case 'high':
      return AlertTriangle;
    case 'medium':
      return AlertCircle;
    case 'low':
    default:
      return Info;
  }
}

function getSeverityColor(severity: string) {
  switch (severity) {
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

function getSeverityText(severity: string) {
  switch (severity) {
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

function AlertSkeleton() {
  return (
    <div className="space-y-3">
      <div className="flex items-start gap-3">
        <Skeleton className="size-4 mt-1" />
        <div className="flex-1 space-y-2">
          <div className="flex items-center gap-2">
            <Skeleton className="h-5 w-48" />
            <Skeleton className="h-5 w-12" />
          </div>
          <div className="flex items-center gap-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-20" />
          </div>
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-3 w-64" />
        </div>
      </div>
    </div>
  );
}

export function AlertFeed() {
  const { recentAlerts, recentAlertsLoading, recentAlertsError } = useEpidemiologyData();

  // Use mock data if no real data available or if there's an error
  const displayAlerts = recentAlerts.length > 0 ? recentAlerts : mockAlerts;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Alertas Recientes de Enfermedades</CardTitle>
        <CardDescription>
          Últimas alertas en todas las especialidades médicas y categorías de enfermedades en San Martín
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[400px] pr-4">
          <div className="space-y-4">
            {recentAlertsLoading ? (
              // Show skeletons while loading
              Array.from({ length: 3 }).map((_, index) => (
                <div key={index}>
                  <AlertSkeleton />
                  {index < 2 && <Separator className="mt-4" />}
                </div>
              ))
            ) : (
              displayAlerts.map((alert, index) => {
                const Icon = getSeverityIcon(alert.severity);
                return (
                  <div key={alert.id}>
                    <div className="flex items-start gap-3">
                      <div className="mt-1">
                        <Icon className="size-4 text-muted-foreground" />
                      </div>
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="font-medium">{alert.title}</h4>
                          <Badge variant={getSeverityColor(alert.severity) as any}>
                            {getSeverityText(alert.severity)}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <Badge variant="outline" className="text-xs">
                            <Stethoscope className="size-3 mr-1" />
                            {alert.specialty}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {alert.category}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {alert.group}
                          </Badge>
                          {alert.province && (
                            <Badge variant="outline" className="text-xs">
                              {alert.province}
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {alert.description}
                        </p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Clock className="size-3" />
                            {new Date(alert.timestamp).toLocaleString('es-PE')}
                          </div>
                          <span>Fuente: {alert.source}</span>
                        </div>
                      </div>
                    </div>
                    {index < displayAlerts.length - 1 && <Separator className="mt-4" />}
                  </div>
                );
              })
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}