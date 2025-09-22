# Sistema EpiAlerta - San Martín

Sistema de vigilancia epidemiológica para el Departamento de San Martín, Perú, con integración a Supabase para almacenamiento y gestión de datos en tiempo real.

## 🚀 Características

- **Dashboard en tiempo real** con datos epidemiológicos de San Martín
- **Sistema de alertas** con múltiples niveles de severidad
- **Filtros avanzados** por especialidad médica, categoría y grupo de enfermedades
- **Visualización geográfica** por provincias (Tarapoto, Moyobamba, Rioja, Bellavista, Tocache)
- **Gráficos y métricas** con tendencias temporales
- **Integración PowerBI** para análisis avanzados
- **Backend Supabase** para almacenamiento escalable

## 🏗️ Arquitectura

### Frontend
- **React** con TypeScript
- **Tailwind CSS** para estilos
- **Recharts** para visualizaciones
- **Shadcn/UI** para componentes

### Backend
- **Supabase** como base de datos y backend
- **Hono** como servidor web en Supabase Edge Functions
- **KV Store** para almacenamiento clave-valor

### Estructura de Datos

```typescript
// Tipos principales
interface EpidemiologicalRecord {
  id: string;
  date: string;
  province: string;
  specialty: string;
  category: string;
  group: string;
  disease: string;
  cases: number;
  population: number;
  incidence_rate: number;
}

interface Alert {
  id: string;
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  specialty: string;
  province: string;
  status: 'active' | 'resolved' | 'monitoring';
}
```

## 🛠️ Instalación y Configuración

### 1. Configuración de Supabase

El sistema utiliza Supabase con las siguientes variables de entorno configuradas:

```typescript
// utils/supabase/info.tsx
export const projectId = 'your-project-id';
export const publicAnonKey = 'your-anon-key';
```

### 2. Servidor Supabase

El servidor está configurado en `/supabase/functions/server/index.tsx` con las siguientes rutas:

```
GET /make-server-c5ae8de3/alerts/active      - Alertas activas
GET /make-server-c5ae8de3/alerts/recent      - Alertas recientes  
GET /make-server-c5ae8de3/metrics/key        - Métricas clave
GET /make-server-c5ae8de3/trends             - Datos de tendencias
GET /make-server-c5ae8de3/data/geographic    - Datos geográficos
GET /make-server-c5ae8de3/data/specialty     - Datos por especialidad
GET /make-server-c5ae8de3/system/status      - Estado del sistema
POST /make-server-c5ae8de3/alerts            - Crear alerta
POST /make-server-c5ae8de3/init-sample-data  - Inicializar datos de muestra
```

### 3. Inicialización de Datos

Para inicializar el sistema con datos de muestra:

```typescript
import { initializeSampleData } from './scripts/initSampleData';

// Llamar esta función para poblar la base de datos
await initializeSampleData();
```

O utilizar el componente DataInitializer en la interfaz de administración.

## 📊 Uso del Sistema

### Panel Principal

El sistema incluye cuatro vistas principales:

1. **Resumen**: Vista general con alertas, métricas y gráficos
2. **Tendencias**: Análisis temporal de enfermedades
3. **Alertas**: Feed de alertas epidemiológicas
4. **Geográfico**: Vista por provincias de San Martín

### Filtros de Enfermedades

Sistema jerárquico de filtros:
- **Especialidad**: Enfermedades Infecciosas, Crónicas, Salud Ambiental, Ocupacional
- **Categoría**: Infecciones Respiratorias, Cardiovascular, etc.
- **Grupo**: Respiratorias Virales, Diabetes, etc.
- **Enfermedades**: Específicas como Influenza, COVID-19, etc.

### Dashboard PowerBI

Dashboard integrado con datos específicos de San Martín accesible mediante el botón "Panel de Control".

## 🔧 Desarrollo

### Hooks Principales

```typescript
// Hook principal para datos epidemiológicos
const {
  alerts,
  metrics,
  trendData,
  provinceData,
  systemStatus,
  refreshAll
} = useEpidemiologyData();
```

### Servicios

```typescript
// Servicio para comunicación con el backend
import { epidemiologyService } from './services/epidemiologyService';

// Ejemplos de uso
const alerts = await epidemiologyService.getActiveAlerts();
const metrics = await epidemiologyService.getKeyMetrics();
const data = await epidemiologyService.getEpidemiologicalData(filters);
```

### Componentes Principales

- `SystemHeader`: Encabezado con estado del sistema
- `AlertBanner`: Banner de alerta principal
- `MetricsCards`: Tarjetas de métricas clave
- `TrendChart`: Gráficos de tendencias
- `AlertFeed`: Feed de alertas
- `GeographicOverview`: Vista geográfica
- `DiseaseFilter`: Filtros jerárquicos

## 🗂️ Estructura de Archivos

```
├── components/           # Componentes React
├── hooks/               # Hooks personalizados
├── services/            # Servicios de API
├── types/               # Tipos TypeScript
├── utils/               # Utilidades
├── supabase/            # Configuración Supabase
│   └── functions/
│       └── server/      # Servidor Hono
├── scripts/             # Scripts de inicialización
└── styles/              # Estilos CSS
```

## 🚀 Despliegue

El sistema está diseñado para funcionar con:
- **Frontend**: Desplegable en Vercel, Netlify, etc.
- **Backend**: Supabase Edge Functions
- **Base de datos**: Supabase PostgreSQL con KV Store

## 📈 Monitoreo

El sistema incluye:
- Estado del sistema en tiempo real
- Métricas de rendimiento
- Logs de errores
- Endpoint de health check: `/make-server-c5ae8de3/health`

## 🤝 Contribución

Para contribuir al proyecto:

1. Crear nuevas alertas usando `epidemiologyService.createAlert()`
2. Añadir nuevas métricas via el endpoint `/metrics/key`
3. Extender filtros modificando `diseaseStructure`
4. Agregar nuevas provincias en `GeographicOverview`

## 📞 Soporte

Para soporte técnico o preguntas sobre el sistema epidemiológico de San Martín, contactar al equipo de desarrollo.