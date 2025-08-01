
'use server';
/**
 * @fileOverview Provides the next recommended action for a farm.
 *
 * - getNextAction - A function that returns the next recommended action.
 * - GetNextActionInput - The input type for the getNextAction function.
 * - GetNextActionOutput - The return type for the getNextAction function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetNextActionInputSchema = z.object({
  crop: z.string().describe('The type of crop being grown.'),
  stage: z.string().describe('The current growth stage of the crop.'),
  sensorReadings: z.object({
    temperature: z.number().describe('The current temperature in Celsius.'),
    humidity: z.number().describe('The current humidity percentage.'),
    moisture: z.number().describe('The current soil moisture level as a percentage.'),
  }),
  weatherForecast: z.string().describe('The weather forecast for the next few days.'),
});
export type GetNextActionInput = z.infer<typeof GetNextActionInputSchema>;

const GetNextActionOutputSchema = z.object({
  actionTitle: z.string().describe('A short, clear title for the recommended action.'),
  actionDetails: z.string().describe('A detailed explanation of the recommended action and why it is necessary.'),
});
export type GetNextActionOutput = z.infer<typeof GetNextActionOutputSchema>;


export async function getNextAction(input: GetNextActionInput): Promise<GetNextActionOutput> {
  return getNextActionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getNextActionPrompt',
  input: {schema: GetNextActionInputSchema},
  output: {schema: GetNextActionOutputSchema},
  prompt: `You are an expert agronomist providing a farmer with the single most important action they should take right now.

Analyze the provided farm data to recommend the next best action.

**Farm Data:**
- Crop: {{{crop}}}
- Current Stage: {{{stage}}}
- Temperature: {{{sensorReadings.temperature}}}°C
- Humidity: {{{sensorReadings.humidity}}}%
- Soil Moisture: {{{sensorReadings.moisture}}}%
- Weather Forecast: {{{weatherForecast}}}

Based on this data, provide a concise and actionable recommendation. Explain the reasoning behind your suggestion.
For example, if moisture is low and the forecast is dry, recommend irrigation. If pests are common at this stage, recommend scouting.
`,
});

const getNextActionFlow = ai.defineFlow(
  {
    name: 'getNextActionFlow',
    inputSchema: GetNextActionInputSchema,
    outputSchema: GetNextActionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
