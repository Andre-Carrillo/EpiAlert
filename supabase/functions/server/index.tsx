import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import { logger } from 'npm:hono/logger';
import { createClient } from 'npm:@supabase/supabase-js@2';
import * as kv from './kv_store.tsx';

const app = new Hono();

// CORS middleware
app.use('*', cors({
  origin: ['http://localhost:3000', 'https://*.vercel.app', 'https://*.figma.com'],
  allowHeaders: ['Content-Type', 'Authorization'],
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
}));

// Logger middleware
app.use('*', logger(console.log));

// Create Supabase client
const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
);

// Helper function to handle errors
const handleError = (error: unknown, context: string) => {
  console.error(`Error in ${context}:`, error);
  return new Response(
    JSON.stringify({ 
      error: `Error en ${context}: ${error instanceof Error ? error.message : 'Error desconocido'}` 
    }),
    { 
      status: 500, 
      headers: { 'Content-Type': 'application/json' }
    }
  );
};

// Routes for epidemiological data

// Get active alerts
app.get('/make-server-c5ae8de3/alerts/active', async (c) => {
  try {
    const alerts = await kv.getByPrefix('alert:active:');
    const parsedAlerts = alerts.map(alert => JSON.parse(alert.value));
    return c.json(parsedAlerts);
  } catch (error) {
    return handleError(error, 'obtener alertas activas');
  }
});

// Get recent alerts
app.get('/make-server-c5ae8de3/alerts/recent', async (c) => {
  try {
    const limit = parseInt(c.req.query('limit') || '10');
    const alerts = await kv.getByPrefix('alert:');
    const parsedAlerts = alerts
      .map(alert => JSON.parse(alert.value))
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      .slice(0, limit);
    return c.json(parsedAlerts);
  } catch (error) {
    return handleError(error, 'obtener alertas recientes');
  }
});

// Get key metrics
app.get('/make-server-c5ae8de3/metrics/key', async (c) => {
  try {
    const metrics = await kv.getByPrefix('metric:key:');
    const parsedMetrics = metrics.map(metric => JSON.parse(metric.value));
    return c.json(parsedMetrics);
  } catch (error) {
    return handleError(error, 'obtener métricas clave');
  }
});

// Get trend data
app.get('/make-server-c5ae8de3/trends', async (c) => {
  try {
    const months = parseInt(c.req.query('months') || '12');
    const trends = await kv.getByPrefix('trend:');
    const parsedTrends = trends
      .map(trend => JSON.parse(trend.value))
      .slice(-months);
    return c.json(parsedTrends);
  } catch (error) {
    return handleError(error, 'obtener datos de tendencias');
  }
});

// Get specialty data
app.get('/make-server-c5ae8de3/data/specialty', async (c) => {
  try {
    const specialtyData = await kv.getByPrefix('specialty:');
    const parsedData = specialtyData.map(data => JSON.parse(data.value));
    return c.json(parsedData);
  } catch (error) {
    return handleError(error, 'obtener datos por especialidad');
  }
});

// Get geographic/province data
app.get('/make-server-c5ae8de3/data/geographic', async (c) => {
  try {
    const provinceData = await kv.getByPrefix('province:');
    const parsedData = provinceData.map(data => JSON.parse(data.value));
    return c.json(parsedData);
  } catch (error) {
    return handleError(error, 'obtener datos geográficos');
  }
});

// Get epidemiological data with filters
app.get('/make-server-c5ae8de3/data/epidemiological', async (c) => {
  try {
    const specialty = c.req.query('specialty');
    const category = c.req.query('category');
    const group = c.req.query('group');
    const diseases = c.req.query('diseases');
    const province = c.req.query('province');
    const startDate = c.req.query('startDate');
    const endDate = c.req.query('endDate');

    // Get all epidemiological records
    const records = await kv.getByPrefix('epi:record:');
    let parsedRecords = records.map(record => JSON.parse(record.value));

    // Apply filters
    if (specialty) {
      parsedRecords = parsedRecords.filter(record => record.specialty === specialty);
    }
    if (category) {
      parsedRecords = parsedRecords.filter(record => record.category === category);
    }
    if (group) {
      parsedRecords = parsedRecords.filter(record => record.group === group);
    }
    if (diseases) {
      const diseaseList = diseases.split(',');
      parsedRecords = parsedRecords.filter(record => diseaseList.includes(record.disease));
    }
    if (province) {
      parsedRecords = parsedRecords.filter(record => record.province === province);
    }
    if (startDate) {
      parsedRecords = parsedRecords.filter(record => record.date >= startDate);
    }
    if (endDate) {
      parsedRecords = parsedRecords.filter(record => record.date <= endDate);
    }

    return c.json(parsedRecords);
  } catch (error) {
    return handleError(error, 'obtener datos epidemiológicos');
  }
});

// Get system status
app.get('/make-server-c5ae8de3/system/status', async (c) => {
  try {
    const status = await kv.get('system:status');
    if (status) {
      return c.json(JSON.parse(status));
    } else {
      // Return default status if not found
      const defaultStatus = {
        status: 'operational',
        last_update: new Date().toISOString(),
        total_alerts: 0,
        critical_alerts: 0
      };
      return c.json(defaultStatus);
    }
  } catch (error) {
    return handleError(error, 'obtener estado del sistema');
  }
});

// Get disease structure
app.get('/make-server-c5ae8de3/data/disease-structure', async (c) => {
  try {
    const structure = await kv.get('disease:structure');
    if (structure) {
      return c.json(JSON.parse(structure));
    } else {
      // Return default structure if not found
      const defaultStructure = [
        {
          specialty: "Enfermedades Infecciosas",
          category: "Infecciones Respiratorias",
          group: "Respiratorias Virales",
          diseases: ["Influenza A", "Influenza B", "COVID-19", "VRS", "Resfriado Común"]
        },
        {
          specialty: "Enfermedades Infecciosas",
          category: "Infecciones Respiratorias", 
          group: "Respiratorias Bacterianas",
          diseases: ["Neumonía", "Tuberculosis", "Tos Ferina", "Faringitis Estreptocócica"]
        },
        {
          specialty: "Enfermedades Infecciosas",
          category: "Infecciones Gastrointestinales",
          group: "Enfermedades Transmitidas por Alimentos",
          diseases: ["Salmonela", "E. coli", "Norovirus", "Campylobacter"]
        },
        {
          specialty: "Enfermedades Infecciosas",
          category: "Enfermedades Transmitidas por Vectores",
          group: "Transmitidas por Mosquitos",
          diseases: ["Virus del Nilo Occidental", "Zika", "Dengue", "Chikungunya"]
        },
        {
          specialty: "Enfermedades Crónicas",
          category: "Cardiovascular",
          group: "Enfermedades Cardíacas",
          diseases: ["Enfermedad Coronaria", "Insuficiencia Cardíaca", "Hipertensión", "Accidente Cerebrovascular"]
        },
        {
          specialty: "Enfermedades Crónicas",
          category: "Trastornos Metabólicos",
          group: "Diabetes",
          diseases: ["Diabetes Tipo 1", "Diabetes Tipo 2", "Diabetes Gestacional"]
        },
        {
          specialty: "Salud Ambiental",
          category: "Relacionado con Calidad del Aire",
          group: "Condiciones Respiratorias",
          diseases: ["Asma", "EPOC", "Cáncer de Pulmón", "Neumoconiosis"]
        },
        {
          specialty: "Salud Ocupacional",
          category: "Lesiones Laborales",
          group: "Lesiones Físicas",
          diseases: ["Lesiones de Espalda", "Tensión Repetitiva", "Exposición Química", "Pérdida Auditiva"]
        }
      ];
      return c.json(defaultStructure);
    }
  } catch (error) {
    return handleError(error, 'obtener estructura de enfermedades');
  }
});

// Create new alert
app.post('/make-server-c5ae8de3/alerts', async (c) => {
  try {
    const alertData = await c.req.json();
    const alertId = crypto.randomUUID();
    const alert = {
      id: alertId,
      ...alertData,
      created_at: new Date().toISOString()
    };
    
    await kv.set(`alert:${alertId}`, JSON.stringify(alert));
    if (alert.status === 'active') {
      await kv.set(`alert:active:${alertId}`, JSON.stringify(alert));
    }
    
    return c.json(alert);
  } catch (error) {
    return handleError(error, 'crear alerta');
  }
});

// Update alert status
app.patch('/make-server-c5ae8de3/alerts/:id/status', async (c) => {
  try {
    const alertId = c.req.param('id');
    const { status } = await c.req.json();
    
    const existingAlert = await kv.get(`alert:${alertId}`);
    if (!existingAlert) {
      return c.json({ error: 'Alerta no encontrada' }, 404);
    }
    
    const alert = JSON.parse(existingAlert);
    alert.status = status;
    
    await kv.set(`alert:${alertId}`, JSON.stringify(alert));
    
    if (status === 'active') {
      await kv.set(`alert:active:${alertId}`, JSON.stringify(alert));
    } else {
      await kv.del(`alert:active:${alertId}`);
    }
    
    return c.json(alert);
  } catch (error) {
    return handleError(error, 'actualizar estado de alerta');
  }
});

// Initialize sample data endpoint (for testing)
app.post('/make-server-c5ae8de3/init-sample-data', async (c) => {
  try {
    // Initialize with sample data for testing
    const sampleMetrics = [
      {
        id: crypto.randomUUID(),
        metric_name: "Total Casos Mensuales",
        metric_value: 17400,
        change_percentage: 5.8,
        period: "monthly",
        created_at: new Date().toISOString()
      },
      {
        id: crypto.randomUUID(),
        metric_name: "Grupos de Enfermedades Activos",
        metric_value: 24,
        change_percentage: -2.1,
        period: "monthly",
        created_at: new Date().toISOString()
      },
      {
        id: crypto.randomUUID(),
        metric_name: "Especialidades de Alto Riesgo",
        metric_value: 3,
        change_percentage: 15.4,
        period: "monthly",
        created_at: new Date().toISOString()
      },
      {
        id: crypto.randomUUID(),
        metric_name: "Meses Desde Última Alerta Crítica",
        metric_value: 2,
        period: "monthly",
        created_at: new Date().toISOString()
      }
    ];

    // Store sample metrics
    for (const metric of sampleMetrics) {
      await kv.set(`metric:key:${metric.id}`, JSON.stringify(metric));
    }

    return c.json({ message: 'Datos de muestra inicializados correctamente' });
  } catch (error) {
    return handleError(error, 'inicializar datos de muestra');
  }
});

// Health check endpoint
app.get('/make-server-c5ae8de3/health', (c) => {
  return c.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    service: 'Sistema EpiAlerta - San Martín' 
  });
});

// Start the server
Deno.serve(app.fetch);