/**
 * Skills shown on the About page.
 *
 * To update: edit a name or duration, or add an entry. Durations are plain text
 * ("4 year", "6 months", "1 month", "0.5 year"): a number plus "year(s)" or "month(s)".
 * Each category shows at most three entries (extras are ignored).
 */
export const skills: Record<string, { name: string; duration: string }[]> = {
    Engine: [
        { name: "Unity", duration: "4 years" },
        { name: "Unreal", duration: "2 years" },
        { name: "Godot", duration: "1 month" },
    ],
    Language: [
        { name: "C#", duration: "4 years" },
        { name: "C++", duration: "6 months" },
        { name: "HLSL/GLSL", duration: "6 months" },
    ],
    Tools: [
        { name: "Git", duration: "5 years" },
        { name: "Rider", duration: "4 years" },
        { name: "Visual Studio Code", duration: "4 years" },
    ],
    Productivity: [
        { name: "Trello", duration: "4 years" },
        { name: "Obsidian", duration: "3 months" },
    ],
    Creative: [
        { name: "Blender", duration: "6 months" },
        { name: "Photoshop", duration: "6 months" },
        { name: "Figma", duration: "1 month" },
    ],
};
