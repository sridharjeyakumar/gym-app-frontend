const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value) {
  return EMAIL_REGEX.test(String(value).trim());
}

export function isValidPassword(value) {
  return typeof value === 'string' && value.length >= 6;
}

export function isValidUsername(value) {
  return typeof value === 'string' && value.trim().length >= 3;
}

export function isValidMobileNumber(value) {
  return /^[0-9+\-\s]{7,15}$/.test(String(value).trim());
}

export function isNonEmpty(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

export function getApiErrorMessage(error, fallback = 'Something went wrong. Please try again.') {
  return error?.response?.data?.message ?? error?.message ?? fallback;
}
