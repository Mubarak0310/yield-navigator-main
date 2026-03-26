import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Sprout, Thermometer, CloudRain, FlaskConical } from "lucide-react";
import type { CropInput } from "@/lib/api";

const seasons = ["Spring", "Summer", "Autumn", "Winter"];
const soilTypes = ["Clay", "Sandy", "Loamy", "Silt", "Peaty", "Chalky"];
const climates = ["Tropical", "Arid", "Temperate", "Continental", "Mediterranean"];

interface Props {
  onSubmit: (input: CropInput) => void;
  isLoading: boolean;
}

export default function CropForm({ onSubmit, isLoading }: Props) {
  const [season, setSeason] = useState("");
  const [soilType, setSoilType] = useState("");
  const [climate, setClimate] = useState("");
  const [nitrogen, setNitrogen] = useState("");
  const [phosphorus, setPhosphorus] = useState("");
  const [potassium, setPotassium] = useState("");
  const [rainfall, setRainfall] = useState("");
  const [temperature, setTemperature] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      season,
      soilType,
      nitrogen: Number(nitrogen),
      phosphorus: Number(phosphorus),
      potassium: Number(potassium),
      climate,
      rainfall: Number(rainfall),
      temperature: Number(temperature),
    });
  };

  const isValid =
    season && soilType && climate && nitrogen && phosphorus && potassium && rainfall && temperature;

  return (
    <Card className="border-2 border-primary/20 shadow-lg">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-2xl text-primary">
          <Sprout className="h-6 w-6" />
          Soil & Climate Data
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Enter your field conditions for AI-powered crop recommendations.
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Dropdowns row */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label>Season</Label>
              <Select value={season} onValueChange={setSeason}>
                <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent>
                  {seasons.map((s) => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Soil Type</Label>
              <Select value={soilType} onValueChange={setSoilType}>
                <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent>
                  {soilTypes.map((s) => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Climate</Label>
              <Select value={climate} onValueChange={setClimate}>
                <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent>
                  {climates.map((c) => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* NPK */}
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-earth">
              <FlaskConical className="h-4 w-4" /> NPK Values (kg/ha)
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground">Nitrogen (N)</Label>
                <Input type="number" min={0} value={nitrogen} onChange={(e) => setNitrogen(e.target.value)} placeholder="e.g. 80" />
              </div>
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground">Phosphorus (P)</Label>
                <Input type="number" min={0} value={phosphorus} onChange={(e) => setPhosphorus(e.target.value)} placeholder="e.g. 40" />
              </div>
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground">Potassium (K)</Label>
                <Input type="number" min={0} value={potassium} onChange={(e) => setPotassium(e.target.value)} placeholder="e.g. 60" />
              </div>
            </div>
          </div>

          {/* Climate data */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label className="flex items-center gap-1">
                <CloudRain className="h-4 w-4 text-sky" /> Rainfall (mm/year)
              </Label>
              <Input type="number" min={0} value={rainfall} onChange={(e) => setRainfall(e.target.value)} placeholder="e.g. 1200" />
            </div>
            <div className="space-y-2">
              <Label className="flex items-center gap-1">
                <Thermometer className="h-4 w-4 text-destructive" /> Temperature (°C)
              </Label>
              <Input type="number" value={temperature} onChange={(e) => setTemperature(e.target.value)} placeholder="e.g. 28" />
            </div>
          </div>

          <Button
            type="submit"
            className="w-full text-base font-semibold"
            size="lg"
            disabled={!isValid || isLoading}
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                Analyzing…
              </span>
            ) : (
              "Get Crop Recommendations"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
