// docs: https://vite.dev/guide/env-and-mode.html
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export async function getPosts(token) {
  const requestOptions = {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await fetch(`${BACKEND_URL}/posts`, requestOptions);

  if (response.status !== 200) {
    throw new Error("Unable to fetch posts");
  }

  const data = await response.json();
  return data;
}


export async function createPost(message, token){
  const response = await fetch(`${BACKEND_URL}/posts`,{
    method: "POST", 
    headers: {
      "Content-Type": "application/json", 
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({message: message}),
  });
  if (!response.ok){
    throw new Error("Unable to create post");
  }
  return response.json();
}

