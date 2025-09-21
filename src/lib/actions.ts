'use server';

import { generateMiniProjectGuidance } from '@/ai/flows/generate-mini-project-guidance';
import { textToSpeech } from '@/ai/flows/text-to-speech-flow';
import { z } from 'zod';

const projectGuidanceSchema = z.object({
  projectDescription: z.string(),
});

export type GuidanceState = {
  guidance?: string;
  codeSnippet?: string;
  error?: string;
};

export async function getProjectGuidanceAction(
  prevState: GuidanceState,
  formData: FormData
): Promise<GuidanceState> {
  const validatedFields = projectGuidanceSchema.safeParse({
    projectDescription: formData.get('projectDescription'),
  });

  if (!validatedFields.success) {
    return {
      error: 'Invalid project description provided.',
    };
  }

  // Mocked list of previously executed programs by the user.
  const previousPrograms = [
    'public class HelloWorld { public static void main(String[] args) { System.out.println("Hello, World!"); } }',
    'public class Variables { public static void main(String[] args) { int myNum = 5; String name = "Java"; System.out.println(name + " is " + myNum + " years old."); } }',
    'public class Loop { public static void main(String[] args) { for(int i=0; i<5; i++) { System.out.println(i); } } }',
  ];

  try {
    const result = await generateMiniProjectGuidance({
      projectDescription: validatedFields.data.projectDescription,
      previousPrograms: previousPrograms,
    });

    return {
      guidance: result.guidance,
      codeSnippet: result.codeSnippet,
    };
  } catch (e) {
    return {
      error: 'Failed to generate AI guidance. Please try again later.',
    };
  }
}

const ttsSchema = z.object({
  text: z.string(),
  language: z.enum(['english', 'hindi']),
  voice: z.string(),
});

export type TextToSpeechState = {
  audio?: string;
  error?: string;
};

export async function getTextToSpeechAction(
  prevState: TextToSpeechState,
  formData: FormData
): Promise<TextToSpeechState> {
  const validatedFields = ttsSchema.safeParse({
    text: formData.get('text'),
    language: formData.get('language'),
    voice: formData.get('voice'),
  });

  if (!validatedFields.success) {
    return {
      error: 'Invalid input provided.',
    };
  }

  try {
    const result = await textToSpeech(validatedFields.data);
    return {
      audio: result.audio,
    };
  } catch (e) {
    return {
      error: 'Failed to generate audio. Please try again later.',
    };
  }
}
