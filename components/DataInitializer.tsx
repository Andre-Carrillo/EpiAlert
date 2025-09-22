import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Alert, AlertDescription } from "./ui/alert";
import { Loader2, Database, CheckCircle, XCircle } from "lucide-react";
import { initializeSampleData } from '../scripts/initSampleData';

export function DataInitializer() {
  const [isInitializing, setIsInitializing] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleInitializeData = async () => {
    setIsInitializing(true);
    setStatus('idle');
    setMessage('');

    try {
      await initializeSampleData();
      setStatus('success');
      setMessage('Datos de muestra inicializados correctamente para San Martín');
    } catch (error) {
      setStatus('error');
      setMessage(error instanceof Error ? error.message : 'Error desconocido');
    } finally {
      setIsInitializing(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Database className="size-5" />
          Inicialización de Datos
        </CardTitle>
        <CardDescription>
          Inicializar la base de datos con datos de muestra para el sistema epidemiológico de San Martín
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {status !== 'idle' && (
          <Alert variant={status === 'success' ? 'default' : 'destructive'}>
            <div className="flex items-center gap-2">
              {status === 'success' ? (
                <CheckCircle className="size-4 text-green-600" />
              ) : (
                <XCircle className="size-4 text-red-600" />
              )}
              <AlertDescription>{message}</AlertDescription>
            </div>
          </Alert>
        )}

        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">
            Esta acción creará datos de muestra para:
          </p>
          <ul className="text-sm text-muted-foreground list-disc list-inside space-y-1">
            <li>Métricas clave del sistema</li>
            <li>Alertas epidemiológicas de ejemplo</li>
            <li>Datos de tendencias mensuales</li>
            <li>Información geográfica de provincias</li>
            <li>Estructura de enfermedades y especialidades</li>
          </ul>
        </div>

        <Button 
          onClick={handleInitializeData} 
          disabled={isInitializing}
          className="w-full"
        >
          {isInitializing ? (
            <>
              <Loader2 className="size-4 mr-2 animate-spin" />
              Inicializando datos...
            </>
          ) : (
            'Inicializar Datos de Muestra'
          )}
        </Button>

        <p className="text-xs text-muted-foreground">
          Nota: Esta acción es segura y no eliminará datos existentes.
        </p>
      </CardContent>
    </Card>
  );
}