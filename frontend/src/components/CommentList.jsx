import { getComments } from "../services/comments";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import Comment from "./Comment";
import { CreateCommentForm } from "./CreateCommentForm";

function CommentList(props) {
  const [refreshKey, setRefreshKey] = useState(0);
  const [comments, setComments] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchComments = () => {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/login");
        return;
      }
      getComments(props.post_id, token)
        .then((data) => {
          console.log(data);
          localStorage.setItem("token", data.token);
          setComments(data.comment);
        })
        .catch((err) => {
          console.error(err);
          // navigate("/login");
        });
    };
    fetchComments();
  }, [props.post_id, navigate, refreshKey]);

  return (
    <div className="comment-list">
      {comments.map((comment) => (
        <Comment key={comment._id} comment={comment} />
      ))}
      <CreateCommentForm
        token={localStorage.getItem("token")}
        post_id={props.post_id}
        onCommentCreated={() => setRefreshKey((key) => key + 1)}
      />
    </div>
  );
}

export default CommentList;
