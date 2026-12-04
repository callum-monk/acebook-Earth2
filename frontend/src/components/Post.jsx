import CommentList from "./CommentList";

function Post(props) {
  return (
    <>
      <article key={props.post._id}>{props.post.message}</article>
      <CommentList post_id={props.post._id} />
    </>
  )
}

export default Post;
