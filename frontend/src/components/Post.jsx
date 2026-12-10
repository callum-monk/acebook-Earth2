import{ useState, useEffect } from "react";
import DeletePostButton from "./DeletePostButton";
import LikePostButton from "./LikePostButton";
import { getPostImage } from "../services/posts";
import { Link } from "react-router";
import EditPostForm from "./EditPostForm";

import Avatar from "./avatar";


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

  const formatDate = (isoString) =>
    new Date(isoString).toLocaleString("en-GB", {
      dateStyle: "medium",
      timeStyle: "short",
    });

  // Editing features
  // Replaced by isOwner: const isUserAuthor = props.userId === props.post.user._id.toString()

  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState(props.post.message);


	return (
		<>
			<article key={props.post._id}>
				<Avatar/>
				<p>{props.post.user?.username}</p>
				{/* if user has clicked edit button, edit input box appears, otherwise the message is shown*/}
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

        <p>{formatDate(props.post.createdAt)}</p>
        <p>Likes: {props.post.likes?.length ?? 0}</p>

        <LikePostButton
          postId={props.post._id}
          onLiked={props.onLiked}
          likedByMe={likedByMe}
        />

        {isOwner && (
          <button onClick={() => setIsEditing(true)}>Edit Post</button>
        )}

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
