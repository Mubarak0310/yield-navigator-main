import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Leaf, AlertTriangle, FlaskConical, HeartPulse } from "lucide-react";
import type { Recommendation } from "@/lib/api";

interface Props {
  data: Recommendation;
}

function scoreColor(score: number) {
  if (score >= 75) return "text-leaf";
  if (score >= 50) return "text-sun";
  return "text-destructive";
}

function scoreBg(score: number) {
  if (score >= 75) return "bg-leaf/20";
  if (score >= 50) return "bg-sun/20";
  return "bg-destructive/20";
}

export default function ResultsDashboard({ data }: Props) {
  return (
    <div className="space-y-6">
      {/* Summary + Soil health */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg text-primary">Assessment Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed text-muted-foreground">{data.summary}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-lg">
              <HeartPulse className="h-5 w-5 text-leaf" /> Soil Health
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-3">
            <div className={`text-5xl font-bold ${scoreColor(data.soilHealthScore)}`}>
              {data.soilHealthScore}
            </div>
            <Progress value={data.soilHealthScore} className="h-3" />
            <span className="text-xs text-muted-foreground">out of 100</span>
          </CardContent>
        </Card>
      </div>

      {/* Crop recommendations */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg text-primary">
            <Leaf className="h-5 w-5" /> Recommended Crops
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.crops.map((crop) => (
              <div
                key={crop.name}
                className={`rounded-xl border p-4 ${scoreBg(crop.suitability)}`}
              >
                <div className="mb-2 flex items-center justify-between">
                  <h4 className="font-semibold">{crop.name}</h4>
                  <Badge variant="outline" className={scoreColor(crop.suitability)}>
                    {crop.suitability}%
                  </Badge>
                </div>
                <p className="mb-2 text-xs text-muted-foreground">{crop.reason}</p>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="rounded bg-background px-2 py-0.5">
                    Yield: {crop.expectedYield}
                  </span>
                  <span className="rounded bg-background px-2 py-0.5">
                    {crop.growingPeriod}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Fertilizer + Risks */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-lg">
              <FlaskConical className="h-5 w-5 text-earth" /> Fertilizer Advice
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {data.fertilizerAdvice}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Leaf className="h-5 w-5 text-primary" /> Sustainability Practices
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {data.sustainabilityPractices?.map((practice, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {practice}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-lg">
              <AlertTriangle className="h-5 w-5 text-sun" /> Risk Factors
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {data.risks.map((risk, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-sun" />
                  {risk}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
