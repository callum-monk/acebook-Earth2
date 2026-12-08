import DeletePostButton from "./DeletePostButton";
import LikePostButton from "./LikePostButton";

function Post(props) {
	// This is giving true or false if the likes array has the current user ID inside of it, then we pass it as a prop to the likeButton to determine what to display based on this and which text/ functionality the button should have
	const likedByMe = props.post.likes.includes(props.userId);
	// Checks if the currently logged in user is the owner of the post - true/false
	const isOwner = props.post.user?._id === props.userId;

	const formatDate = (isoString) =>
		new Date(isoString).toLocaleString("en-GB", {
			dateStyle: "medium",
			timeStyle: "short",
		});

	return (
		<article key={props.post._id}>
			<p>{props.post.user?.username}</p>
			<p>{props.post.message}</p>
			<p>{formatDate(props.post.updatedAt)}</p>
			<br />
			<p>Likes: {props.post.likes?.length ?? 0}</p>
			<LikePostButton
				postId={props.post._id}
				onLiked={props.onLiked}
				likedByMe={likedByMe}
			/>
			{/* display the delete post button only on posts the current user is the creator of */}
			{/* { isOwner && <button>Delete Post</button>} */}
			{isOwner && (
				<DeletePostButton
					postId={props.post._id}
					onDeleted={props.onDeleted}
				/>
			)}
		</article>
	);
}

export default Post;
