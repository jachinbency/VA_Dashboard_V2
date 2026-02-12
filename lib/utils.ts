export const formatPercentage = (value: number): string => `${value.toFixed(1)}%`;

export const cn = (...classes: Array<string | boolean | undefined>): string =>
  classes.filter(Boolean).join(' ');
