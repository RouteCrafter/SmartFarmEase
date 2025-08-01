'use server';
/**
 * @fileOverview An AI assistant for providing farming advice.
 *
 * - farmingAdvice - A function that handles the farming advice process.
 * - FarmingAdviceInput - The input type for the farmingAdvice function.
 * - FarmingAdviceOutput - The return type for the farmingAdvice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FarmingAdviceInputSchema = z.object({
  query: z.string().describe('The farming question from the user.'),
  language: z.enum(['English', 'Telugu', 'Hindi']).default('English').describe('The language to respond in.'),
});
export type FarmingAdviceInput = z.infer<typeof FarmingAdviceInputSchema>;

const FarmingAdviceOutputSchema = z.object({
  advice: z.string().describe('The advice from the AI assistant.'),
});
export type FarmingAdviceOutput = z.infer<typeof FarmingAdviceOutputSchema>;

export async function farmingAdvice(input: FarmingAdviceInput): Promise<FarmingAdviceOutput> {
  return farmingAdviceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'farmingAdvicePrompt',
  input: {schema: FarmingAdviceInputSchema},
  output: {schema: FarmingAdviceOutputSchema},
  prompt: `You are a helpful AI assistant for farmers. Your goal is to provide accurate and practical advice to help them improve their crop management and yields.

Respond in the language specified by the user.

Question: {{{query}}}
Language: {{{language}}}`,
});

const farmingAdviceFlow = ai.defineFlow(
  {
    name: 'farmingAdviceFlow',
    inputSchema: FarmingAdviceInputSchema,
    outputSchema: FarmingAdviceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
