// src/services/profileService.ts
import axios from "axios";
const API = "https://ignilserver-4605159ac428.herokuapp.com";

async function get(path: string) {
  const res = await fetch(`${API}${path}`, { credentials: "include" });
  const data = await res.json();
  return data;
}

async function put(path: string, body: object) {
  const res = await fetch(`${API}${path}`, {
    method: "PUT",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  return data;
}

// EMAIL
export const fetchEmail = () => get("/email").then(d => d.email);
export const updateEmail = (email: string) =>
  put("/email", { email }).then(d => d.email);

// PHONE
export const fetchPhone = () => get("/phone").then(d => d.phone);
export const updatePhone = (phone: string) =>
  put("/phone", { phone }).then(d => d.phone);

// ZIPCODE
export const fetchZip = () => get("/zipcode").then(d => d.zipcode);
export const updateZip = (zipcode: string) =>
  put("/zipcode", { zipcode }).then(d => d.zipcode);

// DOB (read-only)
export const fetchDob = () => get("/dob").then(d => d.dob);

// DISPLAY NAME
export const fetchDisplay = () => get("/display").then(d => d.display);
export const updateDisplay = (display: string) =>
  put("/display", { display }).then(d => d.display);

// AVATAR

export const fetchAvatar = async (username: string): Promise<string | null> => {
  try {
    const res = await axios.get(`${API}/avatar/${username}`, {
      withCredentials: true,
    });
    return res.data.avatar || null;
  } catch (err) {
    console.error("Failed to load avatar for:", username, err);
    return null;
  }
};
export const updateAvatar = async (file: File) => {
  const formData = new FormData();
  formData.append("image", file);

  const res = await fetch(
    "https://ignilserver-4605159ac428.herokuapp.com/avatar",
    {
      method: "PUT",
      credentials: "include",
      body: formData
    }
  );

  return await res.json(); // { username, avatar }
};

