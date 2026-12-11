import Avatar from "./avatar";

function Comment(props) {
	return (
		<div className="comment">
			<Avatar avatar={props.comment.commenter?.avatar} />
			<div className="comment-details">
				<p className="comment-author">{props.comment.commenter?.username}</p>
				<p className="comment-message">{props.comment.message}</p>
			</div>
		</div>
	);
}

export default Comment;
