export function publicUser(user) {
  const { password, passwordHash, ...safe } = user;
  return safe;
}
