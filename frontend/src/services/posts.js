import { handleExpiredToken } from "./token";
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
		handleExpiredToken(response);
		throw new Error("Unable to fetch posts");
	}

	const data = await response.json();
	return data;
}

export async function createPost(message, image, token) {
	const formData = new FormData();

	formData.append("message", message);

	if (image) {
		formData.append("image", image)
	};

	const response = await fetch(`${BACKEND_URL}/posts`, {
		method: "POST",
		headers: {
			Authorization: `Bearer ${token}`,
		},
		body: formData,
	});
	if (!response.ok) {
		handleExpiredToken(response);
		throw new Error("Unable to create post");
	}
	return response.json();
}

export async function editPost(postId, message, token) {
	const response = await fetch(`${BACKEND_URL}/posts/${postId}/edit`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${token}`,
		},
		body: JSON.stringify({ message: message }),
	});
	if (!response.ok) {
		handleExpiredToken(response);
		throw new Error("Unable to edit post");
	}
	return response.json();
}

export async function likePost(postId, token) {
	const response = await fetch(`${BACKEND_URL}/posts/${postId}/likes`, {
		method: "POST",
		headers: {
			Authorization: `Bearer ${token}`,
		},
		// No body because URL (postID) and the header (token), already give us what we need for the likes
	});
	if (!response.ok) {
		handleExpiredToken(response);
		throw new Error("Unable to like post");
	}
	return response.json();
}

export async function unlikePost(postId, token) {
	const response = await fetch(`${BACKEND_URL}/posts/${postId}/likes`, {
		method: "DELETE",
		headers: {
			Authorization: `Bearer ${token}`,
		},
		// No body because URL (postID) and the header (token), already give us what we need for the likes
	});
	if (!response.ok) {
		handleExpiredToken(response);
		throw new Error("Unable to unlike post");
	}
	return response.json();
}

export async function deletePost(postId, token) {
	const response = await fetch(`${BACKEND_URL}/posts/${postId}`, {
		method: "DELETE",
		headers: {
			Authorization: `Bearer ${token}`,
		},
	});
	if (!response.ok) {
		handleExpiredToken(response);
		throw new Error("Unable to delete post");
	}
	return response.json();
}

export async function getPostImage(postId, token) {
	const response = await fetch(`${BACKEND_URL}/posts/${postId}/image`, {
		method: "GET", 
		headers: {
			Authorization: `Bearer ${token}`,
		},
	});
	if (!response.ok) {
		throw new Error("Unable to get image");
}
// response.blob() converts the response into a format the browser can work with as a file.
	return response.blob();
}

export async function deleteImage(postId, token) {
	const response = await fetch(`${BACKEND_URL}/posts/${postId}/image`, {
		method: "DELETE",
		headers: {
			Authorization: `Bearer ${token}`,
		},
	});
	if (!response.ok) {
		throw new Error("Unable to delete image");
	}
	return response.json();
}

