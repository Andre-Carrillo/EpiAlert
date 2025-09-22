import { Badge } from "./ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";
import { Database, Wifi, WifiOff } from "lucide-react";

interface SystemStatusIndicatorProps {
  isBackendConnected?: boolean;
}

export function SystemStatusIndicator({ isBackendConnected = false }: SystemStatusIndicatorProps) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger>
          <Badge 
            variant={isBackendConnected ? "default" : "secondary"} 
            className="flex items-center gap-1 text-xs"
          >
            {isBackendConnected ? (
              <Wifi className="size-3" />
            ) : (
              <Database className="size-3" />
            )}
            {isBackendConnected ? "Conectado" : "Datos Locales"}
          </Badge>
        </TooltipTrigger>
        <TooltipContent>
          <p>
            {isBackendConnected 
              ? "Conectado a la base de datos Supabase" 
              : "Usando datos de demostración (Supabase no disponible)"
            }
          </p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}