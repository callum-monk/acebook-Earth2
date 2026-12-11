import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router";
import { CreatePostForm } from "../../components/CreatePostForm";
import { getPosts } from "../../services/posts";
import Post from "../../components/Post";
import { saveToken } from "../../services/token";
import { usePostsSocket } from "../../hooks/usePostsSocket";


export function FeedPage() {
	const [posts, setPosts] = useState([]);
	const [userId, setUserId] = useState(null);
	const navigate = useNavigate();

	const fetchPosts = useCallback(async () => {
		const token = localStorage.getItem("token");

		if (!token) {
			navigate("/login");
			return;
		}

		try {
			const data = await getPosts(token);
			saveToken(data.token); 
			setPosts(data.posts);
			setUserId(data.userId);
		} catch (error) {
			console.error(error);
			navigate("/login");
		}
	}, [navigate]);

	useEffect(() => {
		fetchPosts();
	}, [fetchPosts]);

	usePostsSocket(fetchPosts);

	return (
		<div className="feed-page">
			<h2>Posts</h2>

			<CreatePostForm
				token={localStorage.getItem("token")}
				onPostCreated={fetchPosts}
			/>

			<div className="feed" role="feed">
				{posts.map((post) => (
					<Post 
					key={post._id}
					post={post} 
					onLiked={fetchPosts} 
					userId={userId} 
					onDeleted={fetchPosts} 
					onEdited={fetchPosts}
				/>
				))}
			</div>
		</div>
	);
}
