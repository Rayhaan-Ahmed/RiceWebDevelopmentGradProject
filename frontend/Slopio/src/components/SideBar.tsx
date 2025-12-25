import React, { useEffect, useState } from "react";
import "../styles/MainView.scss";
import DefaultIcon from "../assets/DefaultIcon.png";
import {fetchAvatar} from "../services/profileService";
import {
  fetchFollowing,
  followUser,
  unfollowUser,
  fetchHeadline,
  updateHeadline,
} from "../services/followService";

interface Follower {
  name: string;
  headline: string;
  image: string;
}

interface SideBarProps {
  username?: string;
  phrase?: string;
  setPhrase?: (newPhrase: string) => void;
  onFollowersChange?: (followers: string[]) => void;
}

const SideBar: React.FC<SideBarProps> = ({
  username,
  phrase,
  setPhrase,
  onFollowersChange,
}) => {
  const [followers, setFollowers] = useState<Follower[]>([]);
  const [status, setStatus] = useState("");
  const [newStatus, setNewStatus] = useState("");
  const [newFollower, setNewFollower] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [image, setImage] = useState<string | null>(null);
  useEffect(() => {
    const loadPFP = async () => {
      if (!username) return;
      const hl = await fetchAvatar(username);
      setImage(hl);
      if (setImage) setImage(hl);
    };
    loadPFP();
  }, [username, setImage]);
  // Load headline/status
  useEffect(() => {
    const loadHeadline = async () => {
      if (!username) return;
      const hl = await fetchHeadline(username);
      setStatus(hl);
      if (setPhrase) setPhrase(hl);
    };
    loadHeadline();
  }, [username, setPhrase]);

  // Load followers
useEffect(() => {
  const loadFollowers = async () => {
    if (!username) return;

    const followingList = await fetchFollowing(username);

    const followerProfiles = await Promise.all(
      followingList.map(async (name: string) => {
        const headline = await fetchHeadline(name);
        const avatarData = await fetchAvatar(name);

        const avatar =
          avatarData ||
          DefaultIcon;

        return {
          name,
          headline,
          image: avatar,
        };
      })
    );

    setFollowers(followerProfiles);
    onFollowersChange?.(followingList);
  };

  loadFollowers();
}, [username, onFollowersChange]);

  const updateStatusHandler = async () => {
    if (!newStatus || !username) return;
    const hl = await updateHeadline(newStatus);
    setStatus(hl);
    if (setPhrase) setPhrase(hl);
    setNewStatus("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      updateStatusHandler();
    }
  };
const addFollowerHandler = async () => {
  if (!newFollower.trim()) return;
  if (newFollower.toLowerCase() === username?.toLowerCase()) {
    setErrorMessage("You cannot follow yourself!");
    setTimeout(() => setErrorMessage(""), 3000);
    return;
  }

  try {
    const updatedList = await followUser(newFollower);

    const followerProfiles = await Promise.all(
      updatedList.map(async (name: string) => {
        const headline = await fetchHeadline(name);
        const avatarData = await fetchAvatar(name);
        const avatar = avatarData || DefaultIcon;

        return { name, headline, image: avatar };
      })
    );

    setFollowers(followerProfiles);
    onFollowersChange?.(updatedList);
  } catch (e) {
    setErrorMessage(`Failed to follow ${newFollower}`);
    setTimeout(() => setErrorMessage(""), 3000);
  }

  setNewFollower("");
};
const removeFollowerHandler = async (name: string) => {
  try {
    const updatedList = await unfollowUser(name);

    const followerProfiles = await Promise.all(
      updatedList.map(async (n: string) => {
        const headline = await fetchHeadline(n);
        const avatarData = await fetchAvatar(n);
        const avatar = avatarData || DefaultIcon;

        return { name: n, headline, image: avatar };
      })
    );

    setFollowers(followerProfiles);
    onFollowersChange?.(updatedList);
  } catch {
    setErrorMessage(`Failed to unfollow ${name}`);
    setTimeout(() => setErrorMessage(""), 3000);
  }
};


  return (
    <aside className="sideBar">
      <div className="userBlock">
        <img src={image || DefaultIcon} alt={"icon"} className="UserImg" />
        <p className="username">{username || "Guest"}</p>
        <p className="userHeadline">{status || phrase}</p>
        <input
          type="text"
          value={newStatus}
          onChange={(e) => setNewStatus(e.target.value)}
          placeholder="Enter new status"
          onKeyDown={handleKeyDown}
        />
      </div>

      <h3>Following</h3>
      <div className="followers-list">
        {followers.map((f) => (
          <div key={f.name} className="follower">
            <button
              className="unfollowBtn"
              title="Unfollow"
              onClick={() => removeFollowerHandler(f.name)}
            >
              ×
            </button>
            <img src={f.image || DefaultIcon} alt={f.name} className="followerImg" />
            <div className="follower-info">
              <p className="followerName">{f.name}</p>
              <p className="followerHeadline">{f.headline}</p>
            </div>
          </div>
        ))}
      </div>
      {errorMessage && <p className="errorMessage">{errorMessage}</p>}

      <div className="sideBarAdd">
        <input
          type="text"
          placeholder="Add user..."
          value={newFollower}
          onChange={(e) => setNewFollower(e.target.value)}
        />
        <button onClick={addFollowerHandler}>Add</button>
      </div>
    </aside>
  );
};

export default SideBar;
