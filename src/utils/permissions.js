// user object example: { id: 'u1', role: 'admin' } or role: 'viewer'
export function canPerform(user, action) {
  if (!user) return false;
  const { role } = user;
  const rules = {
    view: ["admin", "editor", "viewer"],
    edit: ["admin", "editor"],
    delete: ["admin"],
  };
  return rules[action]?.includes(role);
}
