function Comment(props) {
    return (
        <>
        <p key={props.comment._id}>{props.comment.message}</p>
        <p key={props.comment.commenter}>{props.comment.commenter}</p>
        </>
    )
}

export default Comment;