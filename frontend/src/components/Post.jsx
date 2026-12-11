import { useState } from "react";
import PostActions from "./PostActions";
import PostImage from "./PostImage";
import Avatar from "./avatar";
import formatDate from "../utils/formatDate";
import { Link } from "react-router";
import EditPostForm from "./EditPostForm";
import "../styles/post.css";

// props: post
import CommentList from "./CommentList";

function Post(props) {
	// This is giving true or false if the likes array has the current user ID inside of it, then we pass it as a prop to the likeButton to determine what to display based on this and which text/ functionality the button should have
	const likedByMe = props.post.likes.includes(props.userId);
	// Checks if the currently logged in user is the owner of the post - true/false
	const currentUserId = props.userId;
	const authorId = props.post.user?._id;

	let isOwner = false;

	// Only check ownership when we know who is viewing the post
	if (currentUserId) {
		isOwner = authorId === currentUserId;
	}

	const [isEditing, setIsEditing] = useState(false);
	const [message, setMessage] = useState(props.post.message);

	const [imageUrl, setImageUrl] = useState(null);

	return (
		<>
			<article className="post">
				<div className="username-datetime">
					<Avatar avatar={props.post.user?.avatar} />
					<div className="post-author-details">
						<p className="username">
							{props.post.user && (
								<Link to={`/users/${props.post.user._id}`}>
									{props.post.user.username}
								</Link>
							)}
						</p>
						<p className="date-time-stamp">
							{formatDate(props.post.createdAt)}
						</p>
					</div>
				</div>

				<PostImage
					postId={props.post._id}
					contentType={props.post.img?.contentType}
					setImageUrl={setImageUrl}
					imageUrl={imageUrl}
				/>

				{isEditing ? (
					<EditPostForm
						post={props.post}
						postId={props.post._id}
						message={message}
						setMessage={setMessage}
						setIsEditing={setIsEditing}
						setImageUrl={setImageUrl}
						onEdited={props.onEdited}
					/>
				) : (
					<p className="post-message">{message}</p>
				)}

				<div className="post-buttons">
					<p className="likes-count">
						Likes: {props.post.likes?.length ?? 0}
					</p>
					<PostActions
						postId={props.post._id}
						likedByMe={likedByMe}
						isOwner={isOwner}
						onLiked={props.onLiked}
						onDeleted={props.onDeleted}
						onEdit={() => setIsEditing(true)}
					/>
				</div>
				<CommentList
					post_id={props.post._id}
					postAuthorAvatar={props.post.user?.avatar}
				/>
			</article>
		</>
	);
}

export default Post;
