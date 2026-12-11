import React from "react";
import { likePost, unlikePost } from "../services/posts";
import { useState } from "react";
import { saveToken } from "../services/token";

// props: postID, onLiked
const LikePostButton = (props) => {
	const [error, setError] = useState("");
	const handleSubmit = async () => {
		let response;

		if (props.likedByMe) {
			try {
				const token = localStorage.getItem("token");
				response = await unlikePost(props.postId, token);
				if (response.token) {
					saveToken(response.token);
				}
				props.onLiked();
			} catch (error) {
				setError("Unable to unlike post");
				console.log(error);
				return;
			}
		} else
			try {
				const token = localStorage.getItem("token");
				response = await likePost(props.postId, token);
				if (response.token) {
					saveToken(response.token);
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
		<div className="like-post-button">
			<button onClick={handleSubmit}>
				<svg
					className="like-icon"
					width="16"
					height="16"
					viewBox="0 0 24 24"
					fill={props.likedByMe ? "currentColor" : "none"}
					stroke="currentColor"
					strokeWidth="2"
					strokeLinejoin="round"
					aria-hidden="true"
				>
					<path d="M5 18V11l7-7h8v8l-7 7H6z" />
					<path d="m3 21 9-9" fill="none" stroke={props.likedByMe ? "var(--garden-panel)" : "currentColor"} />
				</svg>
				{props.likedByMe ? "Unlike" : "Like"}
			</button>
		</div>
	);
};

export default LikePostButton;
