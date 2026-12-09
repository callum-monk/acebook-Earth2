import { useParams } from "react-router";
import { useEffect, useState } from "react";
import { getProfile } from "../../services/profile";
import Post from "../../components/Post";

export function ProfilePage() {
  const { userId } = useParams(); // Read userId from URL
  const [profile, setProfile] = useState(null); // Store user details and posts returned by API

  useEffect(() => {
    const token = localStorage.getItem("token");

    getProfile(userId, token).then((data) => {
      localStorage.setItem("token", data.token);
      setProfile(data);
    });
  }, [userId]);

  if (!profile) return <p>Loading profile...</p>;

  return (
    <main>
      <h1>{profile.user.username}</h1>
      {/* Render all of users posts */}
      {profile.posts.map((post) => (
        <Post key={post._id} post={post} />
      ))}
    </main>
  );
}
