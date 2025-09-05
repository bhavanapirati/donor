import { PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Droplets } from "lucide-react";

export const metadata = {
  title: "Donation History",
};

const donations = [
  { id: "DON-012", date: "May 22, 2024", location: "City Center Blood Bank", type: "Whole Blood", status: "Completed" },
  { id: "DON-011", date: "March 15, 2024", location: "Community Health Fair", type: "Power Red", status: "Completed" },
  { id: "DON-010", date: "January 02, 2024", location: "City Center Blood Bank", type: "Whole Blood", status: "Completed" },
  { id: "DON-009", date: "October 28, 2023", location: "Red Cross Drive", type: "Platelets", status: "Completed" },
  { id: "DON-008", date: "August 19, 2023", location: "City Center Blood Bank", type: "Whole Blood", status: "Completed" },
  { id: "DON-007", date: "May 01, 2023", location: "Mobile Donation Bus", type: "Whole Blood", status: "Completed" },
];

export default function HistoryPage() {
  return (
    <>
      <PageHeader
        title="Donation History"
        description="A record of your life-saving contributions. Thank you for your donations!"
      />
      <Card>
        <CardHeader>
          <CardTitle>Your Donations</CardTitle>
          <CardDescription>You have made {donations.length} donations. Every single one has made a difference.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Donation Type</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {donations.map((donation) => (
                <TableRow key={donation.id}>
                  <TableCell className="font-medium">{donation.date}</TableCell>
                  <TableCell>{donation.location}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                        <Droplets className="h-4 w-4 text-primary"/>
                        {donation.type}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge variant="outline" className="text-green-600 border-green-600">{donation.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
