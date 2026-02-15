// This utility generates a unique User ID based on the user's role.
export const generateUserID = (role) => {
  const prefix = role.slice(0, 3).toUpperCase(); // e.g., STU, TEA
  const timestamp = Date.now().toString().slice(-6);
  const randomSuffix = Math.random().toString(36).substring(2, 6).toUpperCase();

  return `${prefix}-${timestamp}-${randomSuffix}`;
};