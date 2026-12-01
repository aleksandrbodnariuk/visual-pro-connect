export { isStrongAdminPassword } from '../../supabase/functions/_shared/adminPasswordPolicy';

/** Rejection sampling avoids modulo bias; no passwords are stored or logged. */
function randomIndex(size: number): number {
  const value = new Uint32Array(1);
  const limit = Math.floor(0x100000000 / size) * size;
  do { crypto.getRandomValues(value); } while (value[0] >= limit);
  return value[0] % size;
}

export function generateAdminPassword(): string {
  const groups = ['ABCDEFGHJKLMNPQRSTUVWXYZ', 'abcdefghijkmnpqrstuvwxyz', '23456789', '!@#$%^&*'];
  const all = groups.join('');
  const chars = groups.map((group) => group[randomIndex(group.length)]);
  while (chars.length < 16) chars.push(all[randomIndex(all.length)]);
  for (let i = chars.length - 1; i > 0; i--) {
    const j = randomIndex(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join('');
}