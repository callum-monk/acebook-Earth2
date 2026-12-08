import{useState} from "react";
import{createPost} from "../services/posts";

export function CreatePostForm({token, onPostCreated}){
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const handleSubmit = async (event) => {
        event.preventDefault();
        if(message.trim()===""){
            setError("Please enter a message!")
            return;
        }
        setError("");
        try {
            const response = await createPost(message, token);
            if (response.token) {
                localStorage.setItem("token", response.token);
                setMessage("");
            }

            onPostCreated?.();
        } catch(error){
            setError("Unable to create post");
            console.log(error);
        }
    }
    return(
        <form className="post-form" onSubmit={handleSubmit}>
            <label htmlFor="message">Make a Post</label>
            <textarea id="message"
            value={message}
            onChange={(event)=>setMessage(event.target.value)}/>
            {error && <p>{ error }</p>}
            <button type="submit">Post</button>
        </form>
    );
}