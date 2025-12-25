import axios from "axios";
const API = "https://ignilserver-4605159ac428.herokuapp.com";
// export async function getUsers() {
//   const response = await axios.get("https://jsonplaceholder.typicode.com/users");

//   return response.data;
// }
export async function registerUser(data: any) {
  const res = await fetch(`${API}/register`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  return res.json();
}
export async function loginUser(username: string, password: string) {
  const res = await fetch(`${API}/login`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  });

  return res.json();
}
export async function logoutUser() {
  return fetch(`${API}/logout`, {
    method: "PUT",
    credentials: "include"
  });
}
export interface User {
  id: number;
  name?: string;
  dob?: string;
  username: string;
  email?: string;
  password?: string;
  zipcode?: string;
  catchPhrase?: string;
  phone?: string;

}
