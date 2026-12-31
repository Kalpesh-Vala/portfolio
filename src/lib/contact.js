export function contactConfigured() {
  return Boolean(process.env.EMAIL_USER && process.env.EMAIL_PASS);
}
