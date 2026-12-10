import { editPost, deleteImage } from "../services/posts";
import { useState } from "react";
import { saveToken } from "../services/token";

// props: postId, message, setMessage, setIsEditing
const EditPostForm = (props) => {
    const [errorMessage, setErrorMessage] = useState("");

    const handleCancel = () => {
        props.setMessage(props.post.message);
        props.setIsEditing(false);
    };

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
                    saveToken(response.token);
			}
            props.setIsEditing(false)
            props.onEdited();
        } catch (error) {
            setErrorMessage("Unable to edit post"); 
            console.log(error);
            return;
        }
    }

    const handleImageDelete = async (event) => {
        event.preventDefault();
        try {
            const token = localStorage.getItem("token");
            const response = await deleteImage(props.postId, token);
            if (response.token) {
                localStorage.setItem("token", response.token);
            }
            props.setImageUrl(null)
            await props.onEdited();
        } catch (error) {
            setErrorMessage("Unable to delete image");
            console.log(error);
            return;
        }
    }

    return (
    <form onSubmit={handleSave}>
        <label htmlFor="new-message">Edit Post</label>
        <textarea id="new-message"
            value={props.message}
            onChange={(event) => props.setMessage(event.target.value)}
		/>
        {errorMessage && <p>{ errorMessage }</p>}
    <button type="submit">Save changes</button>
    {props.post.img && (<button type="button" onClick={handleImageDelete}>Delete image</button>)}
    <button type="button" onClick={handleCancel}>Cancel</button>   
    </form>
);
}    

export default EditPostForm;