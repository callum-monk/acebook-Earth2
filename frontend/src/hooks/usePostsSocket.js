import { useEffect } from "react";
import { socket } from "../services/socket";

export function usePostsSocket(onPostsUpdated) {
    useEffect(() => {
		// the function that runs when the postUdated event is received - and fetches new posts
		const handlePostsUpdated = () => {
			console.log("postsUpdated event received");
			onPostsUpdated();
		};

		// refreshes the posts feed whenever a users socket reconnects after being disconnected (no page refresh needed)
		const handleConnect = () => {
			console.log("Socket connected - refreshing feed");
			onPostsUpdated();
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
	}, [onPostsUpdated]);
}