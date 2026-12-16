export type BootPhase = 'bios' | 'desktop';
export type PhosphorTheme = 'forge' | 'green' | 'amber' | 'white' | 'blue' | 'dracula' | 'nord' | 'solarized' | 'ubuntu';

export interface CustomThemeColors {
  bg: string;
  fg: string;
  accent: string;
  phosphor?: string;
}

export type ThemeName = PhosphorTheme | (string & {});
