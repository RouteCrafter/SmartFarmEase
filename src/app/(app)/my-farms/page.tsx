
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Thermometer, Droplets, Wind, AlertTriangle } from "lucide-react";
import Link from "next/link";
import { farms } from "@/lib/data";


export default function MyFarmsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">My Farms</h1>
        <p className="text-muted-foreground">Manage and monitor all your farms in one place.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
        {farms.map((farm) => (
          <Card key={farm.name} className="flex flex-col">
            <CardHeader>
              <div className="flex justify-between items-start">
                  <div>
                    <CardTitle>{farm.name}</CardTitle>
                    <CardDescription>{farm.area} • Device ID: {farm.deviceId}</CardDescription>
                  </div>
                   <Badge variant={farm.status === 'Healthy' ? 'secondary' : 'destructive'}>
                    {farm.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium">{farm.crop}</p>
                  <p className="text-sm text-muted-foreground">{farm.stage} ({farm.daysToHarvest} days left)</p>
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="flex flex-col items-center gap-1">
                  <Droplets className="h-5 w-5 text-primary" />
                  <p className="text-sm font-semibold">{farm.moisture}%</p>
                  <p className="text-xs text-muted-foreground">Moisture</p>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Thermometer className="h-5 w-5 text-destructive" />
                  <p className="text-sm font-semibold">{farm.temperature}°C</p>
                  <p className="text-xs text-muted-foreground">Temperature</p>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Wind className="h-5 w-5 text-blue-500" />
                  <p className="text-sm font-semibold">{farm.humidity}%</p>
                  <p className="text-xs text-muted-foreground">Humidity</p>
                </div>
              </div>

              {farm.alerts.length > 0 && (
                <div>
                  <h4 className="text-sm font-medium mb-2">Active Alerts</h4>
                  <div className="space-y-2">
                    {farm.alerts.map((alert, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm text-destructive">
                        <AlertTriangle className="h-4 w-4" />
                        <span>{alert}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
            <CardFooter>
              <Button className="w-full" asChild>
                <Link href={`/my-farms/${farm.name.toLowerCase().replace(/\s+/g, '-')}`}>View Details</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
