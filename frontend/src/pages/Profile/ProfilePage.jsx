import { useParams } from "react-router";
import { useEffect, useState, useCallback } from "react";
import { getProfile, updateAvatar } from "../../services/profile";
import { saveToken } from "../../services/token";
import Post from "../../components/Post";
import Avatar from "../../components/avatar";

const avatarChoices = ["avatar1", "avatar2", "avatar3", "avatar4", "avatar5"];

export function ProfilePage() {
  const { userId } = useParams(); // Read userId from URL
  const [profile, setProfile] = useState(null); // Store user details and posts returned by API
  const [error, setError] = useState(null);
  const [isSavingAvatar, setIsSavingAvatar] = useState(false);
  const [avatarError, setAvatarError] = useState("");

  const refreshProfile = useCallback(() => {
    const token = localStorage.getItem("token");

    return getProfile(userId, token)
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

  async function handleAvatarChoice(avatar) {
    setAvatarError("");
    setIsSavingAvatar(true);

    try {
      await updateAvatar(avatar, localStorage.getItem("token"));
      await refreshProfile();
    } catch (err) {
      setAvatarError(err.message);
    } finally {
      setIsSavingAvatar(false);
    }
  }

  if (error) return <p>{error}</p>;
  if (!profile) return <p>Loading profile...</p>;

  const currentAvatar = avatarChoices.includes(profile.user.avatar)
    ? profile.user.avatar
    : "avatar1";

  return (
    <main className="profile-page">
      <h1><Avatar avatar={profile.user.avatar} /> {profile.user.username}</h1>
      {profile.viewerUserId === profile.user._id && (
        <fieldset disabled={isSavingAvatar}>
          <legend>Choose your avatar</legend>
          {avatarChoices.map((avatar, index) => (
            <button
              key={avatar}
              type="button"
              aria-label={`Choose avatar ${index + 1}`}
              aria-pressed={currentAvatar === avatar}
              onClick={() => handleAvatarChoice(avatar)}
            >
              <Avatar avatar={avatar} />
            </button>
          ))}
          {avatarError && <p role="alert">{avatarError}</p>}
        </fieldset>
      )}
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
            onDeleted={refreshProfile}
            onEdited={refreshProfile}
          />
        ))
      )}
    </main>
  );
}
