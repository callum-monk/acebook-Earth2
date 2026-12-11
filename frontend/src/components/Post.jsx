import{ useState } from "react";
import { Link } from "react-router";
import EditPostForm from "./EditPostForm";
import CommentList from "./CommentList";
import Avatar from "./avatar";
import formatDate from "../utils/formatDate";
import PostImage from "./PostImage";
import PostActions from "./PostActions";

function Post(props) {
  const { post, userId, onLiked, onDeleted, onEdited } = props

  const likedByMe = post.likes.includes(userId);
  const currentUserId = userId;
  const authorId = post.user?._id;

  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState(post.message);
  const [imageUrl, setImageUrl] = useState(null);


  let isOwner = false;

  if (currentUserId) {
    isOwner = authorId === currentUserId;
  }
  
  return (
    <>
      <article>
        <Avatar avatar={props.post.user?.avatar} />
        <p>
          {post.user && (
            <Link to={`/users/${post.user._id}`}>
              {post.user.username}
            </Link>
          )}
        </p>

        {isEditing ? (
          <EditPostForm
					post={post}
					postId={post._id}
					message={message}
					setMessage={setMessage}
					setIsEditing={setIsEditing}
					setImageUrl={setImageUrl}
					onEdited={onEdited}/>
			) : (
          <p>{message}</p>
        )}
        
        <PostImage 
          postId={post._id} 
          contentType={post.img?.contentType}
          setImageUrl={setImageUrl}
          imageUrl={imageUrl}
        />

        <p>{formatDate(post.createdAt)}</p>

        <p>Likes: {post.likes?.length ?? 0}</p>

        <PostActions 
          postId={post._id}
          likedByMe={likedByMe}
          isOwner={isOwner}
          onLiked={onLiked}
          onDeleted={onDeleted}
          setImageUrl={setImageUrl}
          imageUrl={imageUrl}
          onEdit={() => setIsEditing(true)}
        />
      </article>

      <CommentList post_id={post._id} />
    </>
  );
}

export default Post;
