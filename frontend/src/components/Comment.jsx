function Comment(props) {
	return (
		<div className="comment">
			<p className="comment-author">{props.comment.commenter.username}</p>
			<p className="comment-message">{props.comment.message}</p>
		</div>
	);
}

export default Comment;
