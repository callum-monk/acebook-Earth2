import LikePostButton from "./LikePostButton";

function Post(props) {
	// This is giving true or false if the likes array has the current user ID inside of it, then we pass it as a prop to the likeButton to determine what to display based on this and which text/ functionality the button should have
	const likedByMe = props.post.likes.includes(props.userId);
  const formatDate = (isoString) =>
    new Date(isoString).toLocaleString("en-GB", {
      dateStyle: "medium",
      timeStyle: "short",
    });

	// I have update this below
	return (
  	<article className="post-card">
    	<header className="post-card__header">
      	<strong>{props.post.user?.username}</strong>
      	<time dateTime={props.post.updatedAt}>
        	{formatDate(props.post.updatedAt)}
      	</time>
    	</header>

    	<p className="post-card__message">{props.post.message}</p>

    	<footer className="post-card__actions">
      	<LikePostButton
        	postId={props.post._id}
        	onLiked={props.onLiked}
        	likedByMe={likedByMe}
      	/>
      	<span>Likes: {props.post.likes?.length ?? 0}</span>
    	</footer>
  	</article>
	);

}

export default Post;
