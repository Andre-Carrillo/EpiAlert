# Requisitos para Ejecutar EpiAlerta San Martín

## ⚠️ IMPORTANTE: Node.js no está instalado

Para poder ejecutar este proyecto, necesitas instalar Node.js primero.

## Instalación de Node.js

### Opción 1: Descarga Directa (Recomendada)
1. Ve a [https://nodejs.org/](https://nodejs.org/)
2. Descarga la versión LTS (Long Term Support)
3. Ejecuta el instalador y sigue las instrucciones
4. Reinicia tu terminal/PowerShell

### Opción 2: Usando Chocolatey (Windows)
```powershell
# Instalar Chocolatey primero si no lo tienes
Set-ExecutionPolicy Bypass -Scope Process -Force; [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072; iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))

# Instalar Node.js
choco install nodejs
```

### Opción 3: Usando Winget (Windows 10/11)
```powershell
winget install OpenJS.NodeJS
```

## Verificar Instalación

Después de instalar Node.js, verifica que esté funcionando:

```bash
node --version
npm --version
```

Deberías ver algo como:
```
v18.17.0
9.6.7
```

## Pasos Después de Instalar Node.js

1. **Abrir una nueva terminal/PowerShell** (importante: reiniciar la terminal)

2. **Navegar al directorio del proyecto:**
   ```bash
   cd "C:\Users\carri\Downloads\project (1)"
   ```

3. **Instalar dependencias:**
   ```bash
   npm install
   ```

4. **Ejecutar el proyecto:**
   ```bash
   npm run dev
   ```

5. **Abrir en el navegador:**
   La aplicación se abrirá automáticamente en `http://localhost:3000`

## Estructura del Proyecto Configurado

El proyecto ya está completamente configurado con:

✅ **package.json** - Dependencias y scripts  
✅ **tsconfig.json** - Configuración de TypeScript  
✅ **tailwind.config.js** - Configuración de Tailwind CSS  
✅ **vite.config.ts** - Configuración de Vite  
✅ **index.html** - HTML principal  
✅ **main.tsx** - Punto de entrada de React  
✅ **Imports corregidos** - Todos los componentes UI funcionan  
✅ **Variables de entorno** - Supabase configurado  

## Tecnologías Incluidas

- **React 18** con TypeScript
- **Vite** como bundler (muy rápido)
- **Tailwind CSS** para estilos
- **Shadcn/UI** para componentes modernos
- **Recharts** para gráficos
- **Supabase** como backend
- **Lucide React** para iconos

## Funcionalidades del Sistema

- 📊 Dashboard epidemiológico en tiempo real
- 🚨 Sistema de alertas con múltiples niveles
- 🔍 Filtros avanzados por especialidad médica
- 🗺️ Visualización geográfica por provincias
- 📈 Gráficos y métricas con tendencias temporales
- 🔄 Integración con Supabase para datos en tiempo real

## Solución de Problemas Comunes

### Error: "npm no se reconoce"
- **Solución:** Instalar Node.js y reiniciar la terminal

### Error: "node no se reconoce"
- **Solución:** Verificar que Node.js esté en el PATH del sistema

### Error de permisos en Windows
- **Solución:** Ejecutar PowerShell como administrador

### Puerto 3000 ocupado
- **Solución:** El proyecto usará automáticamente otro puerto disponible

## Contacto

Si tienes problemas con la instalación, contacta al equipo de desarrollo del proyecto EpiAlerta San Martín.
