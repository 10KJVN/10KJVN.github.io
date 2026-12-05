/**
 * Maps the free-text `engine` front matter value ("Unity", "Unreal Engine 5", "Unity, Godot") to a logo.
 *
 * Logos live in public/icons. SVG is used because it scales cleanly and keeps the supplied mark unmodified.
 * An engine with no entry here, or whose file is missing, resolves to logo: null.
 * The console then shows the engine name as text, so the engine is never silently lost.
 *
 * The C# and C++ icons in public/icons are not used here: language tags stay readable text.
 */
import { existsSync } from "node:fs";
import path from "node:path";

export interface EngineMark {
    /** The engine name exactly as written in the front matter. Used for the text fallback and the alt text. */
    name: string;
    logo: string | null;
    mono: boolean;
}

interface EngineEntry {
    logo: string;
    /** Lowercase spellings that count as this engine. */
    aliases: string[];
    mono?: boolean;
}

// To add an engine: drop the logo in public/icons and add one entry here.
const ENGINES: EngineEntry[] = [
    { logo: "/icons/Unity.svg", mono: true, aliases: ["unity"] },
    { logo: "/icons/UE5.svg", mono: true, aliases: ["unreal", "unreal engine", "unreal engine 5", "ue5", "ue", "unreal 5"] },
    { logo: "/icons/Godot.svg", aliases: ["godot", "godot engine"] },
];

const PUBLIC_DIR: string = path.resolve("public");
const logoExists = (url: string): boolean => existsSync(path.join(PUBLIC_DIR, ...url.split("/").filter(Boolean)));

/** A comma means several engines, the same convention ProjectInfo uses for its plural label. */
export function resolveEngines(engine: string | undefined): EngineMark[] {
    if (!engine) return [];

    return engine
        .split(",")
        .map((part: string): string => part.trim())
        .filter((part: string): boolean => part !== "")
        .map((written: string): EngineMark => {
            const key: string = written.toLowerCase();
            const match: EngineEntry | undefined = ENGINES.find((entry: EngineEntry): boolean => entry.aliases.includes(key));
            return {
                name: written,
                logo: match && logoExists(match.logo) ? match.logo : null,
                mono: match?.mono ?? false,
            };
        });
}