import { colors } from './colors';

/**
 * Identidade administrativa alinhada à área do aluno:
 * fundo rosa suave, magenta como destaque, cartões brancos com sombra leve.
 */
export const adminTheme = {
  ...colors,
  surface: colors.bgPinkTint,
  accent: colors.primary,
  chip: colors.primarySoft,
};
