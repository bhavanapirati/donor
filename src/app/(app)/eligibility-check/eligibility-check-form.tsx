"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { format } from "date-fns";
import { CalendarIcon, CheckCircle2, Loader2, XCircle } from "lucide-react";

import { donorEligibilityChecker, type DonorEligibilityCheckerOutput } from "@/ai/flows/donor-eligibility-checker";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const formSchema = z.object({
  lastDonationDate: z.date({
    required_error: "Your last donation date is required.",
  }),
  generalHealthStatus: z.string().min(10, {
    message: "Please provide a brief description of your health (at least 10 characters).",
  }).max(200, {
    message: "Description must not be longer than 200 characters.",
  }),
});

type FormValues = z.infer<typeof formSchema>;

export function EligibilityCheckForm() {
  const [loading, setLoading] = React.useState(false);
  const [result, setResult] = React.useState<DonorEligibilityCheckerOutput | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      generalHealthStatus: "",
    },
  });

  async function onSubmit(values: FormValues) {
    setLoading(true);
    setResult(null);
    setError(null);
    try {
      const formattedDate = format(values.lastDonationDate, 'yyyy-MM-dd');
      const response = await donorEligibilityChecker({
        lastDonationDate: formattedDate,
        generalHealthStatus: values.generalHealthStatus,
      });
      setResult(response);
    } catch (e) {
      setError("An error occurred while checking eligibility. Please try again.");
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
      <Card className={cn("border-2", result.isEligible ? "border-green-500" : "border-red-500")}>
        <CardHeader>
          <CardTitle className={cn("flex items-center gap-2", result.isEligible ? "text-green-600" : "text-red-600")}>
            {result.isEligible ? <CheckCircle2 /> : <XCircle />}
            {result.isEligible ? "You are likely eligible to donate!" : "You may not be eligible to donate yet."}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mb-4">{result.reason}</p>
          <p className="text-sm text-muted-foreground">This is a preliminary assessment. Final eligibility will be determined at the donation center.</p>
          <Button onClick={resetForm} className="mt-4">Check Again</Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="lastDonationDate"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Last Donation Date</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-[240px] pl-3 text-left font-normal",
                        !field.value && "text-muted-foreground"
                      )}
                    >
                      {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                      <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={field.value}
                    onSelect={field.onChange}
                    disabled={(date) => date > new Date() || date < new Date("1900-01-01")}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="generalHealthStatus"
          render={({ field }) => (
            <FormItem>
              <FormLabel>General Health Status</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="e.g., Feeling healthy, no recent illnesses. Taking daily vitamins."
                  {...field}
                />
              </FormControl>
              <FormDescription>
                Briefly describe your current health. Mention any recent illnesses or medications.
              </FormDescription>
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
          Check Eligibility
        </Button>
      </form>
    </Form>
  );
}
