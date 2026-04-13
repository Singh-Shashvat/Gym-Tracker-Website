export const isNextDay = (last: string, current: string) => {
  const d1 = new Date(last);
  const d2 = new Date(current);

  const diff = (d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24);

  return diff === 1;
};
