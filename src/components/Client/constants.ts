export const HEADER_INITIAL_VALUES = { id: '1', key: '', value: '' };
export const TABS_LABEL = ['JSON', 'Plain Text'];
export const RESPONSE_TABS_LABEL = ['Raw JSON', 'Pretty JSON'];
export const SPACE = 4;

export enum METHODS {
  GET = 'GET',
  POST = 'POST',
  PUT = 'PUT',
  DELETE = 'DELETE',
  PATCH = 'PATCH',
  HEAD = 'HEAD',
  OPTIONS = 'OPTIONS',
}

export enum LANGUAGES {
  CURL = 'curl',
  JS_FETCH = 'JavaScript (Fetch api)',
  JS_XHR = 'JavaScript (XHR)',
  NODE_JS = 'NodeJS',
  PYTHON = 'Python',
  JAVA = 'Java',
  'C#' = 'C#',
  GO = 'Go',
}

export const STATUS_CODE = {
  SUCCESS: 200,
  REDIRECT: 300,
};
