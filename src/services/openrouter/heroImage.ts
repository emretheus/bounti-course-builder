import type { CourseBrief } from "./brief";
import { chatCompletion, getImageModel, isConfigured } from "./client";

const HERO_IMAGE_STYLE =
  "Minimal flat vector illustration for the cover of a mobile training app. " +
  "Bold simple shapes, deep navy background, warm accent colors, soft depth, " +
  "vertical 9:16 composition with the lower third kept dark and empty for overlaid text. " +
  "No text, no letters, no logos, no watermarks, no people's faces in close-up.";

export function buildHeroImagePrompt(subject: string): string {
  return `${HERO_IMAGE_STYLE} Subject: ${subject}.`;
}

/**
 * Generates one cover image per course. Best-effort by design: any failure
 * resolves to null and the player falls back to the built-in CSS cover art.
 */
export async function generateHeroImage(
  brief: CourseBrief,
): Promise<string | null> {
  if (!isConfigured()) {
    return null;
  }

  try {
    const { images } = await chatCompletion({
      model: getImageModel(),
      modalities: ["image", "text"],
      messages: [
        { role: "user", content: buildHeroImagePrompt(brief.heroImageSubject) },
      ],
      timeoutMs: 45_000,
    });

    return images[0] ?? null;
  } catch {
    return null;
  }
}
