import { editPost } from "../services/posts";
import { useState } from "react";

// props: postId, message, setMessage, setIsEditing
const EditPostForm = (props) => {
    const [errorMessage, setErrorMessage] = useState("");

    const handleSave = async (event) => {
        event.preventDefault();
        // If message is empty or empty string send error
        if (!props.message || !props.message.trim()) {
            setErrorMessage("Please enter a message!")
            return;
        }
        setErrorMessage("");
        try {
            const token = localStorage.getItem("token");
            const response = await editPost(props.postId, props.message, token)
            if (response.token) {
					localStorage.setItem("token", response.token);
			}
            props.setIsEditing(false)
            // Could add an onEdit to fetchposts() here but I think WebSocket will handle this
        } catch (error) {
            setErrorMessage("Unable to edit post"); 
            console.log(error);
            return;
        }
    }

    return (
    <form onSubmit={handleSave}>
        <textarea id="new-message"
            value={props.message}
            onChange={(event) => props.setMessage(event.target.value)}
		/>
        {errorMessage && <p>{ errorMessage }</p>}
    <button type="submit">Save changes</button>    
    </form>
);
}    

export default EditPostForm;