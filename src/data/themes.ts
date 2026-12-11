export type ThemeId =
  | 'midnight-blue'
  | 'lavender-dream'
  | 'sage-serenity'
  | 'rose-gold'
  | 'burgundy-luxe'
  | 'ocean-breeze'
  | 'minimal-monochrome'
  | 'peach-blossom'
  | 'emerald-elegance'
  | 'sunset-glow';

export interface PortfolioTheme {
  id: ThemeId;
  name: string;
  paletteSummary: string;
  isDark: boolean;
  themeColor: string;
  swatches: [string, string, string];
}

export const DEFAULT_THEME_ID: ThemeId = 'midnight-blue';

export const PORTFOLIO_THEMES: PortfolioTheme[] = [
  {
    id: 'midnight-blue',
    name: 'Midnight Blue',
    paletteSummary: 'Deep navy, electric blue, white',
    isDark: true,
    themeColor: '#060B17',
    swatches: ['#060B17', '#0F1A33', '#4D8DFF'],
  },
  {
    id: 'lavender-dream',
    name: 'Lavender Dream',
    paletteSummary: 'Soft lavender, pastel purple, off-white',
    isDark: false,
    themeColor: '#F6F3FC',
    swatches: ['#F6F3FC', '#EAE2FA', '#7C3AED'],
  },
  {
    id: 'sage-serenity',
    name: 'Sage Serenity',
    paletteSummary: 'Sage green, muted olive, cream',
    isDark: false,
    themeColor: '#F7F8F3',
    swatches: ['#F7F8F3', '#E7ECE1', '#3E6B4C'],
  },
  {
    id: 'rose-gold',
    name: 'Rose Gold',
    paletteSummary: 'Dusty rose, rose gold, warm ivory',
    isDark: false,
    themeColor: '#FCF6F4',
    swatches: ['#FCF6F4', '#F4E6E1', '#A65664'],
  },
  {
    id: 'burgundy-luxe',
    name: 'Burgundy Luxe',
    paletteSummary: 'Deep burgundy, champagne, soft beige',
    isDark: true,
    themeColor: '#16080D',
    swatches: ['#16080D', '#2B111B', '#E6C79C'],
  },
  {
    id: 'ocean-breeze',
    name: 'Ocean Breeze',
    paletteSummary: 'Deep teal, aqua, icy white',
    isDark: true,
    themeColor: '#041A20',
    swatches: ['#041A20', '#0B323D', '#22D3EE'],
  },
  {
    id: 'minimal-monochrome',
    name: 'Minimal Monochrome',
    paletteSummary: 'Black, charcoal, white, silver',
    isDark: true,
    themeColor: '#09090B',
    swatches: ['#09090B', '#1C1C21', '#F4F4F5'],
  },
  {
    id: 'peach-blossom',
    name: 'Peach Blossom',
    paletteSummary: 'Soft peach, coral, warm cream',
    isDark: false,
    themeColor: '#FFF7F1',
    swatches: ['#FFF7F1', '#FFE8D9', '#C94A38'],
  },
  {
    id: 'emerald-elegance',
    name: 'Emerald Elegance',
    paletteSummary: 'Emerald green, dark forest, champagne',
    isDark: true,
    themeColor: '#051811',
    swatches: ['#051811', '#0D2E22', '#10B981'],
  },
  {
    id: 'sunset-glow',
    name: 'Sunset Glow',
    paletteSummary: 'Muted orange, terracotta, warm brown, ivory',
    isDark: false,
    themeColor: '#FCF5EC',
    swatches: ['#FCF5EC', '#F4E5D4', '#C24A28'],
  },
];

export const DARK_THEME_IDS: ThemeId[] = PORTFOLIO_THEMES.filter(
  (t) => t.isDark
).map((t) => t.id);

export function getThemeById(id: string | null | undefined): PortfolioTheme {
  return (
    PORTFOLIO_THEMES.find((t) => t.id === id) ||
    PORTFOLIO_THEMES[0]
  );
}
