import DeletePostButton from "./DeletePostButton";
import LikePostButton from "./LikePostButton";

function PostActions ({
    postId,
    likedByMe,
    isOwner,
    onLiked,
    onDeleted,
    onEdit,
}) {
    return (
    <>
        <LikePostButton
            postId={postId}
            onLiked={onLiked}
            likedByMe={likedByMe}
        />

        {isOwner && (
            <>
            <button onClick={onEdit}>Edit Post</button>
            <DeletePostButton
                postId={postId}
                onDeleted={onDeleted}
            />
        </>
        )}
    </>
    );
}

export default PostActions