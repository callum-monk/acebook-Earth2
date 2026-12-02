import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router";
import { CreatePostForm } from "../../components/CreatePostForm";
import { getPosts } from "../../services/posts";
import Post from "../../components/Post";
import LogoutButton from "../../components/LogoutButton";

export function FeedPage() {
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();

  const fetchPosts = useCallback(()=>{
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    getPosts(token)
      .then((data) => {
        localStorage.setItem("token", data.token);
        setPosts(data.posts);
      })
      .catch((err) => {
        console.error(err);
        navigate("/login");
      });
  }, [navigate]);

useEffect(()=> {
  fetchPosts();
},[fetchPosts]);


  return (
    <>
      
      <h2>Posts</h2>
      <CreatePostForm 
        token={localStorage.getItem("token")}
        onPostCreated={fetchPosts}
        />
      <div className="feed" role="feed">
        {posts.map((post) => (
          <Post post={post} key={post._id} />
        ))}
      </div>
      <LogoutButton />
    </>
  );
}

