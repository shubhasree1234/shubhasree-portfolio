'use server';

/**
 * @fileOverview Augments a profile image with different backgrounds and frames.
 *
 * - augmentProfileImage - A function that handles the image augmentation process.
 * - AugmentProfileImageInput - The input type for the augmentProfileImage function.
 * - AugmentProfileImageOutput - The return type for the augmentProfileImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AugmentProfileImageInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A profile picture, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  backgroundDescription: z.string().describe('The desired background for the image.'),
  frameDescription: z.string().describe('The desired frame for the image.'),
});
export type AugmentProfileImageInput = z.infer<typeof AugmentProfileImageInputSchema>;

const AugmentProfileImageOutputSchema = z.object({
  augmentedImage: z
    .string()
    .describe('The augmented image as a data URI.'),
});
export type AugmentProfileImageOutput = z.infer<typeof AugmentProfileImageOutputSchema>;

export async function augmentProfileImage(input: AugmentProfileImageInput): Promise<AugmentProfileImageOutput> {
  return augmentProfileImageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'augmentProfileImagePrompt',
  input: {schema: AugmentProfileImageInputSchema},
  output: {schema: AugmentProfileImageOutputSchema},
  prompt: `You are an AI image augmentation expert. You will take a profile picture and augment it with the specified background and frame.

  The profile picture is provided as a data URI. The desired background and frame are described in the backgroundDescription and frameDescription fields, respectively.

  Profile Picture: {{media url=photoDataUri}}
  Background Description: {{{backgroundDescription}}}
  Frame Description: {{{frameDescription}}}

  Generate an augmented image that incorporates these elements. Return the augmented image as a data URI.
  `,
});

const augmentProfileImageFlow = ai.defineFlow(
  {
    name: 'augmentProfileImageFlow',
    inputSchema: AugmentProfileImageInputSchema,
    outputSchema: AugmentProfileImageOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/gemini-2.5-flash-image-preview',
      prompt: [
        {media: {url: input.photoDataUri}},
        {text: `Augment this profile picture with the following background: ${input.backgroundDescription}, and the following frame: ${input.frameDescription}`},
      ],
      config: {
        responseModalities: ['TEXT', 'IMAGE'], // MUST provide both TEXT and IMAGE, IMAGE only won't work
      },
    });

    return { augmentedImage: media!.url! };
  }
);
