import { getComments } from "../services/comments";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import Comment from "./Comment";

function CommentList(props) {
    const [comments, setComments] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchComments = () => {
        const token = localStorage.getItem("token");
        if (!token) {
            navigate("/login");
            return;
        }
        getComments(props.post._id, token)
        .then((data) => {
        localStorage.setItem("token", data.token);
        setComments(data.comment);
    })
    .catch((err) => {
        console.error(err);
        navigate("/login");
    });
};
    fetchComments();
}, [props.post._id, navigate])

return (
    <div className="comment-list">
        {comments.map((comment) => (
            <Comment key={comment._id} comment={comment} />
        ))}
    </div>
);
}
    



export default CommentList;