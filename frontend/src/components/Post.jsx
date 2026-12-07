import LikePostButton from "./LikePostButton";

function Post(props) {
	// This is giving true or false if the likes array has the current user ID inside of it, then we pass it as a prop to the likeButton to determine what to display based on this and which text/ functionality the button should have
	const likedByMe = props.post.likes.includes(props.userId);

	return (
		<article key={props.post._id}>
			{props.post.message}
			<br />
			<p>Likes: {props.post.likes?.length ?? 0}</p>
			<LikePostButton
				postId={props.post._id}
				onLiked={props.onLiked}
				likedByMe={likedByMe}
			/>
		</article>
	);
}

export default Post;
