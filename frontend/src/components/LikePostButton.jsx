import React from "react";
import { likePost } from "../services/posts";
import { useState } from "react";

// props: postID, onLiked
const LikePostButton = (props) => {
	const [error, setError] = useState("");
	const handleSubmit = async () => {
		try {
			const token = localStorage.getItem("token");
			const response = await likePost(props.postID, token);
			if (response.token) {
				localStorage.setItem("token", response.token);
			}
			// The feed passed down fetchPosts as onLiked, so call it after saving the like.
			props.onLiked();
		} catch (error) {
			setError("Unable to like post");
			console.log(error);
			return;
		}
	};
	return (
		<div>
			<button onClick={handleSubmit}>Like</button>
		</div>
	);
};

export default LikePostButton;
