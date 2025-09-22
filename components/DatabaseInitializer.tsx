import { useState } from 'react';
import { Button } from './ui/button';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Loader2, Database, CheckCircle, AlertCircle } from 'lucide-react';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface DatabaseInitializerProps {
  onInitialized?: () => void;
}

export function DatabaseInitializer({ onInitialized }: DatabaseInitializerProps) {
  const [isInitializing, setIsInitializing] = useState(false);
  const [initResult, setInitResult] = useState<{
    success: boolean;
    message: string;
    error?: string;
  } | null>(null);

  const initializeDatabase = async () => {
    setIsInitializing(true);
    setInitResult(null);

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-c5ae8de3/init-sample-data`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (!response.ok) {
        throw new Error(`Error HTTP: ${response.status}`);
      }

      const result = await response.json();
      
      setInitResult({
        success: true,
        message: result.message || 'Base de datos inicializada correctamente con datos epidemiológicos de San Martín'
      });

      // Call the callback if provided
      if (onInitialized) {
        onInitialized();
      }

    } catch (error) {
      console.error('Error inicializando base de datos:', error);
      setInitResult({
        success: false,
        message: 'Error al inicializar la base de datos',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    } finally {
      setIsInitializing(false);
    }
  };

  const checkDatabaseHealth = async () => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-c5ae8de3/health`,
        {
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
          },
        }
      );

      if (response.ok) {
        const health = await response.json();
        setInitResult({
          success: true,
          message: `Conexión exitosa - ${health.service || 'Sistema EpiAlerta'}`
        });
      } else {
        throw new Error(`Estado: ${response.status}`);
      }
    } catch (error) {
      setInitResult({
        success: false,
        message: 'No se puede conectar al servidor',
        error: error instanceof Error ? error.message : 'Error de conexión'
      });
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Database className="size-5" />
          Inicialización de Base de Datos - Sistema EpiAlerta
        </CardTitle>
        <CardDescription>
          Inicializa la base de datos específica del proyecto con datos epidemiológicos de San Martín, Perú
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Database Connection Info */}
        <div className="bg-muted/50 p-4 rounded-lg space-y-2">
          <h4 className="font-medium">Información de Conexión</h4>
          <div className="space-y-1 text-sm text-muted-foreground">
            <p><strong>Project ID:</strong> <code>{projectId}</code></p>
            <p><strong>Base URL:</strong> <code>https://{projectId}.supabase.co</code></p>
            <p><strong>Servicio:</strong> Sistema de Alertas Epidemiológicas - San Martín</p>
          </div>
        </div>

        {/* Data Structure Info */}
        <div className="space-y-2">
          <h4 className="font-medium">Estructura de Datos Epidemiológicos</h4>
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline">Alertas Activas</Badge>
            <Badge variant="outline">Métricas Clave</Badge>
            <Badge variant="outline">Datos por Especialidad</Badge>
            <Badge variant="outline">Datos Geográficos</Badge>
            <Badge variant="outline">Estructura de Enfermedades</Badge>
            <Badge variant="outline">Estado del Sistema</Badge>
          </div>
        </div>

        {/* Control Buttons */}
        <div className="flex flex-col sm:flex-row gap-2">
          <Button 
            onClick={checkDatabaseHealth}
            variant="outline"
            disabled={isInitializing}
            className="flex-1"
          >
            <Database className="mr-2 size-4" />
            Verificar Conexión
          </Button>
          
          <Button 
            onClick={initializeDatabase}
            disabled={isInitializing}
            className="flex-1"
          >
            {isInitializing ? (
              <Loader2 className="mr-2 size-4 animate-spin" />
            ) : (
              <CheckCircle className="mr-2 size-4" />
            )}
            {isInitializing ? 'Inicializando...' : 'Inicializar Datos'}
          </Button>
        </div>

        {/* Result Display */}
        {initResult && (
          <Alert variant={initResult.success ? 'default' : 'destructive'}>
            {initResult.success ? (
              <CheckCircle className="size-4" />
            ) : (
              <AlertCircle className="size-4" />
            )}
            <AlertTitle>
              {initResult.success ? 'Éxito' : 'Error'}
            </AlertTitle>
            <AlertDescription>
              {initResult.message}
              {initResult.error && (
                <div className="mt-2 text-sm opacity-75">
                  <strong>Detalles:</strong> {initResult.error}
                </div>
              )}
            </AlertDescription>
          </Alert>
        )}

        {/* Provincial Coverage Info */}
        <div className="bg-muted/30 p-3 rounded-lg">
          <h5 className="font-medium text-sm mb-2">Cobertura Geográfica Configurada</h5>
          <div className="flex flex-wrap gap-1 text-xs">
            <Badge variant="secondary" className="text-xs">Tarapoto</Badge>
            <Badge variant="secondary" className="text-xs">Moyobamba</Badge>
            <Badge variant="secondary" className="text-xs">Rioja</Badge>
            <Badge variant="secondary" className="text-xs">Bellavista</Badge>
            <Badge variant="secondary" className="text-xs">Tocache</Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}