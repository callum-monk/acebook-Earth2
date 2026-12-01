import{useState} from "react";
import{createPost} from "../services/posts";
import{useNavigate} from "react-router";

export function CreatePostForm({token}){
    const navigate = useNavigate();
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
            }

            navigate("/posts");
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
            {error && <p>{ error }</p>}
            <button type="submit">Post</button>
        </form>
    );
}