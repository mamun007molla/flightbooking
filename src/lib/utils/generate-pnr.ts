export function generatePNR() {
  return crypto.randomUUID().replace(/-/g, "").slice(0, 6).toUpperCase();
}
