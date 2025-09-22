import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { Bell, Settings, RefreshCw, Shield, Activity, BarChart3, Database } from "lucide-react";
import { SystemStatusIndicator } from "./SystemStatusIndicator";

interface SystemHeaderProps {
  systemStatus: 'operational' | 'warning' | 'critical';
  lastUpdate: Date;
  onRefresh: () => void;
  onDashboardClick: () => void;
  onDatabaseSetup?: () => void;
}

export function SystemHeader({ systemStatus, lastUpdate, onRefresh, onDashboardClick, onDatabaseSetup }: SystemHeaderProps) {
  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'operational':
        return {
          variant: 'outline' as const,
          text: 'Sistema Operativo',
          color: 'text-green-600',
          icon: Shield
        };
      case 'warning':
        return {
          variant: 'secondary' as const,
          text: 'Sistema en Alerta',
          color: 'text-yellow-600',
          icon: Activity
        };
      case 'critical':
        return {
          variant: 'destructive' as const,
          text: 'Sistema Crítico',
          color: 'text-red-600',
          icon: Activity
        };
      default:
        return {
          variant: 'outline' as const,
          text: 'Estado del Sistema Desconocido',
          color: 'text-muted-foreground',
          icon: Shield
        };
    }
  };

  const statusConfig = getStatusConfig(systemStatus);
  const StatusIcon = statusConfig.icon;

  return (
    <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Activity className="size-6 text-primary" />
            <h1 className="text-xl font-semibold">Sistema EpiAlerta - San Martín</h1>
          </div>
          <Separator orientation="vertical" className="h-6" />
          <div className="flex items-center gap-2">
            <StatusIcon className={`size-4 ${statusConfig.color}`} />
            <Badge variant={statusConfig.variant}>{statusConfig.text}</Badge>
            <SystemStatusIndicator isBackendConnected={false} />
            <Button 
              variant="outline" 
              size="sm" 
              onClick={onDashboardClick}
              className="ml-2"
            >
              <BarChart3 className="size-4 mr-2" />
              Panel de Control
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center text-sm text-muted-foreground">
            Última actualización: {lastUpdate.toLocaleTimeString('es-PE')}
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={onRefresh}>
              <RefreshCw className="size-4 mr-2" />
              Actualizar
            </Button>
            <Button variant="outline" size="sm">
              <Bell className="size-4" />
            </Button>
            <Button variant="outline" size="sm">
              <Settings className="size-4" />
            </Button>
            {onDatabaseSetup && (
              <Button variant="outline" size="sm" onClick={onDatabaseSetup}>
                <Database className="size-4 mr-2" />
                Configurar Base de Datos
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}