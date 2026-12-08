import LikePostButton from "./LikePostButton";
import { Link } from "react-router";
import CommentList from "./CommentList";

function Post(props) {
  // This is giving true or false if the likes array has the current user ID inside of it, then we pass it as a prop to the likeButton to determine what to display based on this and which text/ functionality the button should have
  const likedByMe = props.post.likes.includes(props.userId);
  const formatDate = (isoString) =>
    new Date(isoString).toLocaleString("en-GB", {
      dateStyle: "medium",
      timeStyle: "short",
    });

  return (
    <>
      <article key={props.post._id}>
        {/* <p>{props.post.user?.username}</p> */}
        <p>
          <Link to={`/users/${props.post.user._id}`}>
            {props.post.user.username}
          </Link>
        </p>
        <p>{props.post.message}</p>
        {/* Changed to created at so datetime doesn't update with every comment or like */}
        <p>{formatDate(props.post.createdAt)}</p>
        <br />
        <p>Likes: {props.post.likes?.length ?? 0}</p>
        <LikePostButton
          postId={props.post._id}
          onLiked={props.onLiked}
          likedByMe={likedByMe}
        />
      </article>
      <CommentList post_id={props.post._id} />
    </>
  );
}

export default Post;
