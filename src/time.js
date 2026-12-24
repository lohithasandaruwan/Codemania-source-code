export function timeLeft(target, now = Date.now()) {
  const s = Math.max(0, Math.floor((new Date(target) - now) / 1000))
  return { days: Math.floor(s / 86400), hours: Math.floor(s / 3600) % 24, minutes: Math.floor(s / 60) % 60, seconds: s % 60 }
}
