'use server';

/**
 * @fileOverview A pest control advice AI agent.
 *
 * - getPestControlAdvice - A function that handles the pest control advice process.
 * - GetPestControlAdviceInput - The input type for the getPestControlAdvice function.
 * - GetPestControlAdviceOutput - The return type for the getPestControlAdvice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetPestControlAdviceInputSchema = z.object({
  query: z.string().describe('The query about pest identification or control.'),
  language: z
    .enum(['English', 'Telugu', 'Hindi'])
    .describe('The language to respond in.'),
});
export type GetPestControlAdviceInput = z.infer<typeof GetPestControlAdviceInputSchema>;

const GetPestControlAdviceOutputSchema = z.object({
  advice: z.string().describe('The pest control advice.'),
});
export type GetPestControlAdviceOutput = z.infer<typeof GetPestControlAdviceOutputSchema>;

export async function getPestControlAdvice(input: GetPestControlAdviceInput): Promise<GetPestControlAdviceOutput> {
  return pestControlAdviceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'pestControlAdvicePrompt',
  input: {schema: GetPestControlAdviceInputSchema},
  output: {schema: GetPestControlAdviceOutputSchema},
  prompt: `You are an expert agricultural advisor, specializing in pest identification and control.

A farmer will ask you a question about pests, and you will provide advice on identifying and controlling them.
Respond in the language the farmer used. Available languages are English, Telugu, and Hindi.

Farmer's Question: {{{query}}}
Language: {{{language}}}`,
});

const pestControlAdviceFlow = ai.defineFlow(
  {
    name: 'pestControlAdviceFlow',
    inputSchema: GetPestControlAdviceInputSchema,
    outputSchema: GetPestControlAdviceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
