import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export const metadata = {
  title: "Profile",
};

export default function ProfilePage() {
  return (
    <>
      <PageHeader
        title="Your Profile"
        description="Manage your personal information and preferences."
      />
      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle>Personal Information</CardTitle>
                    <CardDescription>Keep your contact details up to date.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="firstName">First Name</Label>
                            <Input id="firstName" defaultValue="Jane" />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="lastName">Last Name</Label>
                            <Input id="lastName" defaultValue="Donor" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" type="email" defaultValue="jane.donor@example.com" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input id="phone" type="tel" defaultValue="(555) 123-4567" />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="address">Address</Label>
                        <Input id="address" defaultValue="123 Lifesaver Lane" />
                    </div>
                    <div className="flex justify-end">
                        <Button>Save Changes</Button>
                    </div>
                </CardContent>
            </Card>
        </div>
        <div>
            <Card>
                <CardHeader>
                    <CardTitle>Medical Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                     <div className="space-y-2">
                        <Label htmlFor="bloodType">Blood Type</Label>
                        <Select defaultValue="o-positive">
                            <SelectTrigger id="bloodType">
                                <SelectValue placeholder="Select blood type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="a-positive">A+</SelectItem>
                                <SelectItem value="a-negative">A-</SelectItem>
                                <SelectItem value="b-positive">B+</SelectItem>
                                <SelectItem value="b-negative">B-</SelectItem>
                                <SelectItem value="ab-positive">AB+</SelectItem>
                                <SelectItem value="ab-negative">AB-</SelectItem>
                                <SelectItem value="o-positive">O+</SelectItem>
                                <SelectItem value="o-negative">O-</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="flex justify-end">
                        <Button>Save Medical Info</Button>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </>
  );
}
