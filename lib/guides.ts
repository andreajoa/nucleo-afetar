import { guidesPart1 } from "./guides-part1";
import { guidesPart2 } from "./guides-part2";
import { guidesPart3 } from "./guides-part3";
import { guidesPart4 } from "./guides-part4";
import type { GuideArticle, GuideCategorySlug } from "./guides-types";

export {
  GUIDE_CATEGORIES,
  type GuideArticle,
  type GuideCategorySlug,
  type GuideCitation,
  type GuideSection,
  type GuideTable,
} from "./guides-types";

export const guides: GuideArticle[] = [
  ...guidesPart1,
  ...guidesPart2,
  ...guidesPart3,
  ...guidesPart4,
];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return guides.find((guide) => guide.slug === slug);
}

export function getGuidesBySlugs(slugs: string[]): GuideArticle[] {
  return slugs
    .map((slug) => getGuideBySlug(slug))
    .filter((item): item is GuideArticle => Boolean(item));
}

export function getGuidesByCategory(category: GuideCategorySlug): GuideArticle[] {
  return guides.filter((guide) => guide.categorySlug === category);
}
