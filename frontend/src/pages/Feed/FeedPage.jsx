import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router";
import { CreatePostForm } from "../../components/CreatePostForm";
import { getPosts } from "../../services/posts";
import Post from "../../components/Post";
import { socket } from "../../services/socket";

export function FeedPage() {
	const [posts, setPosts] = useState([]);
	const [userId, setUserId] = useState(null);
	const navigate = useNavigate();

	const fetchPosts = useCallback(() => {
		const token = localStorage.getItem("token");
		if (!token) {
			navigate("/login");
			return;
		}

		getPosts(token)
			.then((data) => {
				localStorage.setItem("token", data.token);
				setPosts(data.posts);
				setUserId(data.userId);
			})
			.catch((err) => {
				console.error(err);
				navigate("/login");
			});
	}, [navigate]);

	useEffect(() => {
		fetchPosts();
	}, [fetchPosts]);

	useEffect(() => {
		const handlePostsUpdated = () => {
			console.log("postsUpdated event received")
		};

		// when the postsUpdated event is received = execute the handlePostsUpdated function
		socket.on("postsUpdated", handlePostsUpdated);

		socket.connect();

		return () => {
			// remove the event listener when the user leaves the feedpage
			socket.off("postsUpdated", handlePostsUpdated);
			socket.disconnect();
		};
	}, []);

	return (
		<>
			<h2>Posts</h2>
			<CreatePostForm
				token={localStorage.getItem("token")}
				onPostCreated={fetchPosts}
			/>
			<div className="feed" role="feed">
				{posts.map((post) => (
					<Post post={post} onLiked={fetchPosts} key={post._id} userId={userId} />
				))}
			</div>
		</>
	);
}
