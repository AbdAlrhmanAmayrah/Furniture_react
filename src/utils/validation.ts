export function isRequired(value: string) {
  return value.trim().length > 0
}

export function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

export function isPhone(value: string) {
  return /^\+?\d{7,15}$/.test(value.replace(/\s|-/g, ''))
}

export function minLength(value: string, min: number) {
  return value.length >= min
}
