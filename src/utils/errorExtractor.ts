type ErrorObject = Record<string, unknown>;

export function isErrorStatus(status: number): boolean {
  return !(status >= 200 && status < 300);
}

function isErrorObject(value: unknown): value is ErrorObject {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isErrorArray(value: unknown): value is unknown[] {
  return Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

export function extractErrorMessage(data: unknown): string | null {
  if (!data) return null;

  try {
    if (typeof data === 'string') {
      try {
        const parsed: unknown = JSON.parse(data);
        return extractErrorMessageFromUnknown(parsed);
      } catch {
        return isNonEmptyString(data) ? data : null;
      }
    }

    return extractErrorMessageFromUnknown(data);
  } catch {
    return null;
  }
}

function extractErrorMessageFromUnknown(value: unknown): string | null {
  if (isNonEmptyString(value)) {
    return value;
  }

  if (isErrorObject(value)) {
    return extractErrorMessageFromObject(value);
  }

  if (isErrorArray(value) && value.length > 0) {
    return extractErrorMessageFromUnknown(value[0]);
  }

  return null;
}

function extractErrorMessageFromObject(obj: ErrorObject): string | null {
  const priorityFields = [
    'error',
    'message',
    'error_message',
    'errorMessage',
    'err',
    'detail',
    'description',
    'error_description',
  ] as const;

  for (const field of priorityFields) {
    const value = obj[field];
    if (isNonEmptyString(value)) {
      return value;
    }
  }

  const errorsValue = obj.errors;
  if (isErrorArray(errorsValue) && errorsValue.length > 0) {
    const firstError = extractErrorMessageFromUnknown(errorsValue[0]);
    if (firstError) return firstError;
  }

  const dataValue = obj.data;
  if (isErrorObject(dataValue)) {
    const dataError = extractErrorMessageFromObject(dataValue);
    if (dataError) return dataError;
  }

  for (const [key, value] of Object.entries(obj)) {
    if (priorityFields.includes(key as (typeof priorityFields)[number])) {
      continue;
    }

    if (isNonEmptyString(value)) {
      return value;
    }
  }

  return null;
}
