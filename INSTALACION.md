# Instrucciones de Instalación - EpiAlerta San Martín

## Requisitos Previos

- Node.js (versión 18 o superior)
- npm o yarn
- Git

## Pasos para Ejecutar el Proyecto Localmente

### 1. Instalar Dependencias

```bash
npm install
```

### 2. Configurar Variables de Entorno (Opcional)

El proyecto ya está configurado con las credenciales de Supabase para desarrollo. Si necesitas usar tus propias credenciales, puedes crear un archivo `.env.local` con:

```env
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu-clave-anonima
VITE_DEV_MODE=true
```

### 3. Ejecutar en Modo Desarrollo

```bash
npm run dev
```

La aplicación se abrirá automáticamente en `http://localhost:3000`

### 4. Construir para Producción

```bash
npm run build
```

### 5. Previsualizar Build de Producción

```bash
npm run preview
```

## Estructura del Proyecto

```
├── components/           # Componentes React
│   ├── ui/              # Componentes de UI (Shadcn/UI)
│   └── ...              # Otros componentes específicos
├── hooks/               # Hooks personalizados
├── services/            # Servicios de API
├── types/               # Tipos TypeScript
├── utils/               # Utilidades
├── supabase/            # Configuración Supabase
├── scripts/             # Scripts de inicialización
├── styles/              # Estilos CSS
├── App.tsx              # Componente principal
├── main.tsx             # Punto de entrada
└── index.html           # HTML principal
```

## Tecnologías Utilizadas

- **React 18** con TypeScript
- **Vite** como bundler
- **Tailwind CSS** para estilos
- **Shadcn/UI** para componentes
- **Recharts** para gráficos
- **Supabase** como backend
- **Lucide React** para iconos

## Funcionalidades

- Dashboard epidemiológico en tiempo real
- Sistema de alertas con múltiples niveles
- Filtros avanzados por especialidad médica
- Visualización geográfica por provincias
- Gráficos y métricas con tendencias temporales
- Integración con Supabase para datos en tiempo real

## Solución de Problemas

### Error de Dependencias
Si encuentras errores al instalar dependencias, intenta:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Error de TypeScript
Si hay errores de TypeScript, verifica que todas las dependencias estén instaladas correctamente.

### Error de Supabase
Si hay problemas de conexión con Supabase, verifica que las credenciales en `utils/supabase/info.tsx` sean correctas.

## Desarrollo

Para contribuir al proyecto:

1. Fork el repositorio
2. Crea una rama para tu feature
3. Realiza tus cambios
4. Ejecuta las pruebas
5. Envía un pull request

## Soporte

Para soporte técnico, contacta al equipo de desarrollo del proyecto EpiAlerta San Martín.
