export function isStrongAdminPassword(password: string): boolean {
  return password.length >= 10 && new TextEncoder().encode(password).length <= 72 &&
    /[A-Z]/.test(password) && /[a-z]/.test(password) && /[0-9]/.test(password) &&
    /[!@#$%^&*(),.?":{}|<>]/.test(password);
}

export function canResetUserPassword(actorRoles: string[], targetRoles: string[], founderFlag = false): boolean {
  return actorRoles.some((role) => role === 'admin' || role === 'founder') &&
    !targetRoles.includes('founder') && !founderFlag;
}