import Avatar from "./avatar";

function Comment(props) {
    return (
        <>
        <Avatar avatar={props.comment.commenter?.avatar} />
        <p key={props.comment._id}>{props.comment.message}</p>
        <p>{props.comment.commenter.username}</p>
        </>
    )
}

export default Comment;