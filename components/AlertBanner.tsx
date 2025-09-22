import { Alert, AlertTitle, AlertDescription } from "./ui/alert";
import { Badge } from "./ui/badge";
import { AlertTriangle, AlertCircle, Info, CheckCircle2 } from "lucide-react";

interface AlertBannerProps {
  level: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  region?: string;
  timestamp: Date;
}

export function AlertBanner({ level, title, description, region, timestamp }: AlertBannerProps) {
  const getAlertConfig = (level: string) => {
    switch (level) {
      case 'critical':
        return {
          variant: 'destructive' as const,
          icon: AlertTriangle,
          badgeVariant: 'destructive' as const,
          badgeText: 'CRÍTICO',
        };
      case 'high':
        return {
          variant: 'destructive' as const,
          icon: AlertCircle,
          badgeVariant: 'destructive' as const,
          badgeText: 'ALTO',
        };
      case 'medium':
        return {
          variant: 'default' as const,
          icon: AlertCircle,
          badgeVariant: 'secondary' as const,
          badgeText: 'MEDIO',
        };
      case 'low':
        return {
          variant: 'default' as const,
          icon: Info,
          badgeVariant: 'outline' as const,
          badgeText: 'BAJO',
        };
      default:
        return {
          variant: 'default' as const,
          icon: CheckCircle2,
          badgeVariant: 'outline' as const,
          badgeText: 'NORMAL',
        };
    }
  };

  const config = getAlertConfig(level);
  const Icon = config.icon;

  return (
    <Alert variant={config.variant} className="border-2">
      <Icon className="size-5" />
      <div className="flex items-start justify-between w-full">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <AlertTitle className="mb-0">{title}</AlertTitle>
            <Badge variant={config.badgeVariant}>{config.badgeText}</Badge>
            {region && <Badge variant="outline">{region}</Badge>}
          </div>
          <AlertDescription className="mb-2">{description}</AlertDescription>
          <p className="text-sm text-muted-foreground">
            Última actualización: {timestamp.toLocaleString('es-PE')}
          </p>
        </div>
      </div>
    </Alert>
  );
}