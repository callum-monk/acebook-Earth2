import { getComments } from "../services/comments";
import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router";
import Comment from "./Comment";
import { CreateCommentForm } from "./CreateCommentForm";
import { socket } from "../services/socket";
import { saveToken } from "../services/token";

function CommentList(props) {
	// refresh key logiv replaced with Socket.IO
	// const [setRefreshKey] = useState(0);
	const [comments, setComments] = useState([]);
	const navigate = useNavigate();

	// reusable function to fetch comments
	const fetchComments = useCallback(() => {
		const token = localStorage.getItem("token");

		if (!token) {
			navigate("/login");
			return;
		}

		getComments(props.post_id, token)
			.then((data) => {
				console.log(data);
				saveToken(data.token);
				setComments(data.comment);
			})
			.catch((err) => {
				console.error(err);
				// navigate("/login");
			});
	}, [props.post_id, navigate]);

	// refresh comments when the post loads or its author chooses a new avatar
	useEffect(() => {
		fetchComments();
	}, [fetchComments, props.postAuthorAvatar]);

	// listen for events
	useEffect(() => {
		socket.on("postsUpdated", fetchComments);
		socket.on("connect", fetchComments);

		// remove listeners when socket disconnects
		return () => {
			socket.off("postsUpdated", fetchComments);
			socket.off("connect", fetchComments);
		};
	}, [fetchComments]);

	return (
		<div className="comment-list">
			<h3 className="comments-heading">Comments</h3>
			<div className="comment-thread">
				{comments.map((comment) => (
					<Comment key={comment._id} comment={comment} />
				))}
			</div>
			<CreateCommentForm
				token={localStorage.getItem("token")}
				post_id={props.post_id}
				onCommentCreated={fetchComments}
				// onCommentCreated={() => setRefreshKey((key) => key + 1)}
			/>
		</div>
	);
}

export default CommentList;
