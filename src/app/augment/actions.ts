"use server";

import { augmentProfileImage, type AugmentProfileImageInput } from '@/ai/flows/augment-profile-image';
import { z } from 'zod';

const AugmentProfileImageInputSchema = z.object({
  photoDataUri: z.string(),
  backgroundDescription: z.string(),
  frameDescription: z.string(),
});

export async function handleAugmentation(input: AugmentProfileImageInput) {
    const validatedInput = AugmentProfileImageInputSchema.safeParse(input);
    if (!validatedInput.success) {
        return { success: false, error: 'Invalid input.' };
    }

    try {
        const result = await augmentProfileImage(validatedInput.data);
        if (result.augmentedImage) {
            return { success: true, data: result };
        } else {
            return { success: false, error: 'AI failed to return an image.' };
        }
    } catch (e) {
        console.error(e);
        const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
        return { success: false, error: `Failed to augment image: ${errorMessage}` };
    }
}
