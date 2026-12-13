export type Project = {
  slug: string; title: string; category: string; description: string; features: string[];
  gallery?: string[]; study?: Partial<Record<"Problem" | "Objectives" | "Process" | "Challenges" | "Outcomes", string>>;
  year: number | null; technologies: string[]; thumbnail: string | null;
  repoUrl: string | null; liveUrl: string | null; featured: boolean;
};
const pending = { year: null, technologies: [] as string[], thumbnail: null, repoUrl: null, liveUrl: null };
export const projects: Project[] = [
  { ...pending, slug: "kaiworks", title: "KaiWorks", category: "Discord Bot", featured: true,
    description: "An extensible Discord automation ecosystem that simplifies server management.",
    features: ["Automated server setup", "AI-assisted server blueprints", "Economy system", "Interactive minigames", "Social media downloader", "Text-to-speech", "Anti-phishing protection"] },
  { ...pending, slug: "memories-launcher", title: "Memories Roleplay Launcher", category: "Desktop Application", featured: true,
    description: "A custom Windows launcher for the Memories Roleplay FiveM server.",
    features: ["FiveM cache management", "GTA configuration management", "Keybind management", "Server gateway integration"] },
  { ...pending, slug: "memories-player-search", title: "Memories Player Search", category: "Discord Bot", featured: false,
    description: "On-demand lookup of live Memories Roleplay players from Discord.",
    features: ["Live player lookup", "API integration", "Prefix-based nickname filtering", "Refresh button"] },
  { ...pending, slug: "getrich", title: "GetRich", category: "Game Development", featured: true,
    description: "A Monopoly-inspired multiplayer board game on Roblox.",
    features: ["Multiplayer gameplay", "Property and building systems", "Economy mechanics", "Random events", "Special tiles and minigames"] },
  { ...pending, slug: "idolify", title: "Idolify", category: "Mobile Application", featured: false,
    description: "A JKT48-focused mobile platform, built as a final project.",
    features: ["Showroom integration", "IDN Live integration", "Event information", "Notifications", "Favorites and ratings"] },
];
