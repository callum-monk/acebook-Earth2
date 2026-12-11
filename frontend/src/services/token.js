import { jwtDecode } from "jwt-decode";

// checks the token's expiry (exp) without calling the api
// exp is in seconds, Date.now is in ms, so we multiply by 1000 to compare 
export const isTokenValid = (token) => {
  if (!token) return false;
  try {
    const { exp } = jwtDecode(token);
    return exp * 1000 > Date.now();
  } catch {
      return false;
  }
}

// read the signed-in user's id for the profile link
export function getTokenUserId(token) {
  if (!isTokenValid(token)) return null;

  const { sub } = jwtDecode(token);
  return typeof sub === "string" && sub ? sub : null;
}

// if user is unauthorised ie the token is expired or invalid
// the token is deleted and creates a relevant event (used in Layout component)
export const handleExpiredToken = (response) => {
  if (response.status === 401) {
    localStorage.removeItem("token");
    window.dispatchEvent(new Event("auth-expired"));
  }
}

// saves the token and tells the rest of the app there's a new one
// and the auto logout timer in Layout can restart with the new expiry
export const saveToken = (token) => {
  localStorage.setItem("token", token);
  window.dispatchEvent(new Event("token-saved"));
}

// returns how many milliseconds until the token expires
export const msUntilExpiry = (token) => {
  if (!isTokenValid(token)) return 0;
  return jwtDecode(token).exp * 1000 - Date.now();
}
