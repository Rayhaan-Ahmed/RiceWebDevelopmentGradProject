import React, { useState } from "react";
import "../styles/ProfileView.scss";
import type { fetchDisplay } from "../services/profileService";

interface EditProfileProps {
  name?: string;
  phone?: string;
  zip?: string;
  email?: string;
  setName: (v: string) => void;
  setEmail: (v: string) => void;
  setPhone: (v: string) => void;
  setZip: (v: string) => void;
}

const EditProfile: React.FC<EditProfileProps> = ({name,email,phone,zip,setName,setEmail,setPhone,setZip}) => {
  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newZip, setNewZip] = useState("");
  const [newPass, setNewPass] = useState("");
  const [newPassConf, setNewPassConf] = useState("");

  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [zipError, setZipError] = useState("");
  const [passError, setPassError] = useState("");
  const [passConfError, setPassConfError] = useState("");
  const handleUpdate = async () => {
  setNameError("");
  setEmailError("");
  setPhoneError("");
  setZipError("");
  setPassError("");
  setPassConfError("");

  let hasError = false;

  // --- validation (unchanged) ---
  if (newEmail && !/\S+@\S+\.\S+/.test(newEmail)) {
    setEmailError("Invalid email format.");
    hasError = true;
  }
  if (newName && !/^[A-Za-z]+\s[A-Za-z]+$/.test(newName)) {
    setNameError("Please use First and Last name.");
    hasError = true;
  }
  if (newPhone && !/^\d{3}-?\d{3}-?\d{4}$/.test(newPhone)) {
    setPhoneError("Use the ###-###-#### format.");
    hasError = true;
  }
  if (newZip && !/^\d{5}$/.test(newZip)) {
    setZipError("ZIP must be 5 digits.");
    hasError = true;
  }
  if (newPass && !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{6,}$/.test(newPass)) {
    setPassError("Use 6+ chars with upper, lower, and number chars.");
    hasError = true;
  }
  if (newPass && newPass !== newPassConf) {
    setPassError("Passwords do not match.");
    setPassConfError("Passwords do not match.");
    hasError = true;
  }

  if (hasError) return;

  // ---- NEW: send updates to backend ----

  try {
    if (newName) {
      const res = await fetch("https://ignilserver-4605159ac428.herokuapp.com/display", {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ display: newName }),
      });
      const data = await res.json();
      setName(data.display);
    }

    if (newEmail) {
      const res = await fetch("https://ignilserver-4605159ac428.herokuapp.com/email", {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newEmail }),
      });
      const data = await res.json();
      setEmail(data.email);
    }

    if (newPhone) {
      const res = await fetch("https://ignilserver-4605159ac428.herokuapp.com/phone", {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: newPhone }),
      });
      const data = await res.json();
      setPhone(data.phone);
    }

    if (newZip) {
      const res = await fetch("https://ignilserver-4605159ac428.herokuapp.com/zipcode", {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ zipcode: newZip }),
      });
      const data = await res.json();
      setZip(data.zipcode);
    }

    if (newPass) {
      await fetch("https://ignilserver-4605159ac428.herokuapp.com/password", {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: newPass }),
      });
    }
  } catch (err) {
    console.error("Profile update failed", err);
  }

  // Clear fields
  setNewName("");
  setNewEmail("");
  setNewPhone("");
  setNewZip("");
  setNewPass("");
  setNewPassConf("");
};

  return (
    <aside className="ProfEdit">
      <div className="userBlock">
        <h3 className="username">Update Profile</h3>

        <div className="inputBlock">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="New name"

          />

 <p className={`error ${!nameError ? "hidden" : ""}`}>{nameError || " "}</p>

        </div>

        <div className="inputBlock">
          <input
            type="text"
            value={newEmail}
            onChange={(e) => setNewEmail(e.target.value)}
            placeholder="New email"
          />
        <p className={`error ${!emailError ? "hidden" : ""}`}>{emailError || " "}</p>
        </div>

        <div className="inputBlock">
          <input
            type="text"
            value={newPhone}
            onChange={(e) => setNewPhone(e.target.value)}
            placeholder="New phone"
          />
          <p className={`error ${!phoneError ? "hidden" : ""}`}>{phoneError || " "}</p>

        </div>

        <div className="inputBlock">
          <input
            type="text"
            value={newZip}
            onChange={(e) => setNewZip(e.target.value)}
            placeholder="New zip"
          />
          <p className={`error ${!zipError ? "hidden" : ""}`}>{zipError || " "}</p>
        </div>

        <div className="inputBlock">
          <input
            type="password"
            value={newPass}
            onChange={(e) => setNewPass(e.target.value)}
            placeholder="New password"
          />
                  <p className={`error ${!passError ? "hidden" : ""}`}>{passError || " "}</p>

        </div>

        <div className="inputBlock">
          <input
            type="password"
            value={newPassConf}
            onChange={(e) => setNewPassConf(e.target.value)}
            placeholder="Confirm password"
          />
        <p className={`error ${!passConfError ? "hidden" : ""}`}>{passConfError || " "}</p>

        </div>

        <button onClick={handleUpdate}>Update</button>
      </div>
    </aside>
  );
};

export default EditProfile;
