export const ROLE = { SUPER_ADMIN: "superAdmin", EXECUTIVE: "executive" };

export function getCurrentUser() {
  try {
    const raw = localStorage.getItem("loggedInUser") || sessionStorage.getItem("loggedInUser");
    if (!raw) return null;
    const user = JSON.parse(raw);
    if (!user || !user.id || !user.role) return null;
    // Migrate old role names without invalidating existing sessions.
    if (user.role === "admin") user.role = ROLE.SUPER_ADMIN;
    if (user.role === "employee") user.role = ROLE.EXECUTIVE;
    return user;
  } catch { return null; }
}

export function hasPermission(user, action, module) {
  if (!user) return false;
  const role = user.role === "admin" ? ROLE.SUPER_ADMIN : user.role === "employee" ? ROLE.EXECUTIVE : user.role;
  if (role === ROLE.SUPER_ADMIN) return true;
  if (role !== ROLE.EXECUTIVE) return false;
  if (action === "delete" || action === "manageUsers" || action === "settings") return false;
  if (action === "add") return ["customers", "tasks", "quotations"].includes(module);
  return ["view", "edit"].includes(action);
}

export function can(user, action, module) { return hasPermission(user, action, module); }
