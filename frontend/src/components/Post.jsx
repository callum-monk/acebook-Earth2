import{ useState } from "react";
import LikePostButton from "./LikePostButton";

import EditPostForm from "./EditPostForm";


// props: post
function Post(props) {
	// This is giving true or false if the likes array has the current user ID inside of it, then we pass it as a prop to the likeButton to determine what to display based on this and which text/ functionality the button should have
	const likedByMe = props.post.likes.includes(props.userId);
  const formatDate = (isoString) =>
    new Date(isoString).toLocaleString("en-GB", {
      dateStyle: "medium",
      timeStyle: "short",
    });

	// Editing features
	const isUserAuthor = props.userId === props.post.user._id.toString();

	const [isEditing, setIsEditing] = useState(false);
	const [message, setMessage] = useState(props.post.message);


	return (
		<article key={props.post._id}>
			<p>{props.post.user?.username}</p>
			{isEditing ? (
				<EditPostForm
					postId={props.post._id}
					message={message}
					setMessage={setMessage}
					setIsEditing={setIsEditing}/>
			) : (
			<p>{message}</p>
			)}
      		<p>{formatDate(props.post.updatedAt)}</p>
			<br />
			<p>Likes: {props.post.likes?.length ?? 0}</p>
			<LikePostButton
				postId={props.post._id}
				onLiked={props.onLiked}
				likedByMe={likedByMe}
			/>
			{isUserAuthor && (<button onClick= {() => {setIsEditing(true)}}>Edit Post</button>)}
		</article>
	);

}

export default Post;
