function Comment(props) {
    return (
        <>
        <p key={props.comment._id}>{props.comment.message}</p>
        <p>{props.comment.commenter.username}</p>
        </>
    )
}

export default Comment;