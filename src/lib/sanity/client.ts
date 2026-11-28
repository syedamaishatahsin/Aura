import { MOCK_SANITY_CONTENT } from '@/src/lib/mock/sanity';
import type { SanitySiteContent } from '@/src/types/commerce';

/**
 * Sanity CMS client abstraction.
 * Returns typed editorial content for Hero, Announcement Bar, Brand Story, Gallery, and Newsletter.
 * Swap getSiteContent() with a live GROQ query once SANITY_PROJECT_ID is configured.
 */
export async function getSiteContent(): Promise<SanitySiteContent> {
  return MOCK_SANITY_CONTENT;
}
