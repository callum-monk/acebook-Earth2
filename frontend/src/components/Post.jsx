import LikePostButton from "./LikePostButton";

function Post(props) {
	return (
		<article key={props.post._id}>
			{props.post.message}
			<br />
			<LikePostButton postID={props.post._id} onLiked={props.onLiked} />
			<p>Likes: {props.post.likes?.length ?? 0}</p>
		</article>
	);
}

export default Post;
