import { handleExpiredToken } from "./token";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export async function getComments(post_id, token) {
  const requestOptions = {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await fetch(
    `${BACKEND_URL}/posts/${post_id}/comments`,
    requestOptions,
  );

  if (response.status !== 200) {
    handleExpiredToken(response);
    throw new Error("Unable to fetch comments");
  }
  const data = await response.json();
  return data;
}

export async function createComment(post_id, message, token) {
  const requestOptions = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ message: message }),
  };

  const response = await fetch(
    `${BACKEND_URL}/posts/${post_id}/comments`,
    requestOptions,
  );
  if (!response.ok) {
    handleExpiredToken(response);
    throw new Error("Unable to create comment");
  }
  return response.json();
}
