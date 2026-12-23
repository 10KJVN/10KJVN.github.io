/**
 * Umbrella tags for the filter pills (FilterBar.astro on Projects, Features and the Archive).
 *
 *   key    a filter pill
 *   value  other tags that pill also matches
 *
 * "Shaders" also shows work tagged "Graphics". It works one way: a "Graphics" pill would not pull in "Shaders"
 * unless you add that line too. It only affects filtering: cards keep showing exactly the tags in their front matter.
 */
export const TAG_INCLUDES: Record<string, readonly string[]> = {
    Shaders: ["Graphics"],
};

/** Every tag a pill matches, itself first. A tag without an entry above only matches itself. */
export const tagsMatchedBy = (filter: string): string[] => [filter, ...(TAG_INCLUDES[filter] ?? [])];

/** Would this pill show an entry with these tags? */
export const filterMatches = (filter: string, tags: readonly string[]): boolean =>
    tagsMatchedBy(filter).some((tag) => tags.includes(tag));
