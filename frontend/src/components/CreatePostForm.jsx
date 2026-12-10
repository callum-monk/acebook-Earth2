import{useState} from "react";
import{createPost} from "../services/posts";
import { saveToken } from "../services/token";

export function CreatePostForm({token, onPostCreated}){

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [image, setImage] = useState(null);

    const handleSubmit = async (event) => {
        event.preventDefault();
        if(message.trim()===""){
            setError("Please enter a message!")
            return;
        }
        setError("");
        try {
            const response = await createPost(message, image, token);
            if (response.token) {
                saveToken(response.token);
                setMessage("");
                setImage(null);
                event.target.reset();
            }

            onPostCreated?.();
        } catch(error){
            setError("Unable to create post");
            console.log(error);
        }
    }

    return(
        <form onSubmit={handleSubmit}>
            <label htmlFor="message">Make a Post</label>
            <textarea id="message"
            value={message}
            onChange={(event)=>setMessage(event.target.value)}/>
            <label htmlFor="image">Upload Image</label>
            <input 
                type="file" 
                id="image" 
                name="image"
                accept="image/*"
                onChange={(event)=> setImage(event.target.files[0])}
            />
            {error && <p>{ error }</p>}
            <button type="submit">Post</button>
        </form>
    );
}