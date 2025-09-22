import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Skeleton } from "./ui/skeleton";
import { TrendingUp, TrendingDown, Users, MapPin, Calendar, Activity, Stethoscope, Heart } from "lucide-react";
import { useEpidemiologyData } from "../hooks/useEpidemiologyData";

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon: React.ElementType;
  trend?: 'up' | 'down' | 'stable';
  loading?: boolean;
}

function MetricCard({ title, value, change, changeLabel, icon: Icon, trend, loading }: MetricCardProps) {
  if (loading) {
    return (
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-4 w-4 rounded" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-8 w-16 mb-2" />
          <Skeleton className="h-3 w-24" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="size-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {change !== undefined && (
          <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
            {trend === 'up' && <TrendingUp className="size-3 text-red-500" />}
            {trend === 'down' && <TrendingDown className="size-3 text-green-500" />}
            <span className={trend === 'up' ? 'text-red-500' : trend === 'down' ? 'text-green-500' : ''}>
              {change > 0 ? '+' : ''}{change}%
            </span>
            {changeLabel && <span>vs {changeLabel}</span>}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function MetricsCards() {
  const { metrics, metricsLoading, metricsError } = useEpidemiologyData();

  // Create default metrics if none available
  const defaultMetrics = [
    {
      metric_name: "Total Casos Mensuales",
      metric_value: 17400,
      change_percentage: 5.8
    },
    {
      metric_name: "Grupos de Enfermedades Activos",
      metric_value: 24,
      change_percentage: -2.1
    },
    {
      metric_name: "Especialidades de Alto Riesgo",
      metric_value: 3,
      change_percentage: 15.4
    },
    {
      metric_name: "Meses Desde Última Alerta Crítica",
      metric_value: 2,
      change_percentage: undefined
    }
  ];

  const displayMetrics = metrics.length > 0 ? metrics : defaultMetrics;

  const getMetricIcon = (metricName: string) => {
    if (metricName.includes('Casos')) return Users;
    if (metricName.includes('Grupos')) return Stethoscope;
    if (metricName.includes('Especialidades')) return Heart;
    if (metricName.includes('Meses')) return Calendar;
    return Activity;
  };

  const getMetricTrend = (change?: number) => {
    if (change === undefined) return undefined;
    if (change > 0) return 'up';
    if (change < 0) return 'down';
    return 'stable';
  };

  if (metricsError) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {defaultMetrics.map((metric, index) => (
          <MetricCard
            key={index}
            title={metric.metric_name}
            value={metric.metric_value.toLocaleString('es-PE')}
            change={metric.change_percentage}
            changeLabel="mes anterior"
            icon={getMetricIcon(metric.metric_name)}
            trend={getMetricTrend(metric.change_percentage)}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {displayMetrics.slice(0, 4).map((metric, index) => (
        <MetricCard
          key={metric.id || index}
          title={metric.metric_name}
          value={metric.metric_value.toLocaleString('es-PE')}
          change={metric.change_percentage}
          changeLabel="mes anterior"
          icon={getMetricIcon(metric.metric_name)}
          trend={getMetricTrend(metric.change_percentage)}
          loading={metricsLoading}
        />
      ))}
    </div>
  );
}