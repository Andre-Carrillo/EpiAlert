import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Skeleton } from "./ui/skeleton";
import { X } from "lucide-react";

export interface DiseaseData {
  specialty: string;
  category: string;
  group: string;
  diseases: string[];
}

// Default structure as fallback
export const defaultDiseaseStructure: DiseaseData[] = [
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

interface DiseaseFilterProps {
  diseaseStructure?: DiseaseData[];
  selectedSpecialty?: string;
  selectedCategory?: string;
  selectedGroup?: string;
  selectedDiseases: string[];
  onSpecialtyChange: (specialty: string | undefined) => void;
  onCategoryChange: (category: string | undefined) => void;
  onGroupChange: (group: string | undefined) => void;
  onDiseaseToggle: (disease: string) => void;
  onClearFilters: () => void;
  loading?: boolean;
}

export function DiseaseFilter({
  diseaseStructure = defaultDiseaseStructure,
  selectedSpecialty,
  selectedCategory,
  selectedGroup,
  selectedDiseases,
  onSpecialtyChange,
  onCategoryChange,
  onGroupChange,
  onDiseaseToggle,
  onClearFilters,
  loading = false
}: DiseaseFilterProps) {
  const specialties = [...new Set(diseaseStructure.map(d => d.specialty))];
  const categories = selectedSpecialty 
    ? [...new Set(diseaseStructure.filter(d => d.specialty === selectedSpecialty).map(d => d.category))]
    : [];
  const groups = selectedCategory 
    ? [...new Set(diseaseStructure.filter(d => d.category === selectedCategory).map(d => d.group))]
    : [];
  const diseases = selectedGroup 
    ? diseaseStructure.find(d => d.group === selectedGroup)?.diseases || []
    : [];

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <Skeleton className="h-6 w-48" />
            <Skeleton className="h-8 w-24" />
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Filtros de Enfermedades</CardTitle>
          <Button variant="outline" size="sm" onClick={onClearFilters}>
            Limpiar Todo
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Especialidad</label>
            <Select value={selectedSpecialty || ""} onValueChange={(value) => onSpecialtyChange(value || undefined)}>
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar especialidad" />
              </SelectTrigger>
              <SelectContent>
                {specialties.map(specialty => (
                  <SelectItem key={specialty} value={specialty}>{specialty}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Categoría</label>
            <Select 
              value={selectedCategory || ""} 
              onValueChange={(value) => onCategoryChange(value || undefined)}
              disabled={!selectedSpecialty}
            >
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar categoría" />
              </SelectTrigger>
              <SelectContent>
                {categories.map(category => (
                  <SelectItem key={category} value={category}>{category}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Grupo</label>
            <Select 
              value={selectedGroup || ""} 
              onValueChange={(value) => onGroupChange(value || undefined)}
              disabled={!selectedCategory}
            >
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar grupo" />
              </SelectTrigger>
              <SelectContent>
                {groups.map(group => (
                  <SelectItem key={group} value={group}>{group}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {selectedGroup && diseases.length > 0 && (
          <div className="space-y-2">
            <label className="text-sm font-medium">Enfermedades</label>
            <div className="flex flex-wrap gap-2">
              {diseases.map(disease => (
                <Badge
                  key={disease}
                  variant={selectedDiseases.includes(disease) ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => onDiseaseToggle(disease)}
                >
                  {disease}
                  {selectedDiseases.includes(disease) && (
                    <X className="size-3 ml-1" />
                  )}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {selectedDiseases.length > 0 && (
          <div className="space-y-2">
            <label className="text-sm font-medium">Enfermedades Seleccionadas ({selectedDiseases.length})</label>
            <div className="flex flex-wrap gap-2">
              {selectedDiseases.map(disease => (
                <Badge key={disease} variant="secondary">
                  {disease}
                  <X 
                    className="size-3 ml-1 cursor-pointer" 
                    onClick={() => onDiseaseToggle(disease)}
                  />
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}