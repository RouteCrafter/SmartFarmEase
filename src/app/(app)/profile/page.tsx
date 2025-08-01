import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { FilePenLine, Trash2 } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="grid gap-8 md:grid-cols-3">
      <div className="md:col-span-1">
        <Card>
          <CardHeader className="items-center text-center">
            <Avatar className="w-24 h-24 mb-4">
              <AvatarImage src="https://placehold.co/96x96" />
              <AvatarFallback>FN</AvatarFallback>
            </Avatar>
            <CardTitle className="font-headline">Farmer Name</CardTitle>
            <CardDescription>farmer@example.com</CardDescription>
            <CardDescription>+91 98765 43210</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full">Edit Profile</Button>
          </CardContent>
        </Card>
      </div>

      <div className="md:col-span-2 space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Farms Owned</CardTitle>
            <CardDescription>
              A list of all your registered farms.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              <li className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Green Valley Farms</p>
                  <p className="text-sm text-muted-foreground">50 Acres - Tomatoes</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon"><FilePenLine className="w-4 h-4" /></Button>
                  <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive"><Trash2 className="w-4 h-4" /></Button>
                </div>
              </li>
              <Separator />
               <li className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Sunrise Meadows</p>
                  <p className="text-sm text-muted-foreground">120 Acres - Corn</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon"><FilePenLine className="w-4 h-4" /></Button>
                  <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive"><Trash2 className="w-4 h-4" /></Button>
                </div>
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Services Listed</CardTitle>
            <CardDescription>
              Services you are offering on the marketplace.
            </CardDescription>
          </CardHeader>
          <CardContent>
             <ul className="space-y-4">
                <li className="flex items-center justify-between">
                    <div>
                    <p className="font-medium">Tractor Plowing</p>
                    <p className="text-sm text-muted-foreground">₹700/hour</p>
                    </div>
                    <div className="flex gap-2">
                    <Button variant="ghost" size="icon"><FilePenLine className="w-4 h-4" /></Button>
                    <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive"><Trash2 className="w-4 h-4" /></Button>
                    </div>
                </li>
             </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Crops Listed for Sale</CardTitle>
            <CardDescription>
              Your produce currently available on the marketplace.
            </CardDescription>
          </CardHeader>
          <CardContent>
             <ul className="space-y-4">
                <li className="flex items-center justify-between">
                    <div>
                    <p className="font-medium">Organic Tomatoes</p>
                    <p className="text-sm text-muted-foreground">500kg at ₹25/kg</p>
                    </div>
                    <div className="flex gap-2">
                    <Button variant="ghost" size="icon"><FilePenLine className="w-4 h-4" /></Button>
                    <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive"><Trash2 className="w-4 h-4" /></Button>
                    </div>
                </li>
             </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
