export type Role = 'admin' | 'user' | 'viewer';

export const hasRequiredRole = (userRoles: Role[], required: string[]) => {
  if (!required.length) return true;
  const requiredAsRoles = required as Role[];
  return requiredAsRoles.some((r) => userRoles.includes(r));
};
