import { Plus, ListTree, Tractor, Recycle, Wheat } from "lucide-react";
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
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <section>
        <h2 className="text-2xl font-bold tracking-tight mb-4 font-headline">Quick Actions</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Button size="lg" className="justify-start gap-2">
            <Plus className="h-5 w-5" />
            Add New Field
          </Button>
          <Button size="lg" className="justify-start gap-2">
            <Wheat className="h-5 w-5" />
            List Crop for Sale
          </Button>
          <Button size="lg" className="justify-start gap-2">
            <Tractor className="h-5 w-5" />
            Book Service
          </Button>
          <Button size="lg" className="justify-start gap-2">
            <Recycle className="h-5 w-5" />
            Start New Crop Cycle
          </Button>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold tracking-tight mb-4 font-headline">Crop Timelines</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Tomatoes</CardTitle>
              <CardDescription>Green Valley Farms</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Current Stage</span>
                <Badge variant="secondary">Flowering</Badge>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium">45 days to harvest</span>
                  <span className="text-sm font-medium">65%</span>
                </div>
                <Progress value={65} aria-label="65% complete" />
              </div>
              <div className="flex justify-between items-center">
                 <span className="text-sm text-muted-foreground">Alerts</span>
                 <Badge variant="destructive" className="gap-1.5">
                    <div className="h-2 w-2 rounded-full bg-white animate-pulse" />
                    2 Alerts
                </Badge>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full">Manage Farm</Button>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Corn</CardTitle>
              <CardDescription>Sunrise Meadows</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Current Stage</span>
                <Badge variant="secondary">Vegetative</Badge>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium">70 days to harvest</span>
                  <span className="text-sm font-medium">30%</span>
                </div>
                <Progress value={30} aria-label="30% complete" />
              </div>
               <div className="flex justify-between items-center">
                 <span className="text-sm text-muted-foreground">Alerts</span>
                 <Badge variant="outline">No Alerts</Badge>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full">Manage Farm</Button>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Potatoes</CardTitle>
              <CardDescription>Riverbend Fields</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Current Stage</span>
                <Badge variant="secondary">Tuber Initiation</Badge>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium">60 days to harvest</span>
                  <span className="text-sm font-medium">40%</span>
                </div>
                <Progress value={40} aria-label="40% complete" />
              </div>
               <div className="flex justify-between items-center">
                 <span className="text-sm text-muted-foreground">Alerts</span>
                 <Badge variant="outline">No Alerts</Badge>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full">Manage Farm</Button>
            </CardFooter>
          </Card>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold tracking-tight mb-4 font-headline">Booked Services</h2>
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Service</TableHead>
                <TableHead>Farm</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">Drone Spraying</TableCell>
                <TableCell>Green Valley Farms</TableCell>
                <TableCell>2024-08-15</TableCell>
                <TableCell><Badge>Upcoming</Badge></TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Tractor Rental</TableCell>
                <TableCell>Sunrise Meadows</TableCell>
                <TableCell>2024-08-10</TableCell>
                <TableCell><Badge variant="secondary">Completed</Badge></TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </Card>
      </section>
    </div>
  );
}
