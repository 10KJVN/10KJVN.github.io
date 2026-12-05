/**
 * Skills shown on the About page.
 *
 * "capabilities" is what I can do, shown as larger cards.
 * "toolbox" is what I use, shown as one compact strip below.
 * To update: edit a name, or add an entry to a group.
 * "note" is optional. It shows a small label after the name.
 * Leave it out for most entries.
 */
export interface SkillEntry {
    name: string;
    note?: string;
}

export interface SkillGroup {
    title: string;
    entries: SkillEntry[];
}

export const capabilities: SkillGroup[] = [
    {
        title: "Game Development",
        entries: [
            { name: "Gameplay Programming" },
            { name: "UI Programming" },
            { name: "Gameplay UX" },
        ],
    },
    {
        title: "Technical Art",
        entries: [
            { name: "Shader Programming" },
            { name: "Post-Processing" },
            { name: "VFX" },
        ],
    },
];

export const toolbox: SkillGroup[] = [
    {
        title: "Engines",
        entries: [{ name: "Unity" }, { name: "Unreal" }, { name: "Godot"}],
    },
    {
        title: "Languages",
        entries: [{ name: "C#" }, { name: "C++" }, { name: "HLSL/GLSL" },],
    },
    {
        title: "Tools",
        entries: [{ name: "Git" }, { name: "Rider" }, { name: "Figma" }],
    },
];