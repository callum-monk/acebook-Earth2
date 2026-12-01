import {CreatePostForm} from "../../components/CreatePostForm";

export function NewPostPage() {
    const token = localStorage.getItem("token");
    return (
        <div>
            <h1>create post</h1>
            <CreatePostForm token={token}/>
        </div>
    );
}