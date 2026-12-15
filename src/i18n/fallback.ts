import type { FallbackBlockSets, PageFallbackDecision } from "./types";

function uniqueSorted(values: readonly string[]): string[] {
  return [...new Set(values)].sort((left, right) => left.localeCompare(right));
}

/** Content gaps must not remove a working language from the navigation. */
export function decidePageFallback(
  blocks: FallbackBlockSets,
  translationDataAvailable = true,
): PageFallbackDecision {
  const blockIds = uniqueSorted(blocks.all);
  if (!translationDataAvailable) {
    return { action: "redirect-to-english", reason: "translation-data-unavailable", blockIds };
  }
  return blockIds.length
    ? { action: "in-place-english", blockIds }
    : { action: "render-localized", blockIds: [] };
}
