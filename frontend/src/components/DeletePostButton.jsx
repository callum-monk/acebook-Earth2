import React from "react";
import { useState } from "react";
import { deletePost } from "../services/posts";

const DeletePostButton = (props) => {
	const [error, setError] = useState("");

	const handleSubmit = async () => {
		try {
			const token = localStorage.getItem("token");
			const response = await deletePost(props.postId, token);
			if (response.token) {
				localStorage.setItem("token", response.token);
			}
			props.onDeleted();
		} catch (error) {
			setError("Unable to delete post");
			console.log(error);
			return;
		}
	};
	return (
		<div>
			<button onClick={handleSubmit}>Delete Post</button>
		</div>
	);
};

export default DeletePostButton;
