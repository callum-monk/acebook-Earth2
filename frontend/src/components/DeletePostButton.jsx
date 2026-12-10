import React from "react";
import { useState, useRef } from "react";
import { deletePost } from "../services/posts";
import { saveToken } from "../services/token";

const DeletePostButton = (props) => {
	const [error, setError] = useState("");
	const deleteDialogRef = useRef(null);
	const confirmDelete = async () => {
		try {
			const token = localStorage.getItem("token");
			const response = await deletePost(props.postId, token);
			if (response.token) {
				saveToken(response.token);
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

			<button
				type="button"
				onClick={() => deleteDialogRef.current.showModal()}
			>
				Delete Post
			</button>

			<dialog ref={deleteDialogRef} aria-label="Confirm post deletion">
				<h2>Delete this post?</h2>
				<p>This cannot be undone.</p>

				<button onClick={confirmDelete}>Delete Post</button>
				<br />
				<button
					type="button"
					onClick={() => deleteDialogRef.current.close()}
				>
					Cancel
				</button>
			</dialog>
		</div>
	);
};

export default DeletePostButton;
