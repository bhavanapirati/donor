import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";
import { ArrowRight, CalendarPlus, Droplets, HeartPulse, ShieldCheck, User } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const stats = [
    { title: "Total Donations", value: "12", icon: Droplets, description: "You're a hero!" },
    { title: "Next Eligible On", value: "July 28, 2024", icon: HeartPulse, description: "In 34 days" },
    { title: "Last Donation", value: "May 22, 2024", icon: CalendarPlus, description: "at City Center" },
    { title: "Blood Type", value: "O+", icon: User, description: "Universal Donor" },
  ];

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Welcome back, Jane! Here's a summary of your life-saving journey."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>Ready to Donate Again?</CardTitle>
            <CardDescription>Check your eligibility and find a convenient time to give the gift of life.</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow">
            <p className="text-sm text-muted-foreground">The need for blood is constant. Your next donation can save up to three lives. Schedule an appointment today.</p>
          </CardContent>
          <CardFooter>
            <Button asChild>
              <Link href="/schedule">
                Schedule Donation <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardFooter>
        </Card>
        
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>Not Sure If You're Eligible?</CardTitle>
            <CardDescription>Use our quick AI-powered tool to check your eligibility based on the latest guidelines.</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow">
            <p className="text-sm text-muted-foreground">Answer a few simple questions to find out if you can donate. It only takes a minute!</p>
          </CardContent>
          <CardFooter>
            <Button variant="secondary" asChild>
              <Link href="/eligibility-check">
                Check Eligibility <ShieldCheck className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </>
  );
}
