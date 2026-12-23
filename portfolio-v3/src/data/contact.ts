import type { IconName } from "../lib/icons";

/** Profiles elsewhere. The footer shows all of them, the Contact page the ones with `onContact`. */
export interface SocialLink {
    name: string;
    /** The handle or name shown on the Contact page. */
    handle: string;
    href: string;
    icon: IconName;
    onContact: boolean;
}

export const SOCIAL_LINKS: SocialLink[] = [
    { name: "GitHub", handle: "10KJVN", href: "https://github.com/10KJVN", icon: "github", onContact: true },
    { name: "LinkedIn", handle: "Jahvairo Monkau", href: "https://www.linkedin.com/in/jahvairo-monkau-264b1929a/", icon: "linkedin", onContact: true },
    { name: "itch.io", handle: "10KJVN", href: "https://10kjvn.itch.io", icon: "itch", onContact: false },
];

export const EMAIL = "JahvaM_2005@outlook.com";
