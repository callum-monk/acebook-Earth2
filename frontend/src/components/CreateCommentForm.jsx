import { useState } from "react";
import { createComment } from "../services/comments";
import { saveToken } from "../services/token";

export function CreateCommentForm({ token, post_id, onCommentCreated }) {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (message.trim() === "") {
      setError("Please enter a comment!");
      return;
    }
    setError("");
    try {
      const response = await createComment(post_id, message, token);
      if (response.token) {
        saveToken(response.token);
        setMessage("");
      }
      onCommentCreated?.();
    } catch (error) {
      setError("Unable to create comment");
      console.log(error);
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
        <label htmlFor="comment-message">Post a comment</label>
        <textarea id="comment-message"
        value={message}
        onChange={(event) => setMessage(event.target.value)}/>
        {error && <p>{error}</p>}
        <button type="submit">Post Comment</button>
    </form>
  )
}
