import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router";
import { CreatePostForm } from "../../components/CreatePostForm";
import { getPosts } from "../../services/posts";
import Post from "../../components/Post";
import { socket } from "../../services/socket";
import { saveToken } from "../../services/token";
import Avatar from "../../components/avatar";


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

		return getPosts(token)
			.then((data) => {
				saveToken(data.token); 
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
		// the function that runs when the postUdated event is received - and fetches new posts
		const handlePostsUpdated = () => {
			console.log("postsUpdated event received");
			fetchPosts();
		};

		// refreshes the posts feed whenever a users socket reconnects after being disconnected (no page refresh needed)
		const handleConnect = () => {
			console.log("Socket connected - refreshing feed");
			fetchPosts();
		};

		// when the postsUpdated event is received = execute the handlePostsUpdated function
		socket.on("postsUpdated", handlePostsUpdated);
		socket.on("connect", handleConnect);

		socket.connect();

		return () => {
			// remove the event listener when the user leaves the feedpage
			socket.off("postsUpdated", handlePostsUpdated);
			socket.off("connect", handleConnect)
			socket.disconnect();
		};
		// [] = dependency array
	}, [fetchPosts]);

	return (
		<>
			<h2>Posts</h2>
			<Avatar/>
			<CreatePostForm
				token={localStorage.getItem("token")}
				onPostCreated={fetchPosts}
			/>
			<div className="feed" role="feed">
				{posts.map((post) => (
					<Post post={post} onLiked={fetchPosts} key={post._id} userId={userId} onDeleted={fetchPosts} onEdited={fetchPosts}/>
				))}
			</div>
		</>
	);
}
