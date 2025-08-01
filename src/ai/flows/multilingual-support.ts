'use server';

/**
 * @fileOverview A multilingual AI assistant for farmers.
 *
 * - askQuestion - A function that handles the question answering process in multiple languages.
 * - MultilingualInput - The input type for the askQuestion function.
 * - MultilingualOutput - The return type for the askQuestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MultilingualInputSchema = z.object({
  language: z.enum(['en', 'te', 'hi']).describe('The language of the query (English, Telugu, or Hindi).'),
  query: z.string().describe('The question from the farmer.'),
});
export type MultilingualInput = z.infer<typeof MultilingualInputSchema>;

const MultilingualOutputSchema = z.object({
  answer: z.string().describe('The answer to the question in the specified language.'),
});
export type MultilingualOutput = z.infer<typeof MultilingualOutputSchema>;

export async function askQuestion(input: MultilingualInput): Promise<MultilingualOutput> {
  return multilingualFlow(input);
}

const prompt = ai.definePrompt({
  name: 'multilingualPrompt',
  input: {schema: MultilingualInputSchema},
  output: {schema: MultilingualOutputSchema},
  prompt: `You are a helpful farming assistant that can answer questions in English, Telugu, and Hindi.

  The user will ask a question in their chosen language, and you should respond in the same language.

  {% if language === 'en' %}
  Question: {{{query}}}
  {% elif language === 'te' %}
  ప్రశ్న: {{{query}}}
  {% elif language === 'hi' %}
  प्रश्न: {{{query}}}
  {% endif %}`,
});

const multilingualFlow = ai.defineFlow(
  {
    name: 'multilingualFlow',
    inputSchema: MultilingualInputSchema,
    outputSchema: MultilingualOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
