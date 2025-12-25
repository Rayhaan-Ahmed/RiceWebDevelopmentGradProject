// src/services/followService.ts
const API = "https://ignilserver-4605159ac428.herokuapp.com";

export async function fetchFollowing(username?: string) {
  const url = username ? `${API}/following/${username}` : `${API}/following`;

  const res = await fetch(url, { credentials: "include" });
  return (await res.json()).following;
}

export async function followUser(target: string) {
  const res = await fetch(`${API}/following/${target}`, {
    method: "PUT",
    credentials: "include",
  });
  return (await res.json()).following;
}

export async function unfollowUser(target: string) {
  const res = await fetch(`${API}/following/${target}`, {
    method: "DELETE",
    credentials: "include",
  });
  return (await res.json()).following;
}


export async function fetchHeadline(username?: string) {
  const url = username ? `${API}/headline/${username}` : `${API}/headline`;
  const res = await fetch(url, { credentials: "include" });
  const data = await res.json();
  return data.headline || "";
}

export async function updateHeadline(headline: string) {
  const res = await fetch(`${API}/headline`, {
    method: "PUT",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ headline }),
  });
  const data = await res.json();
  return data.headline || "";
}
