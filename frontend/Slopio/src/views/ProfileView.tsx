import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from 'react-router-dom';
import { type User } from '../services/apiServices';
import ProfBar from "../components/ProfileBar";
import IconChanger from "../components/IconChanger";
import "../styles/ProfileView.scss"
import EditProfile from "../components/EditProfile";
import { fetchHeadline, updateHeadline } from "../services/followService";
import {
  fetchEmail,
  fetchPhone,
  fetchZip,
  fetchDob,
  fetchDisplay,
  fetchAvatar,
  updateDisplay,
  updateEmail,
  updatePhone,
  updateZip,
  updateAvatar
} from "../services/profileService";
import { useAuth } from "../services/authHook";
import LandingView from "./LandingView";
const ProfileView: React.FC = () => {
  const { user, loading } = useAuth();

  const [name, setName] = useState("John Doe");
  const [email, setEmail] = useState("john@example.com");
  const [phone, setPhone] = useState("555-555-5555");
  const [zip, setZip] = useState("00000");
  const [dob, setDob] = useState("01/01/2000");
  const [phrase, setPhrase] = useState("Waiting for something to happen?");
  const [avatar, setAvatar] = useState("");

  useEffect(() => {
    if (!user) return;
    setPhrase(user.headline || "Waiting for something to happen?");
  }, [user]);

  useEffect(() => {
    if (!user) return;
    const loadProfile = async () => {
      const [display, e, p, z, birth, av] = await Promise.all([
        fetchDisplay(),
        fetchEmail(),
        fetchPhone(),
        fetchZip(),
        fetchDob(),
        fetchAvatar(user.username)
      ]);
      setName(display);
      setEmail(e);
      setPhone(p);
      setZip(z);
      setDob(birth);
      setAvatar(user.username);
    };
    loadProfile();
  }, [user]);

  if (loading) return <div>Loading...</div>;
  if (!user) return <LandingView />;

  return (
    <div className="ProfilePage">
      <ProfBar user={user} />
      <hr />
      <div className="profileContent">
        <IconChanger
          username={user.username}
          phrase={user.headline}
          name={name}
          phone={phone}
          zip={zip}
          email={email}
          dob={dob}
        />
        <EditProfile
          name={name}
          email={email}
          phone={phone}
          zip={zip}
          setName={async (n) => setName(await updateDisplay(n))}
          setEmail={async (e) => setEmail(await updateEmail(e))}
          setPhone={async (p) => setPhone(await updatePhone(p))}
          setZip={async (z) => setZip(await updateZip(z))}
        />
      </div>
    </div>
  );
};

export default ProfileView;