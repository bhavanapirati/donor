import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { InsightsForm } from "./insights-form";

export const metadata = {
  title: "Personalized Health Insights",
};

export default function InsightsPage() {
  return (
    <>
      <PageHeader
        title="Personalized Health Insights"
        description="Get AI-powered tips to stay healthy for your next donation."
      />
      <Card>
        <CardHeader>
          <CardTitle>Generate Your Health Tips</CardTitle>
          <CardDescription>
            Provide some information to generate personalized recommendations for maintaining your health as a regular donor.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <InsightsForm />
        </CardContent>
      </Card>
    </>
  );
}
