import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { MapPin, Clock } from "lucide-react";
import * as React from 'react';

export const metadata = {
  title: "Schedule Donation",
};

const locations = [
    { id: "loc1", name: "City Center Blood Bank", address: "123 Vitality Ave", timeSlots: ["9:00 AM", "11:00 AM", "2:00 PM"] },
    { id: "loc2", name: "Northside Community Hospital", address: "456 Kindness Blvd", timeSlots: ["10:00 AM", "1:00 PM", "4:00 PM"] },
];

export default function SchedulePage() {
  return (
    <>
      <PageHeader
        title="Schedule Your Donation"
        description="Choose a location, date, and time that works for you."
      />

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>1. Select a Location</CardTitle>
                </CardHeader>
                <CardContent>
                    <RadioGroup defaultValue="loc1" className="space-y-4">
                        {locations.map(loc => (
                             <Label key={loc.id} htmlFor={loc.id} className="flex items-center gap-4 border rounded-lg p-4 cursor-pointer hover:bg-accent/50 has-[input:checked]:bg-accent has-[input:checked]:border-accent-foreground">
                                <RadioGroupItem value={loc.id} id={loc.id} />
                                <div className="flex-1">
                                    <p className="font-semibold">{loc.name}</p>
                                    <p className="text-sm text-muted-foreground flex items-center gap-1"><MapPin className="h-3 w-3"/> {loc.address}</p>
                                </div>
                            </Label>
                        ))}
                    </RadioGroup>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>3. Select a Time</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-wrap gap-2">
                        {locations[0].timeSlots.map(time => (
                             <Button key={time} variant="outline" className="flex items-center gap-2">
                                <Clock className="h-4 w-4" /> {time}
                            </Button>
                        ))}
                    </div>
                </CardContent>
            </Card>

        </div>
        <div className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>2. Select a Date</CardTitle>
                </CardHeader>
                <CardContent className="flex justify-center">
                    <Calendar
                        mode="single"
                        // selected={date}
                        // onSelect={setDate}
                        className="rounded-md"
                    />
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Confirm Appointment</CardTitle>
                    <CardDescription>Please review your selection before confirming.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                    <p><span className="font-semibold">Location:</span> City Center Blood Bank</p>
                    <p><span className="font-semibold">Date:</span> Tuesday, July 30, 2024</p>
                    <p><span className="font-semibold">Time:</span> 11:00 AM</p>
                </CardContent>
                <CardContent>
                     <Button className="w-full">Confirm & Schedule</Button>
                </CardContent>
            </Card>
        </div>
      </div>
    </>
  );
}
