import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { EligibilityCheckForm } from "./eligibility-check-form";

export const metadata = {
  title: "Eligibility Check",
};

export default function EligibilityCheckPage() {
  return (
    <>
      <PageHeader
        title="Eligibility Checker"
        description="Find out if you're eligible to donate with our quick AI-powered checker."
      />
      <Card>
        <CardHeader>
          <CardTitle>Check Your Eligibility</CardTitle>
          <CardDescription>
            Please provide the date of your last donation and a brief description of your current health. This tool provides a preliminary assessment based on general guidelines.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <EligibilityCheckForm />
        </CardContent>
      </Card>
    </>
  );
}
