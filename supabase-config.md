# Configuración de Supabase - EpiAlerta San Martín

## Estado Actual de la Configuración

✅ **Proyecto Supabase Configurado**
- Project ID: `aqtxjcsrcalrlhwfbkgq`
- URL Base: `https://aqtxjcsrcalrlhwfbkgq.supabase.co`
- Clave Anónima: Configurada y funcional

✅ **Servicios Configurados**
- Cliente Supabase: `utils/supabase/client.tsx`
- Servicio de Epidemiología: `services/epidemiologyService.ts`
- Hook de Datos: `hooks/useEpidemiologyData.ts`
- Inicializador de Base de Datos: `components/DatabaseInitializer.tsx`

## Funcionalidades Implementadas

### 1. Sistema de Alertas Epidemiológicas
- Alertas activas y recientes
- Múltiples niveles de severidad (low, medium, high, critical)
- Filtrado por especialidad médica y provincia

### 2. Métricas en Tiempo Real
- Total de casos mensuales
- Grupos de enfermedades activos
- Especialidades de alto riesgo
- Tiempo desde última alerta crítica

### 3. Datos Geográficos
- Cobertura de 5 provincias de San Martín:
  - Tarapoto
  - Moyobamba
  - Rioja
  - Bellavista
  - Tocache

### 4. Estructura de Enfermedades
- **Enfermedades Infecciosas**
  - Infecciones Respiratorias (Virales/Bacterianas)
- **Enfermedades Crónicas**
  - Cardiovascular
- **Salud Ambiental**
  - Relacionado con Calidad del Aire
- **Salud Ocupacional**

## Endpoints de Supabase Edge Functions

El sistema utiliza las siguientes rutas de Supabase Edge Functions:

```
GET /make-server-c5ae8de3/alerts/active      - Alertas activas
GET /make-server-c5ae8de3/alerts/recent      - Alertas recientes  
GET /make-server-c5ae8de3/metrics/key         - Métricas clave
GET /make-server-c5ae8de3/trends             - Datos de tendencias
GET /make-server-c5ae8de3/data/geographic    - Datos geográficos
GET /make-server-c5ae8de3/data/specialty     - Datos por especialidad
GET /make-server-c5ae8de3/system/status       - Estado del sistema
GET /make-server-c5ae8de3/health             - Health check
POST /make-server-c5ae8de3/alerts            - Crear alerta
POST /make-server-c5ae8de3/init-sample-data  - Inicializar datos de muestra
```

## Datos Mock Disponibles

El sistema incluye datos mock completos como respaldo cuando el backend no está disponible:

- **Alertas de Muestra**: Influenza y complicaciones diabéticas
- **Métricas Simuladas**: Casos mensuales, grupos activos, especialidades de riesgo
- **Datos Provinciales**: Tarapoto y Moyobamba con datos detallados
- **Estructura de Enfermedades**: 4 especialidades principales con categorías y grupos

## Características Técnicas

### Fallback Inteligente
- Si el backend de Supabase no está disponible, el sistema automáticamente usa datos mock
- No se muestran errores al usuario cuando se usan datos de respaldo
- Experiencia de usuario consistente independientemente del estado del backend

### Gestión de Estado
- Hook personalizado `useEpidemiologyData` para manejo centralizado de datos
- Estados de carga independientes para cada tipo de dato
- Función `refreshAll()` para actualizar todos los datos simultáneamente

### Tipos TypeScript
- Interfaces completas para todos los tipos de datos epidemiológicos
- Tipado estricto para alertas, métricas, datos geográficos y tendencias
- Autocompletado y validación en tiempo de desarrollo

## Uso en Desarrollo

### Inicialización de Datos
```typescript
// Desde el componente DatabaseInitializer
const initializeDatabase = async () => {
  // Inicializa datos de muestra en Supabase
  await fetch('/init-sample-data', { method: 'POST' });
};
```

### Obtención de Datos
```typescript
// Usando el hook personalizado
const {
  alerts,
  metrics,
  provinceData,
  systemStatus,
  refreshAll
} = useEpidemiologyData();
```

### Creación de Alertas
```typescript
// Crear nueva alerta epidemiológica
await epidemiologyService.createAlert({
  title: 'Nueva Alerta',
  description: 'Descripción de la alerta',
  severity: 'high',
  specialty: 'Enfermedades Infecciosas',
  province: 'Tarapoto'
});
```

## Monitoreo y Salud del Sistema

- **Health Check**: Endpoint `/health` para verificar estado del sistema
- **Estado del Sistema**: Información en tiempo real sobre alertas y operaciones
- **Logs de Desarrollo**: Console logs para debugging y monitoreo

## Próximos Pasos

1. **Despliegue de Edge Functions**: Implementar las funciones de Supabase
2. **Base de Datos**: Configurar tablas y relaciones en PostgreSQL
3. **Autenticación**: Implementar sistema de usuarios si es necesario
4. **Notificaciones**: Sistema de alertas en tiempo real
5. **Reportes**: Generación de reportes epidemiológicos automáticos

## Soporte

Para problemas técnicos con la integración de Supabase:
- Verificar conexión con `DatabaseInitializer`
- Revisar logs de consola para errores de red
- Confirmar que las Edge Functions estén desplegadas
- Validar permisos de la clave anónima
