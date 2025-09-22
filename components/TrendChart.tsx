import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Skeleton } from "./ui/skeleton";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from "recharts";
import { useEpidemiologyData } from "../hooks/useEpidemiologyData";

// Monthly data for multiple diseases across different specialties (fallback)
const defaultMonthlyTrendData = [
  { month: '2024-01', influenza: 1250, covid19: 890, pneumonia: 450, tuberculosis: 78, heartDisease: 2100, diabetes: 1850, asthma: 670 },
  { month: '2024-02', influenza: 1180, covid19: 760, pneumonia: 420, tuberculosis: 82, heartDisease: 2050, diabetes: 1920, asthma: 645 },
  { month: '2024-03', influenza: 980, covid19: 650, pneumonia: 380, tuberculosis: 85, heartDisease: 1980, diabetes: 1980, asthma: 720 },
  { month: '2024-04', influenza: 720, covid19: 580, pneumonia: 340, tuberculosis: 79, heartDisease: 1920, diabetes: 2040, asthma: 790 },
  { month: '2024-05', influenza: 560, covid19: 520, pneumonia: 310, tuberculosis: 73, heartDisease: 1880, diabetes: 2100, asthma: 850 },
  { month: '2024-06', influenza: 480, covid19: 490, pneumonia: 290, tuberculosis: 68, heartDisease: 1850, diabetes: 2150, asthma: 920 },
  { month: '2024-07', influenza: 420, covid19: 470, pneumonia: 275, tuberculosis: 65, heartDisease: 1820, diabetes: 2200, asthma: 980 },
  { month: '2024-08', influenza: 380, covid19: 450, pneumonia: 260, tuberculosis: 62, heartDisease: 1790, diabetes: 2250, asthma: 1040 },
  { month: '2024-09', influenza: 450, covid19: 480, pneumonia: 285, tuberculosis: 67, heartDisease: 1810, diabetes: 2300, asthma: 950 },
  { month: '2024-10', influenza: 620, covid19: 540, pneumonia: 320, tuberculosis: 71, heartDisease: 1860, diabetes: 2350, asthma: 880 },
  { month: '2024-11', influenza: 850, covid19: 620, pneumonia: 370, tuberculosis: 75, heartDisease: 1920, diabetes: 2400, asthma: 820 },
  { month: '2024-12', influenza: 1120, covid19: 720, pneumonia: 410, tuberculosis: 80, heartDisease: 1980, diabetes: 2450, asthma: 750 }
];

// Transform trend data from service to chart format
function transformTrendData(trendData: any[]) {
  if (trendData.length === 0) return defaultMonthlyTrendData;
  
  // Group by month and aggregate by disease
  const monthlyData: { [month: string]: any } = {};
  
  trendData.forEach(item => {
    if (!monthlyData[item.month]) {
      monthlyData[item.month] = { month: item.month };
    }
    monthlyData[item.month][item.disease] = item.cases;
  });
  
  return Object.values(monthlyData);
}

export function TrendChart() {
  const { trendData, trendDataLoading, specialtyData, specialtyDataLoading } = useEpidemiologyData();

  const monthlyTrendData = transformTrendData(trendData);
  const displaySpecialtyData = specialtyData.length > 0 ? specialtyData : [
    { specialty: 'Enfermedades Infecciosas', cases: 4580, change: 12.5 },
    { specialty: 'Enfermedades Crónicas', cases: 8920, change: -3.2 },
    { specialty: 'Salud Ambiental', cases: 2340, change: 8.7 },
    { specialty: 'Salud Ocupacional', cases: 1560, change: -1.4 }
  ];

  if (trendDataLoading && specialtyDataLoading) {
    return (
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-64" />
            <Skeleton className="h-4 w-96" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-[300px] w-full" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-48" />
            <Skeleton className="h-4 w-72" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-[300px] w-full" />
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Tendencias Mensuales de Enfermedades</CardTitle>
          <CardDescription>
            Progresión de casos por principales categorías de enfermedades en San Martín durante los últimos 12 meses
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyTrendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="month" 
                tickFormatter={(value) => new Date(value + '-01').toLocaleDateString('es-PE', { month: 'short', year: '2-digit' })}
              />
              <YAxis />
              <Tooltip 
                labelFormatter={(value) => new Date(value + '-01').toLocaleDateString('es-PE', { month: 'long', year: 'numeric' })}
                formatter={(value, name) => {
                  const labels: Record<string, string> = {
                    influenza: 'Influenza',
                    covid19: 'COVID-19',
                    pneumonia: 'Neumonía',
                    heartDisease: 'Enfermedad Cardíaca',
                    diabetes: 'Diabetes',
                    asthma: 'Asma'
                  };
                  return [value, labels[name] || name];
                }}
              />
              <Line type="monotone" dataKey="influenza" stroke="hsl(var(--chart-1))" strokeWidth={2} />
              <Line type="monotone" dataKey="covid19" stroke="hsl(var(--chart-2))" strokeWidth={2} />
              <Line type="monotone" dataKey="pneumonia" stroke="hsl(var(--chart-3))" strokeWidth={2} />
              <Line type="monotone" dataKey="heartDisease" stroke="hsl(var(--chart-4))" strokeWidth={2} />
              <Line type="monotone" dataKey="diabetes" stroke="hsl(var(--chart-5))" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Casos por Especialidad</CardTitle>
          <CardDescription>
            Total de casos reportados por especialidad médica este mes en San Martín
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={displaySpecialtyData} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis 
                type="category" 
                dataKey="specialty" 
                width={120}
                tick={{ fontSize: 12 }}
              />
              <Tooltip 
                formatter={(value, name) => [value, name === 'cases' ? 'Casos' : 'Cambio %']}
              />
              <Bar 
                dataKey="cases" 
                fill="hsl(var(--chart-1))" 
                radius={[0, 4, 4, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}