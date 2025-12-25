import React, { useEffect, useState } from "react";
import "../styles/ProfileView.scss";
import { fetchAvatar, updateAvatar } from "../services/profileService";
import DefaultIcon from "../assets/DefaultIcon.png";
import {
  fetchHeadline,
  updateHeadline,
} from "../services/followService";

interface IconChangerProps {
  username?: string;
  name?: string;
  phrase?: string;
  phone?: string;
  zip?: string;
  email?: string;
  dob?: string;
  setPhrase?: (newPhrase: string) => void;
}
const handleLinkGoogle = () => {
  window.location.href = "https://ignilserver-4605159ac428.herokuapp.com/link/google";
};

const handleUnlinkGoogle = async () => {
  try {
    const res = await fetch("https://ignilserver-4605159ac428.herokuapp.com/unlink/google", {
      method: "POST",
      credentials: "include"
    });
    const data = await res.json();
    alert(data.result);
  } catch (err) {
    console.error(err);
  }
};
const IconChanger: React.FC<IconChangerProps> = ({ username,phrase,name,phone,zip,email,dob,setPhrase }) => {
  const [status, setStatus] = useState("");
  const [newStatus, setNewStatus] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  useEffect(() => {
    const loadHeadline = async () => {
      if (!username) return;
      const hl = await fetchHeadline(username);
      setStatus(hl);
      if (setPhrase) setPhrase(hl);
    };
    loadHeadline();
  }, [username, setPhrase]);
  useEffect(() => {
    const loadPFP = async () => {
      if (!username) return;
      const hl = await fetchAvatar(username);
      setImage(hl);
      if (setImage) setImage(hl);
    };
    loadPFP();
  }, [username, setImage]);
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


  return (
    <aside className="ProfDisplay">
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
        <input
            id="imageUpload"
            className="ImageUpload"
            type="file"
            accept="image/*"
            onChange={async (e) => {
              if (e.target.files && e.target.files[0]) {
              const file = e.target.files[0];
              setImage(URL.createObjectURL(file));
              setImageFile(file);
              const data = await updateAvatar(file);
              }
            }}
          />
        <label htmlFor="imageUpload" className="uploadLabel">
        Update PFP
        </label>
        <h3>
            {name || "john doe"}<br/>
            {dob || "##/##/####"}<br/>
            {email || "placeholder@p.com"}<br/>
            {phone || "###-###-####"}<br/>
            {zip || "#####"}<br/>

        </h3>
        <div className="linkButtons">
  <button >Link Google Account</button>
  <button >Unlink Google Account</button>
</div>
      </div>

    </aside>
  );
};

export default IconChanger;
