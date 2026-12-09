import{ useState, useEffect } from "react";
import DeletePostButton from "./DeletePostButton";
import LikePostButton from "./LikePostButton";
import { getPostImage } from "../services/posts";
import EditPostForm from "./EditPostForm";

// props: post
import CommentList from "./CommentList";


function Post(props) {
	// This is giving true or false if the likes array has the current user ID inside of it, then we pass it as a prop to the likeButton to determine what to display based on this and which text/ functionality the button should have
	const likedByMe = props.post.likes.includes(props.userId);
	// Checks if the currently logged in user is the owner of the post - true/false
	const currentUserId = props.userId;
	const authorId = props.post.user?._id;

	const [imageUrl, setImageUrl] = useState(null);

	useEffect(() => {
		let objectUrl; 

		const fetchImage = async () => {
			try {
				const token = localStorage.getItem("token");
				const imageBlob = await getPostImage(props.post._id, token)
				console.log(imageBlob)
				objectUrl = URL.createObjectURL(imageBlob);
				setImageUrl(objectUrl);
			} catch (error) {
				console.error(error)
			}
		};
		if (props.post.img?.contentType) {
			fetchImage();
		}

		return () => {
			if (objectUrl) {
				URL.revokeObjectURL(objectUrl);
			}
		};
	}, [props.post._id, props.post.img?.contentType])

	let isOwner = false;

	// Only check ownership when we know who is viewing the post
	if (currentUserId) {
		isOwner = authorId === currentUserId;
	}

	const formatDate = (isoString) =>
		new Date(isoString).toLocaleString("en-GB", {
			dateStyle: "medium",
			timeStyle: "short",
		});

	// Editing features
  // 	const isUserAuthor = props.userId === props.post.user._id.toString(); replaced by isOwner

	const [isEditing, setIsEditing] = useState(false);
	const [message, setMessage] = useState(props.post.message);


	return (
		<>
			<article key={props.post._id}>
				<p>{props.post.user?.username}</p>
				{isEditing ? (
				<EditPostForm
					post={props.post}
					postId={props.post._id}
					message={message}
					setMessage={setMessage}
					setIsEditing={setIsEditing}
					setImageUrl={setImageUrl}
					onEdited={props.onEdited}/>
			) : (
			<p>{message}</p>
			)}
			{imageUrl && (
				<img
					src={imageUrl}
					alt="Post attachment"
				/>
			)}
				{/* Changed to created at so datetime doesn't update with every comment or like */}
				<p>{formatDate(props.post.createdAt)}</p>
				<br />
				<p>Likes: {props.post.likes?.length ?? 0}</p>
				<LikePostButton
					postId={props.post._id}
					onLiked={props.onLiked}
					likedByMe={likedByMe}
				/>
				{/* display the delete post button only on posts the current user is the creator of */}
				{/* { isOwner && <button>Delete Post</button>} */}
      {isOwner && (<button onClick= {() => {setIsEditing(true)}}>Edit Post</button>)} 	
      {isOwner && (
					<DeletePostButton
						postId={props.post._id}
						onDeleted={props.onDeleted}
					/>
				)}
			</article>
			<CommentList post_id={props.post._id} />
		</>
	);
}

export default Post;
