
'use client';

import { useState, useEffect } from 'react';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Thermometer, Droplets, Wind, AlertTriangle, CheckCircle2, Circle, Lightbulb, Loader2 } from "lucide-react";
import Image from "next/image";
import { farms, cropTimelines, type Farm } from "@/lib/data";
import { getNextAction, type GetNextActionOutput } from '@/ai/flows/get-next-action';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

export default function FarmDetailsPage({ params }: { params: { farmId: string } }) {
  const [farm, setFarm] = useState<Farm | undefined>(undefined);
  const [nextAction, setNextAction] = useState<GetNextActionOutput | null>(null);
  const [isLoadingAction, setIsLoadingAction] = useState(false);

  useEffect(() => {
    const currentFarm = farms.find(f => f.name.toLowerCase().replace(/\s+/g, '-') === params.farmId);
    setFarm(currentFarm);
  }, [params.farmId]);
  
  useEffect(() => {
    if (farm) {
      handleGetNextAction();
    }
  }, [farm]);

  const handleGetNextAction = async () => {
    if (!farm) return;
    setIsLoadingAction(true);
    try {
      const action = await getNextAction({
        crop: farm.crop,
        stage: farm.stage,
        sensorReadings: {
          temperature: farm.temperature,
          humidity: farm.humidity,
          moisture: farm.moisture,
        },
        weatherForecast: "Sunny, 28°C, 5 km/h wind.", // Example data
      });
      setNextAction(action);
    } catch (error) {
      console.error("Error getting next action:", error);
    } finally {
      setIsLoadingAction(false);
    }
  };


  const cropTimeline = cropTimelines[farm?.crop.toLowerCase() as keyof typeof cropTimelines];

  if (!farm) {
    return <div>Farm not found</div>;
  }
  
  const currentStageIndex = cropTimeline?.stages.findIndex(s => s.name === farm.stage) ?? 0;

  return (
    <div className="flex flex-col gap-8">
       <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">{farm.name}</h1>
        <p className="text-muted-foreground">{farm.area} • {farm.crop}</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Crop Timeline</CardTitle>
                    <CardDescription>Follow the recommended stages for your {farm.crop}.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Accordion type="single" collapsible defaultValue={`item-${currentStageIndex}`}>
                    {cropTimeline?.stages.map((stage, index) => {
                        const isCompleted = index < currentStageIndex;
                        const isCurrent = index === currentStageIndex;

                        return (
                            <AccordionItem value={`item-${index}`} key={index}>
                                <AccordionTrigger>
                                    <div className="flex items-center gap-3">
                                        {isCompleted ? <CheckCircle2 className="h-5 w-5 text-green-500" /> : <Circle className="h-5 w-5 text-muted-foreground" />}
                                        <div>
                                            <h4 className="font-semibold">{stage.name}</h4>
                                            <p className="text-sm text-muted-foreground">Est. Duration: {stage.duration}</p>
                                        </div>
                                         {isCurrent && <Badge>Current Stage</Badge>}
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="pl-10 space-y-4">
                                    <div className="space-y-2">
                                        {stage.tasks.map((task, taskIndex) => (
                                            <div key={taskIndex} className="flex items-center space-x-2">
                                                <Checkbox id={`task-${index}-${taskIndex}`} checked={isCompleted} />
                                                <Label htmlFor={`task-${index}-${taskIndex}`} className={isCompleted ? 'line-through text-muted-foreground' : ''}>{task}</Label>
                                            </div>
                                        ))}
                                    </div>
                                    {isCurrent && <Button size="sm">Mark as Complete</Button>}
                                </AccordionContent>
                            </AccordionItem>
                        )
                    })}
                    </Accordion>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Next Recommended Action</CardTitle>
                    <CardDescription>AI-powered advice to optimize your yield.</CardDescription>
                </CardHeader>
                <CardContent>
                    {isLoadingAction ? (
                        <div className="flex items-center gap-3 text-muted-foreground">
                            <Loader2 className="h-5 w-5 animate-spin" />
                            <span>Generating recommendation...</span>
                        </div>
                    ) : nextAction ? (
                         <div className="flex items-start gap-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                            <Lightbulb className="h-6 w-6 text-amber-500 mt-1" />
                            <div className="flex-1">
                                <h4 className="font-bold text-lg text-amber-900">{nextAction.actionTitle}</h4>
                                <p className="text-amber-800">{nextAction.actionDetails}</p>
                            </div>
                        </div>
                    ) : (
                         <p className="text-muted-foreground">No recommendation available.</p>
                    )}
                </CardContent>
            </Card>
        </div>
        <div className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>IoT Sensor Readings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                     <div className="grid grid-cols-3 gap-4 text-center">
                        <div className="flex flex-col items-center gap-1 p-2 rounded-lg bg-muted">
                            <Droplets className="h-6 w-6 text-primary" />
                            <p className="text-lg font-bold">{farm.moisture}%</p>
                            <p className="text-xs text-muted-foreground">Moisture</p>
                        </div>
                        <div className="flex flex-col items-center gap-1 p-2 rounded-lg bg-muted">
                            <Thermometer className="h-6 w-6 text-destructive" />
                            <p className="text-lg font-bold">{farm.temperature}°C</p>
                            <p className="text-xs text-muted-foreground">Temperature</p>
                        </div>
                        <div className="flex flex-col items-center gap-1 p-2 rounded-lg bg-muted">
                            <Wind className="h-6 w-6 text-blue-500" />
                            <p className="text-lg font-bold">{farm.humidity}%</p>
                            <p className="text-xs text-muted-foreground">Humidity</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Risk Alerts</CardTitle>
                </CardHeader>
                <CardContent>
                    {farm.alerts.length > 0 ? (
                        <div className="space-y-2">
                        {farm.alerts.map((alert, index) => (
                            <div key={index} className="flex items-center gap-2 text-sm text-destructive font-medium p-2 bg-destructive/10 rounded-md">
                            <AlertTriangle className="h-4 w-4" />
                            <span>{alert}</span>
                            </div>
                        ))}
                        </div>
                    ) : (
                        <p className="text-sm text-muted-foreground">No active alerts.</p>
                    )}
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>Weather Forecast</CardTitle>
                </CardHeader>
                <CardContent>
                    {/* Placeholder for weather forecast */}
                    <p className="text-sm text-muted-foreground">Sunny, 28°C, 5 km/h wind.</p>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
