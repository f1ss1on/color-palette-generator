/**
 * Convert hex color to HSL
 */
export function hexToHSL(hex) {
  hex = hex.replace(/^#/, '')
  if (hex.length === 3) {
    hex = hex
      .split('')
      .map((x) => x + x)
      .join('')
  }
  const num = parseInt(hex, 16)
  const r = (num >> 16) / 255
  const g = ((num >> 8) & 255) / 255
  const b = (num & 255) / 255
  const max = Math.max(r, g, b),
    min = Math.min(r, g, b)
  let h,
    s,
    l = (max + min) / 2
  if (max === min) {
    h = s = 0
  } else {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0)
        break
      case g:
        h = (b - r) / d + 2
        break
      case b:
        h = (r - g) / d + 4
        break
    }
    h /= 6
  }
  return [h * 360, s * 100, l * 100]
}

/**
 * Convert HSL to hex
 */
export function hslToHex(h, s, l) {
  s /= 100
  l /= 100
  const c = (1 - Math.abs(2 * l - 1)) * s
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
  const m = l - c / 2
  let [r, g, b] =
    h < 60
      ? [c, x, 0]
      : h < 120
      ? [x, c, 0]
      : h < 180
      ? [0, c, x]
      : h < 240
      ? [0, x, c]
      : h < 300
      ? [x, 0, c]
      : [c, 0, x]
  r = Math.round((r + m) * 255)
  g = Math.round((g + m) * 255)
  b = Math.round((b + m) * 255)
  return `#${((1 << 24) + (r << 16) + (g << 8) + b)
    .toString(16)
    .slice(1)
    .toUpperCase()}`
}

/**
 * Check if string is a valid color
 */
export function isColor(input) {
  const s = new Option().style
  s.color = input
  return s.color !== ''
}

/**
 * Convert named colors to hex using canvas
 */
export function toHex(color) {
  const ctx = document.createElement('canvas').getContext('2d')
  ctx.fillStyle = color
  return ctx.fillStyle
}

/**
 * Get contrast color (black or white) for given background
 */
export function getContrastColor(bgColor) {
  const color = bgColor.replace('#', '')
  const r = parseInt(color.substr(0, 2), 16)
  const g = parseInt(color.substr(2, 2), 16)
  const b = parseInt(color.substr(4, 2), 16)
  // YIQ formula to determine brightness
  const yiq = (r * 299 + g * 587 + b * 114) / 1000
  return yiq >= 128 ? '#000' : '#fff'
}

/**
 * Generate random hex color
 */
export function randomHexColor() {
  return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0')
}

/**
 * Generate palette from base color using HSL variations
 */
export function generateFromColor(color) {
  const baseColor = hexToHSL(toHex(color))
  const [h, s, l] = baseColor
  return [
    hslToHex(h, s, l),
    hslToHex((h + 30) % 360, s, l),
    hslToHex(h, s, Math.min(100, l + 15)),
    hslToHex((h + 180) % 360, s, l),
    hslToHex(h, s, Math.max(0, l - 15)),
  ]
}

/**
 * Generate palette from keyword (deterministic)
 */
export function generateFromKeyword(keyword) {
  const base = keyword.length * 123456
  const randomColor = (offset) =>
    '#' + ((base + offset) % 0xffffff).toString(16).padStart(6, '0')

  return [randomColor(111), randomColor(333), randomColor(555), randomColor(777), randomColor(999)]
}

/**
 * Copy text to clipboard and show toast
 */
export function copyToClipboard(text) {
  navigator.clipboard.writeText(text)
  showToast(`Copied ${text}!`)
}

/**
 * Show toast notification
 */
export function showToast(message) {
  // Remove existing toast
  const existingToast = document.querySelector('.toast')
  if (existingToast) {
    existingToast.remove()
  }

  // Create new toast
  const toast = document.createElement('div')
  toast.className = 'toast'
  toast.textContent = message
  document.body.appendChild(toast)

  // Remove after animation
  setTimeout(() => {
    if (toast.parentNode) {
      toast.parentNode.removeChild(toast)
    }
  }, 2000)
}

/**
 * Download data as JSON file
 */
export function downloadJSON(data, filename = 'palette.json') {
  const json = JSON.stringify(data, null, 2)
  const blob = new Blob([json], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}