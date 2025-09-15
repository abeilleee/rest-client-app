export const isEmptyObject = (obj: Record<string, string> | undefined) => {
  if (!obj) {
    return;
  }

  for (const key in obj) {
    if (obj[key] !== '') {
      return false;
    }
  }
  return true;
};
