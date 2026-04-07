import React, { useState, useEffect } from "react";

function GitHubProfile({ username }) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const url = `https://api.github.com/users/${username}`;

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const response = await fetch(url);
        if (!response.ok) throw new Error("User not found");
        const data = await response.json();
        setProfile(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [url]);

  if (loading) return <p>Loading profile...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h2>{profile.name}</h2>
      <img src={profile.avatar_url} alt={profile.login} width="150" />
      <p>Username: {profile.login}</p>
      <p>Followers: {profile.followers}</p>
      <p>Public Repos: {profile.public_repos}</p>
      <a href={profile.html_url} target="_blank" rel="noopener noreferrer">
        View GitHub Profile
      </a>
    </div>
  );
}

export default GitHubProfile;