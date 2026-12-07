import { useState } from "react";
import { createComment } from "../services/comments";

export function CreateCommentForm({ token, post_id, onCommentCreated }) {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (message.trim() === "") {
      setError("Please enter a message!");
      return;
    }
    setError("");
    try {
      const response = await createComment(post_id, message, token);
      if (response.token) {
        localStorage.setItem("token", response.token);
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
        <label htmlFor="message">Post a comment</label>
        <textarea id="message"
        value={message}
        onChange={(event) => setMessage(event.target.value)}/>
        {error && <p>{error}</p>}
        <button type="submit">Post</button>
    </form>
  )
}
