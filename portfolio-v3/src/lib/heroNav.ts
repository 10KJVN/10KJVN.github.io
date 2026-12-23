/**
 * Turns a page's `heroNavigation` (explicit directional slugs) into destinations the console can link to.
 *
 * Valid targets: projects (/projects/<id>) and standalone features (/features/<id>) that are built in this build
 * (see isInBuild in ./content.ts): a public page pointing at a preview page fails the production build.
 * "Standalone" means the same rule as src/pages/features/[slug].astro:
 * no externalUrl, and not (projectSlug + anchorId), because only those get a page of their own.
 *
 * Nothing is inferred from `order` or the homepage grid.
 * An unset direction resolves to null, and the console renders it inactive.
 * A set direction that points nowhere valid throws, so a typo fails the build instead of shipping a dead button.
 */
import { getCollection, type CollectionEntry } from "astro:content";
import { isInBuild } from "./content";

export type Direction = "left" | "right" | "up" | "down";

/** One fixed order for every consumer, so rendering never depends on object key order. */
export const DIRECTIONS: readonly Direction[] = ["left", "right", "up", "down"];

export interface NavTarget {
    label: string;
    href: string;
}

export type ResolvedNav = Record<Direction, NavTarget | null>;

// Projects and features share the same heroNavigation schema, so one type covers both.
type HeroNavigation = CollectionEntry<"projects">["data"]["heroNavigation"];

/**
 * @param navigation the page's `data.heroNavigation`
 * @param selfHref   the page's own URL, e.g. "/projects/operation-starfall". Used to reject a link to itself.
 */
export async function resolveHeroNav(navigation: HeroNavigation, selfHref: string): Promise<ResolvedNav> {
    const result: ResolvedNav = { left: null, right: null, up: null, down: null };
    // Static builds report "/projects/x/" and dev reports "/projects/x", so compare without the trailing slash.
    const self: string = selfHref.replace(/\/+$/, "") || "/";
    if (!navigation) return result;

    // Skip the collection lookups entirely on pages without any configured direction.
    const hasAny: boolean = DIRECTIONS.some((direction: Direction): boolean => navigation[direction] !== undefined);
    if (!hasAny) return result;

    const projects: CollectionEntry<"projects">[] = await getCollection("projects", isInBuild);
    const features: CollectionEntry<"features">[] = await getCollection("features", isInBuild);

    const standalone: CollectionEntry<"features">[] = features.filter(
        (feature: CollectionEntry<"features">): boolean =>
            !feature.data.externalUrl && !(feature.data.projectSlug && feature.data.anchorId),
    );

    const projectTargets = new Map<string, NavTarget>(
        projects.map((project: CollectionEntry<"projects">): [string, NavTarget] => [
            project.id,
            { label: project.data.title, href: `/projects/${project.id}` },
        ]),
    );
    const featureTargets = new Map<string, NavTarget>(
        standalone.map((feature: CollectionEntry<"features">): [string, NavTarget] => [
            feature.id,
            { label: feature.data.title, href: `/features/${feature.id}` },
        ]),
    );

    for (const direction of DIRECTIONS) {
        const slug: string | undefined = navigation[direction];
        if (slug === undefined) continue;

        const where: string = `[heroNavigation] ${selfHref} → ${direction}: "${slug}"`;
        const asProject: NavTarget | undefined = projectTargets.get(slug);
        const asFeature: NavTarget | undefined = featureTargets.get(slug);

        if (asProject && asFeature) {
            throw new Error(`${where} exists as both a project and a feature, so it is ambiguous. Rename one of the two files.`);
        }

        const target: NavTarget | undefined = asProject ?? asFeature;
        if (!target) {
            const hasNoPage: boolean = features.some((feature: CollectionEntry<"features">): boolean => feature.id === slug);
            throw new Error(
                hasNoPage
                    ? `${where} is a feature without a page of its own (external or anchored), so it can't be a destination.`
                    : `${where} is not a published project or standalone feature.`,
            );
        }

        if (target.href === self) {
            throw new Error(`${where} points back to this same page.`);
        }

        result[direction] = target;
    }

    return result;
}