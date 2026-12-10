/** Exact hosts only: never enable a tenant-specific dashboard through a substring match. */
export function isVaghtinHost(hostname = '') {
  const host = String(hostname).toLowerCase().replace(/\.$/, '');
  if (host === 'core-vaghtin.terminalads.ir') return true;
  return process.env.VUE_APP_VAGHTIN_DASHBOARD === 'true' &&
    ['localhost', '127.0.0.1', '[::1]', '::1'].includes(host);
}
