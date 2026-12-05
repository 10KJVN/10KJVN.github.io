/**
 * Skills shown on the About page.
 *
 * "capabilities" is what I can do, shown as two larger cards.
 * "toolbox" is what I use, shown as one compact strip below.
 * To update: edit a name, or add an entry to a group.
 *
 * Optional fields on an entry:
 *   details:  short lines under a capability name (capabilities only)
 *   tip:      tooltip text, which turns the name into a <Term>. Use sparingly.
 *   icon:     path under /public, shown before the name (toolbox only)
 *   duration: secondary metadata, e.g. "4 years". Only where verified.
 */
export interface SkillEntry {
    name: string;
    details?: string[];
    tip?: string;
    icon?: string;
    /** Recolor the icon to the text color. For icons too dark on the dark theme. */
    mono?: boolean;
    duration?: string;
}

export interface SkillGroup {
    title: string;
    entries: SkillEntry[];
}

export const capabilities: SkillGroup[] = [
    {
        title: "Game Development",
        entries: [
            {
                name: "Gameplay Programming",
                details: ["Mechanics and interaction systems", "Playtesting and iteration"],
            },
            {
                name: "UI Programming",
                details: ["HUDs and interface functionality", "Interactive feedback"],
            },
            {
                name: "Gameplay UX",
                tip: "How the interface communicates to the player: what information appears, when, and how prominently.",
                details: [
                    "Player feedback and information hierarchy",
                    "Gameplay-informed interface decisions",
                ],
            },
        ],
    },
    {
        title: "Technical Art",
        entries: [
            {
                name: "Shader Programming",
                details: ["Fragment shaders and visual techniques"],
            },
            {
                name: "Post-Processing",
                details: ["Screen-space effects and visual enhancement"],
            },
            {
                name: "VFX",
                details: ["Gameplay-related visual effects and feedback"],
            },
        ],
    },
];

export const toolbox: SkillGroup[] = [
    {
        title: "Engines",
        entries: [
            { name: "Unity", icon: "/icons/Unity.svg", mono: true, duration: "⭐ 4 years" },
            { name: "Unreal Engine", icon: "/icons/UE5.svg", mono: true, duration: "2 years" },
            { name: "Godot", icon: "/icons/Godot.svg", duration: "1 month" },
        ],
    },
    {
        title: "Programming Languages",
        entries: [
            { name: "C#", icon: "/icons/CSharp.svg", duration: "4 years" },
            { name: "C++", icon: "/icons/CPP.svg", duration: "3 months" },
        ],
    },
    {
        title: "Shader Languages",
        entries: [
            { name: "HLSL", duration: "4 months" },
            { name: "GLSL", duration: "2 months" }
        ],
    },
    {
        title: "Tools",
        entries: [
            { name: "Git", icon: "/icons/Git.svg", duration: "5 years" },
            { name: "Rider", icon: "/icons/Rider.svg", duration: "4 years" },
            { name: "Figma", icon: "/icons/Figma.svg", duration: "1 month" },
        ],
    },
];