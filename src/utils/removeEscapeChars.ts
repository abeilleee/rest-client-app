export const removeEscapeChars = (value: string) => {
  let unescaped = value
    .replace(/\\r\\n/g, '\n')
    .replace(/\\n/g, '\n')
    .replace(/\\t/g, '\t')
    .replace(/\\"/g, '"')
    .replace(/\\\\/g, '\\');

  unescaped = unescaped.trim();
  if (unescaped.startsWith('"') && unescaped.endsWith('"')) {
    unescaped = unescaped.slice(1, -1);
  }

  return unescaped;
};
