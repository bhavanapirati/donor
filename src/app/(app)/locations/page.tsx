import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { LocateFixed, MapPin, Phone, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Find Donation Centers",
};

const locations = [
    {
        name: "City Center Blood Bank",
        address: "123 Vitality Ave, Metropolis, 10101",
        phone: "(555) 123-4567",
        hours: "Mon-Fri: 8am - 6pm, Sat: 9am - 2pm",
        distance: "2.5 miles away"
    },
    {
        name: "Northside Community Hospital",
        address: "456 Kindness Blvd, Metropolis, 10102",
        phone: "(555) 987-6543",
        hours: "Mon-Sun: 24 hours (Appointment recommended)",
        distance: "5.1 miles away"
    },
    {
        name: "Red Cross Mobile Drive - Downtown",
        address: "Town Square Park (Location varies)",
        phone: "(555) 555-5555",
        hours: "Next event: July 15th, 10am - 4pm",
        distance: "3.0 miles away"
    }
];

export default function LocationsPage() {
  return (
    <>
      <PageHeader
        title="Find Donation Centers"
        description="Locate a convenient blood bank or mobile drive near you."
      >
        <Button>
          <LocateFixed className="mr-2 h-4 w-4" /> Use My Location
        </Button>
      </PageHeader>

      <Card className="mb-8">
        <CardContent className="p-2">
            <div className="aspect-video w-full rounded-lg overflow-hidden relative">
                <Image 
                    src="https://picsum.photos/1200/600"
                    alt="Map of donation centers"
                    data-ai-hint="map city"
                    fill
                    className="object-cover"
                />
                 <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <div className="bg-background/80 p-4 rounded-lg text-center">
                        <p className="font-semibold">Map View Placeholder</p>
                        <p className="text-sm text-muted-foreground">Integration requires a map provider API key.</p>
                    </div>
                </div>
            </div>
        </CardContent>
      </Card>
      
      <div className="space-y-6">
        {locations.map((loc, index) => (
            <Card key={index}>
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle>{loc.name}</CardTitle>
                            <CardDescription className="text-primary font-semibold">{loc.distance}</CardDescription>
                        </div>
                        <Button asChild>
                            <Link href="/schedule">Schedule</Link>
                        </Button>
                    </div>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="h-4 w-4 flex-shrink-0" />
                        <span>{loc.address}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <Phone className="h-4 w-4 flex-shrink-0" />
                        <span>{loc.phone}</span>
                    </div>
                     <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="h-4 w-4 flex-shrink-0" />
                        <span>{loc.hours}</span>
                    </div>
                </CardContent>
            </Card>
        ))}
      </div>
    </>
  );
}
