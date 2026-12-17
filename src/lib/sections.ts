export const SECTIONS = {
  blog: { title: "Blog", icon: "󰙏 ", folder: "posts.json" },
  hardware: { title: "Hardware", icon: " ", folder: "hardware.json" },
  software: { title: "Software", icon: " ", folder: "software.json" },
} as const;

export type SectionId = keyof typeof SECTIONS;