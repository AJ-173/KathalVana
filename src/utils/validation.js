const PHONE_REGEX = /^[6-9]\d{9}$/;

/** Removes spaces, hyphens and an optional +91 prefix. */
export const normalizePhone = (value = '') => value.replace(/[\s-]/g, '').replace(/^\+91/, '');

export function validateName(value = '') {
  const v = value.trim();
  if (!v) return 'Please enter your full name.';
  if (v.length < 2) return 'Name looks too short.';
  return '';
}

export function validatePhone(value = '') {
  if (!value.trim()) return 'Please enter your contact number.';
  return PHONE_REGEX.test(normalizePhone(value))
    ? ''
    : 'Enter a valid 10-digit Indian mobile number starting with 6, 7, 8 or 9.';
}

export function validateAddress(value = '') {
  const v = value.trim();
  if (!v) return 'Please enter your delivery address.';
  if (v.length < 10) return 'Please add area, landmark and PIN code.';
  return '';
}

/** Returns an object of error messages; empty object means valid. */
export function validateOrder({ name, phone, address }) {
  const errors = {};
  const n = validateName(name);
  const p = validatePhone(phone);
  const a = validateAddress(address);
  if (n) errors.name = n;
  if (p) errors.phone = p;
  if (a) errors.address = a;
  return errors;
}

/** onError handler for <img>: hides the broken image so no broken icon shows. */
export function hideBrokenImage(e) {
  e.currentTarget.onerror = null;
  e.currentTarget.style.visibility = 'hidden';
}
