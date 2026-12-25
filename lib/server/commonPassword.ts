import dumbPasswords from 'dumb-passwords';

export function commonPasswordWarning(password: string): string | null {
  if (!dumbPasswords.check(password)) return null;
  const { frequency } = dumbPasswords.rateOfUsage(password);
  return `That's a very weak password! For every 100,000 user accounts on the internet, ${frequency} are "protected" using that same password.`;
}
