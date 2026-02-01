export interface ThemeConfig {
  name: string;
  background: string;
  glowColor: string;
  hotGradient: string;
  warmGradient: string;
  coldGradient: string;
  hotColor: string;
  warmColor: string;
  coldColor: string;
  cardBg: string;
  textPrimary: string;
  textSecondary: string;
  backgroundPattern?: string;
}

export const themes: Record<string, ThemeConfig> = {
  classic: {
    name: 'Classic',
    background: 'linear-gradient(135deg, #0a0a1a 0%, #1a1a2e 100%)',
    glowColor: '#a78bfa',
    hotGradient: 'linear-gradient(90deg, #047857 0%, #10b981 100%)',
    warmGradient: 'linear-gradient(90deg, #ca8a04 0%, #fbbf24 100%)',
    coldGradient: 'linear-gradient(90deg, #b91c1c 0%, #f87171 100%)',
    hotColor: '#10b981',
    warmColor: '#fbbf24',
    coldColor: '#f87171',
    cardBg: 'rgba(20, 20, 35, 0.8)',
    textPrimary: '#ffffff',
    textSecondary: '#cbd5e1',
    backgroundPattern: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(167, 139, 250, 0.03) 10px, rgba(167, 139, 250, 0.03) 20px)',
  },
  midnight: {
    name: 'Midnight Purple',
    background: 'linear-gradient(135deg, #0a0414 0%, #1a0b2e 40%, #2d1b4e 100%)',
    glowColor: '#c084fc',
    hotGradient: 'linear-gradient(90deg, #86198f 0%, #d946ef 100%)',
    warmGradient: 'linear-gradient(90deg, #6b21a8 0%, #a855f7 100%)',
    coldGradient: 'linear-gradient(90deg, #4c1d95 0%, #7c3aed 100%)',
    hotColor: '#d946ef',
    warmColor: '#a855f7',
    coldColor: '#7c3aed',
    cardBg: 'rgba(10, 4, 20, 0.8)',
    textPrimary: '#ffffff',
    textSecondary: '#cbd5e1',
    backgroundPattern: 'radial-gradient(circle at 15% 30%, rgba(217, 70, 239, 0.08) 0%, transparent 40%), radial-gradient(circle at 85% 70%, rgba(168, 85, 247, 0.08) 0%, transparent 40%), repeating-linear-gradient(90deg, transparent, transparent 100px, rgba(192, 132, 252, 0.02) 100px, rgba(192, 132, 252, 0.02) 102px), repeating-linear-gradient(0deg, transparent, transparent 100px, rgba(192, 132, 252, 0.02) 100px, rgba(192, 132, 252, 0.02) 102px)',
  },
  ocean: {
    name: 'Ocean Depths',
    background: 'linear-gradient(135deg, #000814 0%, #001d3d 30%, #003566 70%, #1a4d6d 100%)',
    glowColor: '#67e8f9',
    hotGradient: 'linear-gradient(90deg, #ec4899 0%, #fb923c 100%)',
    warmGradient: 'linear-gradient(90deg, #06b6d4 0%, #67e8f9 100%)',
    coldGradient: 'linear-gradient(90deg, #1e40af 0%, #60a5fa 100%)',
    hotColor: '#fb923c',
    warmColor: '#67e8f9',
    coldColor: '#60a5fa',
    cardBg: 'rgba(0, 8, 20, 0.8)',
    textPrimary: '#ffffff',
    textSecondary: '#cbd5e1',
    backgroundPattern: 'radial-gradient(ellipse at 10% 20%, rgba(236, 72, 153, 0.12) 0%, transparent 35%), radial-gradient(ellipse at 90% 80%, rgba(103, 232, 249, 0.1) 0%, transparent 40%), radial-gradient(circle at 50% 50%, rgba(96, 165, 250, 0.06) 0%, transparent 60%), radial-gradient(circle at 30% 60%, rgba(251, 146, 60, 0.05) 0%, transparent 30%)',
  },
  sunset: {
    name: 'Sunset Dreams',
    background: 'linear-gradient(135deg, #1a0b2e 0%, #2d1b3d 25%, #4a2c4f 50%, #3d2645 75%, #2a1a3e 100%)',
    glowColor: '#fb923c',
    hotGradient: 'linear-gradient(90deg, #be185d 0%, #fb7185 50%, #fbbf24 100%)',
    warmGradient: 'linear-gradient(90deg, #7c3aed 0%, #a855f7 50%, #ec4899 100%)',
    coldGradient: 'linear-gradient(90deg, #1e40af 0%, #3b82f6 50%, #06b6d4 100%)',
    hotColor: '#fb7185',
    warmColor: '#a855f7',
    coldColor: '#3b82f6',
    cardBg: 'rgba(26, 11, 46, 0.8)',
    textPrimary: '#ffffff',
    textSecondary: '#fecdd3',
    backgroundPattern: 'radial-gradient(ellipse at 20% 30%, rgba(251, 113, 133, 0.15) 0%, transparent 50%), radial-gradient(ellipse at 80% 70%, rgba(168, 85, 247, 0.12) 0%, transparent 50%), radial-gradient(ellipse at 50% 100%, rgba(251, 146, 60, 0.1) 0%, transparent 60%)',
  },
  forest: {
    name: 'Mystic Forest',
    background: 'linear-gradient(135deg, #001a0d 0%, #003d1f 50%, #0a4d2a 100%)',
    glowColor: '#10b981',
    hotGradient: 'linear-gradient(90deg, #065f46 0%, #34d399 100%)',
    warmGradient: 'linear-gradient(90deg, #047857 0%, #6ee7b7 100%)',
    coldGradient: 'linear-gradient(90deg, #064e3b 0%, #059669 100%)',
    hotColor: '#34d399',
    warmColor: '#6ee7b7',
    coldColor: '#059669',
    cardBg: 'rgba(0, 26, 13, 0.8)',
    textPrimary: '#ffffff',
    textSecondary: '#d1fae5',
    backgroundPattern: 'radial-gradient(circle at 30% 40%, rgba(16, 185, 129, 0.1) 0%, transparent 40%), radial-gradient(circle at 70% 70%, rgba(52, 211, 153, 0.08) 0%, transparent 40%), repeating-linear-gradient(90deg, transparent, transparent 100px, rgba(16, 185, 129, 0.03) 100px, rgba(16, 185, 129, 0.03) 101px)',
  },
  neon: {
    name: 'Neon City',
    background: 'linear-gradient(135deg, #0f0515 0%, #1a0b2e 50%, #2d1250 100%)',
    glowColor: '#ec4899',
    hotGradient: 'linear-gradient(90deg, #ec4899 0%, #f9a8d4 100%)',
    warmGradient: 'linear-gradient(90deg, #a855f7 0%, #d946ef 100%)',
    coldGradient: 'linear-gradient(90deg, #3b82f6 0%, #60a5fa 100%)',
    hotColor: '#f9a8d4',
    warmColor: '#d946ef',
    coldColor: '#60a5fa',
    cardBg: 'rgba(15, 5, 21, 0.8)',
    textPrimary: '#ffffff',
    textSecondary: '#e0e7ff',
    backgroundPattern: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(236, 72, 153, 0.05) 2px, rgba(236, 72, 153, 0.05) 4px), repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(168, 85, 247, 0.05) 2px, rgba(168, 85, 247, 0.05) 4px), radial-gradient(circle at 20% 30%, rgba(236, 72, 153, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(168, 85, 247, 0.15) 0%, transparent 50%)',
  },
};
