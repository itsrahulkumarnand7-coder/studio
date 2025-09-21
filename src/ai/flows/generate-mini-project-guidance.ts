'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating guidance and code snippets for mini-projects, tailored to the user's previously executed programs.
 *
 * - generateMiniProjectGuidance - A function that generates guidance for a mini-project based on user's previous programs.
 * - GenerateMiniProjectGuidanceInput - The input type for the generateMiniProjectGuidance function.
 * - GenerateMiniProjectGuidanceOutput - The return type for the generateMiniProjectGuidance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMiniProjectGuidanceInputSchema = z.object({
  projectDescription: z.string().describe('The description of the mini-project.'),
  previousPrograms: z.array(z.string()).describe('The user\'s previously executed Java programs.'),
});

export type GenerateMiniProjectGuidanceInput = z.infer<typeof GenerateMiniProjectGuidanceInputSchema>;

const GenerateMiniProjectGuidanceOutputSchema = z.object({
  guidance: z.string().describe('AI-generated guidance for the mini-project.'),
  codeSnippet: z.string().describe('AI-generated code snippet relevant to the project.'),
});

export type GenerateMiniProjectGuidanceOutput = z.infer<typeof GenerateMiniProjectGuidanceOutputSchema>;

export async function generateMiniProjectGuidance(input: GenerateMiniProjectGuidanceInput): Promise<GenerateMiniProjectGuidanceOutput> {
  return generateMiniProjectGuidanceFlow(input);
}

const generateMiniProjectPrompt = ai.definePrompt({
  name: 'generateMiniProjectPrompt',
  input: {schema: GenerateMiniProjectGuidanceInputSchema},
  output: {schema: GenerateMiniProjectGuidanceOutputSchema},
  prompt: `You are an AI assistant designed to help Java beginners learn through mini-projects.

You will be provided with a description of the mini-project and the user's previously executed Java programs.
Use this information to generate helpful guidance and a relevant code snippet to assist the user in completing the project.

Mini-Project Description: {{{projectDescription}}}

Previous Programs:
{{#each previousPrograms}}
  - {{{this}}}
{{/each}}

Based on the project description and the user's previous programs, provide guidance and a code snippet to help them complete the project.`, 
});

const generateMiniProjectGuidanceFlow = ai.defineFlow(
  {
    name: 'generateMiniProjectGuidanceFlow',
    inputSchema: GenerateMiniProjectGuidanceInputSchema,
    outputSchema: GenerateMiniProjectGuidanceOutputSchema,
  },
  async input => {
    const {output} = await generateMiniProjectPrompt(input);
    return output!;
  }
);
