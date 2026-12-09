const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export async function getProfile(userId, token) {
  // Fetch from API for user whose ID appears in profile URL
  const requestOptions = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await fetch(
    `${BACKEND_URL}/users/${userId}`,
    requestOptions,
  );

  if (!response.ok) {
    throw new Error(`Unable to fetch profile (${response.status})`)
  }

  const data = await response.json();
  // console.log("Profile API:", response.url, response.status, data);
  return data;
}
