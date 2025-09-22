import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { ArrowLeft } from "lucide-react";

interface DashboardProps {
  onBack: () => void;
}

export function Dashboard({ onBack }: DashboardProps) {
  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="sm"
              onClick={onBack}
            >
              <ArrowLeft className="size-4 mr-2" />
              Volver al Resumen
            </Button>
            <h1 className="text-xl font-semibold">
              Panel de Control PowerBI
            </h1>
          </div>
        </div>
      </div>

      <div className="container mx-auto p-6">
        <Card>
          <CardHeader>
            <CardTitle>Panel de Datos Epidemiológicos - San Martín</CardTitle>
            <CardDescription>
              Análisis avanzado y reportes de datos epidemiológicos del Departamento de San Martín, Perú
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="w-full rounded-lg overflow-hidden border">
              <iframe 
                title="Datos Epidemiológicos San Martín" 
                width="100%" 
                height="600" 
                src="https://app.powerbi.com/view?r=eyJrIjoiZTIwZWViZWQtOTgxYy00YmMzLWE0ZjAtYzBlM2E2MDY5MTBiIiwidCI6IjFlYmE0NDNmLTIzZTUtNDUzNC05MGQxLTA5NzZhYWJlODZhYyIsImMiOjR9" 
                style={{ border: 'none' }}
                allowFullScreen={true}
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}