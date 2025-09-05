"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Lightbulb, Loader2, Sparkles, XCircle } from "lucide-react";

import { generateHealthInsights } from "@/ai/flows/personalized-health-insights";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const formSchema = z.object({
  bloodType: z.string({ required_error: "Please select your blood type." }),
  generalHealthStatus: z.string().min(10, "Please describe your health (min 10 chars).").max(200, "Description too long (max 200 chars)."),
  donationHistory: z.string().min(10, "Please describe your donation history (min 10 chars).").max(500, "History too long (max 500 chars)."),
});

type FormValues = z.infer<typeof formSchema>;

const defaultDonationHistory = `- Donated whole blood every 3-4 months for the past 2 years.
- Last donation was Power Red.
- Occasionally feel tired for a day after donation.`;

export function InsightsForm() {
  const [loading, setLoading] = React.useState(false);
  const [result, setResult] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      bloodType: "O+",
      generalHealthStatus: "Generally healthy, I exercise 3 times a week. No chronic conditions.",
      donationHistory: defaultDonationHistory,
    },
  });

  async function onSubmit(values: FormValues) {
    setLoading(true);
    setResult(null);
    setError(null);
    try {
      const response = await generateHealthInsights(values);
      setResult(response.personalizedTips);
    } catch (e) {
      setError("An error occurred while generating insights. Please try again.");
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  const resetForm = () => {
    form.reset();
    setResult(null);
    setError(null);
  }

  if (result) {
    return (
      <Card className="bg-accent/30 border-accent">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-primary">
            <Sparkles />
            Your Personalized Health Insights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="prose prose-sm max-w-none text-foreground whitespace-pre-wrap font-body">
            {result}
          </div>
          <Button onClick={resetForm} className="mt-6">Generate New Insights</Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid md:grid-cols-2 gap-8">
            <FormField
            control={form.control}
            name="bloodType"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Blood Type</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                    <SelectTrigger>
                        <SelectValue placeholder="Select your blood type" />
                    </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                        {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(type => (
                            <SelectItem key={type} value={type}>{type}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>

        <FormField
          control={form.control}
          name="generalHealthStatus"
          render={({ field }) => (
            <FormItem>
              <FormLabel>General Health Status</FormLabel>
              <FormControl>
                <Textarea placeholder="e.g., Feeling healthy, no recent illnesses..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="donationHistory"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Donation History Summary</FormLabel>
              <FormControl>
                <Textarea rows={5} placeholder="e.g., Donated whole blood every 3 months for 2 years..." {...field} />
              </FormControl>
              <FormDescription>Provide a summary of your past donations.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        
        {error && (
            <Alert variant="destructive">
                <XCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}

        <Button type="submit" disabled={loading}>
          {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          <Lightbulb className="mr-2 h-4 w-4" />
          Generate Insights
        </Button>
      </form>
    </Form>
  );
}
