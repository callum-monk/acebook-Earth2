import { handleExpiredToken } from "./token";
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


  
  const data = await response.json();

  if (!response.ok) {
    handleExpiredToken(response);

    throw new Error(
      data.message || `Unable to fetch profile (${response.status})`,
    );
  }

  // console.log("Profile API:", response.url, response.status, data);
  return data;
}

export async function updateAvatar(avatar, token) {
  const response = await fetch(`${BACKEND_URL}/users/me/avatar`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ avatar }),
  });

  if (!response.ok) {
    handleExpiredToken(response);
    const data = await response.json().catch(() => null);
    throw new Error(data?.message || "Unable to update avatar");
  }
}
