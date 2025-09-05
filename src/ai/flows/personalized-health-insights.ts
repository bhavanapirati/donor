'use server';

/**
 * @fileOverview Flow for generating personalized health insights for blood donors.
 *
 * - generateHealthInsights - A function that generates personalized health tips for donors.
 * - HealthInsightsInput - The input type for the generateHealthInsights function.
 * - HealthInsightsOutput - The return type for the generateHealthInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HealthInsightsInputSchema = z.object({
  donationHistory: z
    .string()
    .describe(
      'A summary of the donor\'s donation history, including dates and any relevant notes.'
    ),
  bloodType: z.string().describe('The donor\'s blood type (e.g., A+, O-).'),
  generalHealthStatus: z
    .string()
    .describe('A brief description of the donor\'s general health status.'),
});
export type HealthInsightsInput = z.infer<typeof HealthInsightsInputSchema>;

const HealthInsightsOutputSchema = z.object({
  personalizedTips: z
    .string()
    .describe(
      'Personalized health tips and recommendations tailored to the donor\'s donation history and health status.'
    ),
});
export type HealthInsightsOutput = z.infer<typeof HealthInsightsOutputSchema>;

export async function generateHealthInsights(
  input: HealthInsightsInput
): Promise<HealthInsightsOutput> {
  return generateHealthInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'healthInsightsPrompt',
  input: {schema: HealthInsightsInputSchema},
  output: {schema: HealthInsightsOutputSchema},
  prompt: `You are a health and wellness expert specializing in providing personalized tips for blood donors.

  Based on the donor's donation history, blood type, and general health status, provide personalized recommendations to help them stay healthy and continue donating regularly.

  Consider factors such as iron levels, hydration, diet, and overall well-being.

  Donation History: {{{donationHistory}}}
  Blood Type: {{{bloodType}}}
  General Health Status: {{{generalHealthStatus}}}

  Personalized Tips:`,
});

const generateHealthInsightsFlow = ai.defineFlow(
  {
    name: 'generateHealthInsightsFlow',
    inputSchema: HealthInsightsInputSchema,
    outputSchema: HealthInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
