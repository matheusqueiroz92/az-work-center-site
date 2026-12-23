/**
 * Tokens de movimento usados pela Fatia A e pela Fatia B.
 * Origem: design-system/tokens.json → motion
 * e docs/05-motion-system.md.
 *
 * CSS documenta milissegundos. A Motion usa segundos.
 * A Hero 3D e as linhas editoriais usam variáveis de tokens.css.
 * O spring do painel não existe em tokens.json; a fonte é docs/05.
 * Não importar o JSON no bundle.
 */

export const durationDeliberateMs = 650;
export const durationDeliberateSeconds = 0.65;
export const durationNarrativeSeconds = 0.9;
export const durationExplanatorySeconds = durationNarrativeSeconds * 2;

export const easeEmphasized = [0.16, 1, 0.3, 1] as const;
export const easeStandard = [0.22, 1, 0.36, 1] as const;
export const easeInOut = [0.77, 0, 0.175, 1] as const;

export const panelSpring = {
  type: "spring",
  stiffness: 220,
  damping: 28,
  mass: 1,
} as const;

export const panelShiftY = 16;
