export const hardShadow = (multiple: number) =>
  `shadow-[shadow:calc(var(--shadow-x)*${multiple})_calc(var(--shadow-y)*${multiple})_0_var(--border)]`;

export const THICK_BORDER = 'border-[length:calc(var(--border-width)*2)]';
