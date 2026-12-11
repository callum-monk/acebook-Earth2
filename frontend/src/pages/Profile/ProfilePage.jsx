import { useParams } from "react-router";
import { useEffect, useState, useCallback } from "react";
import { getProfile } from "../../services/profile";
import { saveToken } from "../../services/token";
import Post from "../../components/Post";
import Avatar from "../../components/avatar";

export function ProfilePage() {
  const { userId } = useParams(); // Read userId from URL
  const [profile, setProfile] = useState(null); // Store user details and posts returned by API
  const [error, setError] = useState(null);

  const refreshProfile = useCallback(() => {
    const token = localStorage.getItem("token");

    getProfile(userId, token)
      .then((data) => {
        saveToken(data.token);
        setProfile(data);
      })
      .catch((err) => {
        setError(err.message);
      });
  }, [userId]);

  useEffect(() => {
    refreshProfile();
  }, [refreshProfile]);

  if (error) return <p>{error}</p>;
  if (!profile) return <p>Loading profile...</p>;

  return (
    <main>
      <h1><Avatar avatar={profile.user.avatar} /> {profile.user.username}</h1>
      {/* Render all of users posts */}
      {/* Ternary expression condition ? valueIfTrue : valueIfFalse */}
      {profile.posts.length === 0 ? (
        <p>No posts.</p>
      ) : (
        profile.posts.map((post) => (
          <Post
            key={post._id}
            post={post}
            userId={profile.viewerUserId}
            onLiked={refreshProfile}
          />
        ))
      )}
    </main>
  );
}
