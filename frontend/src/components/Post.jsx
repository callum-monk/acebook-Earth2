import LikePostButton from "./LikePostButton";

function Post(props) {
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
			<LikePostButton postID={props.post._id} onLiked={props.onLiked} />
			<p>Likes: {props.post.likes?.length ?? 0}</p>
		</article>
	);

}

export default Post;
