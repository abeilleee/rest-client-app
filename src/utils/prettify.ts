export const prettify = (value: string, space: number) => {
  if (!value.trim()) {
    return;
  }

  try {
    const parsed = JSON.parse(value) as string;
    return JSON.stringify(parsed, null, space);
  } catch (error) {
    console.warn(error);
  }
};
