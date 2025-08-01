import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

const services = [
    { name: 'Drone Spraying', provider: 'AeroSpray Solutions', price: '1,500/acre', image: 'https://placehold.co/600x400', imageHint: 'drone spraying' },
    { name: 'Tractor Rental', provider: 'FarmHand Rentals', price: '800/hour', image: 'https://placehold.co/600x400', imageHint: 'tractor field' },
    { name: 'Soil Testing', provider: 'AgriLab Inc.', price: '500/sample', image: 'https://placehold.co/600x400', imageHint: 'soil testing' },
];

const inputs = [
    { name: 'Organic Fertilizer', price: '1,200/bag', image: 'https://placehold.co/600x400', imageHint: 'fertilizer bag' },
    { name: 'Tomato Seeds', price: '300/packet', image: 'https://placehold.co/600x400', imageHint: 'tomato seeds' },
    { name: 'Pesticide', price: '850/litre', image: 'https://placehold.co/600x400', imageHint: 'pesticide bottle' },
];

export default function MarketplacePage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Unified Marketplace</h1>
        <p className="text-muted-foreground">Your one-stop shop for all farming needs.</p>
      </div>
      <Tabs defaultValue="book-services" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
          <TabsTrigger value="book-services">Book Services</TabsTrigger>
          <TabsTrigger value="offer-services">Offer Services</TabsTrigger>
          <TabsTrigger value="sell-crops">Sell Crops</TabsTrigger>
          <TabsTrigger value="buy-inputs">Buy Inputs</TabsTrigger>
        </TabsList>
        
        <TabsContent value="book-services" className="mt-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map(service => (
              <Card key={service.name}>
                <CardHeader className="p-0">
                  <div className="aspect-video relative">
                    <Image src={service.image} alt={service.name} layout="fill" objectFit="cover" className="rounded-t-lg" data-ai-hint={service.imageHint} />
                  </div>
                  <div className="p-6 pb-0">
                    <CardTitle>{service.name}</CardTitle>
                    <CardDescription>{service.provider}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-2xl font-bold">₹{service.price}</p>
                </CardContent>
                <CardFooter>
                  <Button className="w-full">Book Now</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="offer-services" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Offer Your Service</CardTitle>
              <CardDescription>List your own services for other farmers to book.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="service-name">Service Name</Label>
                  <Input id="service-name" placeholder="e.g., Tractor Plowing" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="service-price">Price</Label>
                  <Input id="service-price" placeholder="e.g., ₹700/hour" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="service-description">Description</Label>
                <Textarea id="service-description" placeholder="Describe your service in detail." />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="area-coverage">Area Coverage (km)</Label>
                    <Input id="area-coverage" type="number" placeholder="e.g., 50" />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="availability">Availability</Label>
                    <Input id="availability" placeholder="e.g., Mon-Fri, 9am-5pm" />
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button>List Service</Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="sell-crops" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Sell Your Crops</CardTitle>
              <CardDescription>List your produce for buyers in the marketplace.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="crop-name">Crop Name</Label>
                  <Input id="crop-name" placeholder="e.g., Organic Tomatoes" />
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="crop-quantity">Quantity (kg)</Label>
                  <Input id="crop-quantity" type="number" placeholder="e.g., 500" />
                </div>
              </div>
               <div className="space-y-2">
                <Label htmlFor="crop-price">Price per kg</Label>
                <Input id="crop-price" type="number" placeholder="e.g., ₹25" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="crop-description">Description</Label>
                <Textarea id="crop-description" placeholder="Add details about your produce." />
              </div>
            </CardContent>
            <CardFooter>
              <Button>List for Sale</Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="buy-inputs" className="mt-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {inputs.map(input => (
                <Card key={input.name}>
                    <CardHeader className="p-0">
                        <div className="aspect-video relative">
                            <Image src={input.image} alt={input.name} layout="fill" objectFit="cover" className="rounded-t-lg" data-ai-hint={input.imageHint} />
                        </div>
                         <div className="p-6 pb-0">
                            <CardTitle>{input.name}</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent className="p-6">
                        <p className="text-2xl font-bold">₹{input.price}</p>
                    </CardContent>
                    <CardFooter>
                    <Button variant="secondary" className="w-full">Add to Cart</Button>
                    </CardFooter>
                </Card>
                ))}
            </div>
        </TabsContent>

      </Tabs>
    </div>
  );
}
